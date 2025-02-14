<?php
namespace App\Base;

use App\Base\Model\Field\BaseField;
use App\Base\Model\Schema\SchemaFactory;
use App\Config\Logger as LoggerConfig;
use App\Helper\Logger;
use App\Helper\PagingUtil as PagingUtil;
use App\Helper\LangUtil;
use App\Helper\SessionUtil;

abstract class Model extends \Core\Model {
    const FIELD_SETTED_VALUE__YES = 1;
    const FIELD_SETTED_VALUE__NO = 2;
    const FIELD_SETTED_VALUE__BOTH = 4;

    protected SchemaFactory $sf;
    private int $limit = 0;

    /**
     * Helper for write logging.
     * @var Logger $logger
     */
    public Logger $logger;

    public static function cast($obj): static {
        return $obj;
    }

    public function __construct(){
        parent::__construct();

        $this->logger = new Logger(LoggerConfig::logFile(), LoggerConfig::logLevels());
        $sessionUtil = new SessionUtil();
        LangUtil::$lang = 'en';
        if ($sessionUtil->has('lang')){
            LangUtil::$lang = $sessionUtil->get('lang');
        }
        $this->db->table($this::getTableName());
        $this->sf = new SchemaFactory();
        $this->runTraitInitializations();
    }

    /**
     * Loop from array and set value for fields
     * @param array $ar associative array as: db_field => value
     * @param bool $normalize normalize the value based on the schema of fields
     * @return $this current object after binding data for fields
     */
    public function createFromArray(array $ar, bool $normalize = false): static {
        $instance = new static();
        foreach ($instance as $f => $field) {

            if ($field instanceof Model\Field\BaseField) {
                if (array_key_exists($field->schema()->name, $ar)){
                    $field->setValue($ar[$field->schema()->name], $normalize);
                    $instance->$f = $field;
                }
            }
        }
        return $instance;
    }

    /**
     * Check if all field aren't set value yet
     * @return bool return true if all field aren't set value yet, otherwise return false
     */
    public function isEmpty(): bool{
        foreach ($this as &$field) {

            if ($field instanceof Model\Field\BaseField) {
                if ($field->isSettedValue()){
                    return false;
                }
            }
        }
        return true;
    }

    public function bindFrom(self $object): static{
        foreach ($object as $key => $field){
            if ($field instanceof BaseField){
                $this->$key =  clone $object->$key;
            }
        }
        return $this;
    }

    public function clone(): static{
        $instance = new static();
        $instance->bindFrom($this);
        return $instance;
    }

    /**
     * Insert one row to database based on the set value of fields
     * @param array $errors errors that occur in the adding process
     * @return bool true if insert successful, otherwise return false
     */
    public function add(array &$errors = []): bool{
        // Call before add of traits
        $parents = class_parents($this);
        $parents[static::class] = static::class;

        $traits = [];
        foreach ($parents as $class){
            $class_uses = class_uses($class);
            if (!empty($class_uses)){
                foreach ($class_uses as $trait){
                    $traits[] = $trait;
                }
            }
        }

        foreach ($traits as $trait) {
            $traitName = substr($trait, strrpos($trait, '\\') + 1);
            $function = 'beforeAdd' . ucfirst(str_replace('\\', '_', $traitName));
            if (method_exists($this, $function)) {
                $this->$function();
            }
        }

        // Call the before add of final class
        if (!$this->beforeAdd($errors)){
            return false;
        }

        // Run main logic
        if (!$this->validate($errors)){
            return false;
        }
        $data = $this->toArray();
        $this->db
            ->reset()
            ->insert($data);
        if ($this->db->getErrorText() !== null){
            return false;
        }
        if (!$this->afterAdd()){
            return false;
        }
        return true;
    }

    public function delete(array &$errors = []): bool {
        if (!$this->beforeDelete($errors)){
            return false;
        }
        if (!$this->validate($errors)){
            return false;
        }

        $conditions = [];
        foreach ($this->getFields() as $field) {
            $field = Model\Field\BaseField::cast($field);
            if ($field->schema()->isPrimary){
                $conditions[$field->schema()->name] = $field->getValue();
                break;
            }
        }
        if (empty($conditions)){
            $errors = ['No condition to delete'];
            return false;
        }

        // Delete from database
        $this->db
            ->reset()
            ->where($conditions)
            ->delete();

        if ($this->db->getErrorText() !== null) {
            $errors = [$this->db->getErrorText()];
            return false;
        }

        if (!$this->afterDelete()){
            return false;
        }

        return true;
    }

    /**
     * Update to database based on the information of this object
     * @param array $errors error(s) has occurred in the update progress
     * @param array $fieldUpdate fields to update. if empty array passed => update all
     * @return bool true if update successfull, otherwise return false
     */
    public function update(array &$errors = [], array $fieldUpdate = []): bool {
        if (!$this->beforeUpdate($errors)){
            return false;
        }

        if (!$this->validate($errors)){
            return false;
        }

        $conditions = [];
        $dataToUpdate = [];

        foreach ($fieldUpdate as $key => $field){
            if ($field instanceof \App\Base\Model\Field\BaseField){
                $fieldUpdate[$key] = $field->schema()->name;
            }
        }

        foreach ($this->getFields() as $field) {
            $field = Model\Field\BaseField::cast($field);
            if ($field->schema()->isPrimary){
                $conditions[$field->schema()->name] = $field->getValue();
            } else {
                if (empty($fieldUpdate) || in_array($field->schema()->name, $fieldUpdate)){
                    $dataToUpdate[$field->schema()->name] = $field->getValue();
                }
            }
        }
        if (empty($conditions)){
            $errors = ['No condition to update'];
            return false;
        }

        if (empty($dataToUpdate)){
            $errors = ['No data to update'];
            return false;
        }

        // Update to database
        $this->db
            ->reset()
            ->where($conditions)
            ->update($dataToUpdate);

        if ($this->db->getErrorText() !== null) {
            $errors = [$this->db->getErrorText()];
            return false;
        }

        if (!$this->afterUpdate($errors)){
            return false;
        }
        return true;
    }

    /**
     * Set the limit of row for getting data from database
     * @param int $limit number of row to getting data, 0 to get all row
     * @return void
     */
    public function limit(int $limit = 0){
        $this->limit = $limit;
    }

    /**
     * Get data from database based on the fields, and information of paging
     * @param PagingUtil $paging
     * @return array list of this model object
     */
    public function paging(PagingUtil &$paging): array {
        $this->db->reset();
        // For filter
        $where = $this->toArray();
        if (!empty($where)){
            $this->db->where($where);
        }

        // Calc total item
        $this->db->select('count(' . static::getTableName() . '.' . $this->getPrimaryField()->schema()->name . ') as m_total');

        $info = $this->db->get();
        if (!empty($info)) {
            $paging->setTotalItem($info[0]['m_total']);
        }

        // Calc list of item
        $this->db->resetSelect();
        $this->db->select(static::getTableName() . '.*');

        // For paging
        $this->db
            ->limit($paging->getItemPerPage())
            ->offset($paging->getOffset());

        // For order
        $order = $this->getFieldOrders();
        if (!empty($order)) {
            $this->db->order($order);
        }

        $list = $this->db->get();

        if (!empty($list)){
            foreach ($list as $key => $value){
                $list[$key] = $this->createFromArray($value);
            }
        }

        return $list;
    }

    /**
     * Get the first row in database based on the fields
     * @param array $errors
     * @param array $fields list of field to filter. if empty passed, filter based on the fields that set value yet
     * @return $this object of this model
     */
    public function findOne(array &$errors = [], array $fields = []): static {
        $limit = $this->limit;
        $this->limit(1);
        $result = $this->find($errors, $fields);
        $this->limit($limit);
        if (empty($result)){
            return new static();
        }
        return $result[0];
    }

    /**
     * Get all row from database based on the fields
     * @param array $errors
     * * @param array $fields list of field to filter. if empty passed, filter based on the fields that set value yet
     * @return array list object of this model
     */
    public function find(array &$errors = [], array $fields = []): array {
        if (!$this->validate($errors)){
            return [];
        }
        $this->db->reset();

        // For filter
        $where = $this->toArray();
        if (!empty($where)){
            if (!empty($fields)){
                foreach ($fields as $key => $field){
                    if ($field instanceof BaseField){
                        $fields[$key] = $field->schema()->name;
                    }
                }
                foreach ($where as $key => $value){
                    if (!in_array($key, $fields)){
                        unset($where[$key]);
                    }
                }
            }
            if (!empty($where)){
                $this->db->where($where);
            }
        }

        // For order
        if (!empty($order)) {
            $this->db->order($order);
        }

        // For order
        $order = $this->getFieldOrders();
        if (!empty($order)) {
            $this->db->order($order);
        }

        // For limit
        if ($this->limit != 0) {
            $this->db->limit($this->limit);
        }

        $list = $this->db->get();

        if (!empty($list)){
            foreach ($list as $key => $value){
                $list[$key] = $this->createFromArray($value, true);
            }
        }

        return $list;
    }

    public function toArray(int $settedValue = self::FIELD_SETTED_VALUE__YES): array {
        $data = [];
        foreach ($this->getFields($settedValue) as $field) {
            $field = Model\Field\BaseField::cast($field);
            $data[$field->schema()->name] = $field->getValue();
        }
        return $data;
    }

    public function getPrimaryField(): BaseField | bool {
        foreach ($this as $field) {
            if ($field instanceof Model\Field\BaseField) {
                if ($field->schema()->isPrimary) {
                    return $field;
                }
            }
        }
        return false;
    }

    public function getFieldName(BaseField $field): string{
        return static::getTableName() . '.' . $field->schema()->name;
    }

    public function validate(array &$errors): bool {
        foreach ($this->getFields(1) as $field) {
            if ($field instanceof Model\Field\BaseField) {
                $itemErrors = [];
                if (!$field->validate($itemErrors)) {
                    $errors[$field->schema()->name] = $itemErrors;
                }
            }
        }
        if (!empty($errors)) {
            return false;
        }
        return true;
    }

    protected function beforeAdd(array &$errors = []): bool{
        return true;
    }

    protected function afterAdd(): bool{
        return true;
    }

    protected function beforeUpdate(array &$errors = []): bool{
        return true;
    }

    protected function afterUpdate(): bool{
        return true;
    }

    protected function beforeDelete(array &$errors = []): bool{
        return true;
    }

    protected function afterDelete(): bool{
        return true;
    }

    public function calcFulltextSearch(string $plain): string{
        $ar = explode(" ", $plain);
        if (count($ar) > 0) {
            $mask = \App\Config\Db::fullTextSearchMask();
            foreach ($ar as $key => $value) {
                $ar[$key] = $value . $mask;
            }
            return implode(" ", $ar);
        }
        return $plain;
    }

    protected function createConnection(): \PDO {
        $dsn = "mysql:host=" . \App\Config\Db::dbHost() . ";dbname=" . \App\Config\Db::dbName() . ";charset=utf8";
        $connection = new \PDO($dsn, \App\Config\Db::dbUser(), \App\Config\Db::dbPass());
        $connection->setAttribute(\PDO::ATTR_ERRMODE, \PDO::ERRMODE_EXCEPTION);
        return $connection;
    }

    private function getFieldOrders(): array {
        $data = [];
        foreach ($this->getFields(self::FIELD_SETTED_VALUE__BOTH) as $field) {
            $field = Model\Field\BaseField::cast($field);
            if ($field->getOrder() != ''){
                $data[$field->schema()->name] = $field->getOrder();
            }
        }
        return $data;
    }

    private function getFields(int $settedValue = self::FIELD_SETTED_VALUE__YES): array {
        $fields = [];
        foreach ($this as $field) {
            if ($field instanceof Model\Field\BaseField) {
                $condition = ($settedValue & self::FIELD_SETTED_VALUE__BOTH)
                    || (($settedValue & self::FIELD_SETTED_VALUE__YES) && $field->isSettedValue())
                    || (($settedValue & self::FIELD_SETTED_VALUE__NO) && !$field->isSettedValue());

                if ($condition) {
                    $fields[] = $field;
                }
            }
        }
        return $fields;
    }
    private function runTraitInitializations() {
        $parents = class_parents($this);
        $parents[static::class] = static::class;

        $traits = [];
        foreach ($parents as $class){
            $class_uses = class_uses($class);
            if (!empty($class_uses)){
                foreach ($class_uses as $trait){
                    $traits[] = $trait;
                }
            }
        }

        foreach ($traits as $trait) {
            $traitName = substr($trait, strrpos($trait, '\\') + 1);
            $initFunction = 'init' . ucfirst(str_replace('\\', '_', $traitName));
            if (method_exists($this, $initFunction)) {
                $this->$initFunction();
            }
        }
    }

    abstract public static function getTableName(): string;
}