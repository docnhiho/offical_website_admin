<?php

namespace Core;

use Core\Db\ConditionItem;
use Core\Db\DbIF;

class Db implements DbIF {
    /*
     * The PDO connection using in this object to interact with database
     * You can specified the PDO connection in a method __construct() or setConnection() bellow
     * If you not specified the PDO connection, a new PDO connection will be create with config at define.php
     */

    private static \PDO $connection;
    /*
     * The table you want to interact with
     * You can specified the table by method table() bellow
     */
    private string $table;
    /*
     * The error code when during in this object
     */
    private ?int $error = null;
    /*
     * The error message when during in this object
     */
    private ?string $errorText = null;
    /*
     * The statement that store the sql after binding value
     */
    private $statement = null;
    /*
     * The result when exec the statement of this
     */
    private $result = null;
    /*
     * The where condition clause to using in get data, delete data, update data
     * You can add more one condition by using more than one time of method where bellow
     */
    private array $where = [];

    /**
     * Join information for get data
     * @var mixed Information for get data, including: table, type, on, ex: left join sales_details on sale.id=sale_details.sale_id
     */
    private array $join = [];
    /*
     * The fields that you want to get in get data
     * You can add more one fields by using more than one time of method select() bellow
     */
    private array $select = [];
    /*
     * Ordering when get data
     * You can add more one order state by using method order() bellow
     */
    private array $order = [];
    /*
     * Stored the position of row that you want to start get data from
     * You can specified the offset by using the method offset() 
     */
    private $offset = null;
    /*
     * Stored the number of row that you want to get data
     * You can specified this by using the method limit()
     */
    private $limit = null;
    /*
     * Stored the group clause to using in get data
     * You can add more than one group clase by using more than one method group()
     */
    private array $group = [];

    public static function cast($object): \Core\Db {
        return $object;
    }

    /**
     * Create an instance of active record
     * You can passed the connection to handle database connection
     * If the connection passed before, new connection will ignored.
     * Using $this->setConnection to force to new connection.
     *
     * @param object $connection PDO connection to use in active record in case of no connection set before
     */
    public function __construct($connection = null) {
        $this->error = null;
        $this->statement = null;
        if (null != $connection) {
            $this->setConnection($connection);
        }
    }

    /**
     * Set the PDO connection
     *
     * you can set the PDO connection at whenever you want. The already connection will be replace by new that you passed in.
     *
     * @param object $connection PDO connection to set into this object
     * @return object this object that after implement new connection
     */
    public function setConnection(\PDO $connection): \Core\Db {
        $this::$connection = $connection;
        return $this;
    }

    /**
     * Get current connection object
     *
     * @return object current connection object of this object
     */
    public function getConnection() {
        return $this::$connection;
    }

    public function isSetConnection(): bool {
        return isset($this::$connection);
    }

    /**
     * Set the effect table to action with
     *
     * @param string $tableName Description
     * @return object ActiveRecord object that after specified the table name to action with
     */
    public function table($tableName): \Core\Db {
        $this->table = $tableName;
        return $this;
    }

    /**
     * Add the fields to select in the get data
     *
     * If you not specified the select, "*" will be using when get the data
     * @param string $select fields to select in the get data.
     * @return object ActiveRecord object after add fields passed
     */
    public function select($select = ''): \Core\Db {
        array_push($this->select, $select);
        return $this;
    }

    /**
     * Clear the fields to select in the get data
     */
    public function resetSelect(): \Core\Db {
        $this->select = [];
        return $this;
    }

    public function join(string $table, string $on, string $mode = self::JOIN_LEFT): \Core\Db {
        $this->join[] = [
            'table' => $table,
            'on'    => $on,
            'mode'  => $mode
        ];
        return $this;
    }

    /**
     * Add condition for actions on the the table with logical "AND" as default
     *
     * You can add the condition for update, deleting data, get data on the table specified.
     * The ways to use:
     * 1. where(field, value, operator, logical)
     * 2. where([field1 => value1, field2 => [value2, operator, logical]])
     *
     * Defination:
     * field: field in the table of database
     * value: value to compare
     * operator: compare mode, such as "=", ">=", "IN", ... default is "="
     * logical: join logic between conditions, contatin "AND", "OR". Default is "AND"
     *
     * @return Db ActiveRecord object after add condition
     */
    public function where(): \Core\Db {
        $inputs = func_get_args();
        if (empty($inputs)){
            return $this;
        }

        if (1 == count($inputs) && is_array($inputs[0])) {
            foreach ($inputs[0] as $field => $data) {
                if (is_array($data)){
                    $this->where($field, ...$data);
                    continue;
                }
                $this->where($field, $data);
            }
            return $this;
        }

        $conditionItem = new ConditionItem();
        if (isset($inputs[0])){
            $conditionItem->field = $inputs[0];
        }
        if (isset($inputs[1])){
            $conditionItem->value = $inputs[1];
        }
        if (isset($inputs[2])){
            $conditionItem->operator = $inputs[2];
        }
        $conditionItem->logical = DbIF::LOGIC_AND;
        if (isset($inputs[3])){
            $conditionItem->logical = $inputs[3];
        }

        $this->where[] = $conditionItem;

        return $this;
    }

    /**
     * Add condition for actions on the the table with logical "OR" as default
     *
     * You can add the condition for update, deleting data, get data on the table specified.
     * The ways to use:
     * 1. where(field, value, operator)
     * 2. where([field1 => value1, field2 => [value2, operator]])
     *
     * Defination:
     * field: field in the table of database
     * value: value to compare
     * operator: compare mode, such as "=", ">=", "IN", ... default is "="
     * logical: join logic between conditions, contatin "AND", "OR". Default is "OR"
     *
     * @return Db ActiveRecord object after add condition
     */
    public function whereOr(): \Core\Db {
        $inputs = func_get_args();
        if (empty($inputs)){
            return $this;
        }

        if (1 == count($inputs) && is_array($inputs[0])) {
            foreach ($inputs[0] as $field => $data) {
                if (is_array($data)){
                    $this->whereOr($field, ...$data);
                    continue;
                }
                $this->whereOr($field, $data);
            }
            return $this;
        }

        $conditionItem = new ConditionItem();
        if (isset($inputs[0])){
            $conditionItem->field = $inputs[0];
        }
        if (isset($inputs[1])){
            $conditionItem->value = $inputs[1];
        }
        if (isset($inputs[2])){
            $conditionItem->operator = $inputs[2];
        }
        $conditionItem->logical = DbIF::LOGIC_OR;
        if (isset($inputs[3])){
            $conditionItem->logical = $inputs[3];
        }

        $this->where[] = $conditionItem;

        return $this;
    }


    /**
     * Add order to get data
     *
     * @param array $order An array as orderField=>orderType
     * @return Db ActiveRecord object after add order to get data
     */
    public function order($order = []): \Core\Db {
        foreach ($order as $key => $item) {
            $this->order[$key] = strtoupper($item);
        }
        return $this;
    }

    /**
     * Set the total of records to get data
     *
     * @param int $limit The number of records
     * @return Db ActiveRecord after set the total of records to get data
     */
    public function limit($limit = 1): \Core\Db {
        $this->limit = preg_replace('/[^0-9]/i', '', $limit);
        if ('' === trim($this->limit)) {
            $this->limit = 1;
        }
        return $this;
    }

    /**
     * Set the start offset the get data
     *
     * @param int $offset the position of row to start get data
     * @return Db ActiveRecord object after set the start offset to get data
     */
    public function offset($offset = 0): \Core\Db {
        $this->offset = preg_replace('/[^0-9]/i', '', $offset);
        if ('' === trim($this->offset)) {
            $this->offset = 0;
        }
        return $this;
    }

    /**
     * Add the fields to group data
     *
     * @param string $group Groups separated by comma (",")
     * @return Db ActiveRecord after add fields to group data
     */
    public function group($group): \Core\Db {
        array_push($this->group, $group);
        return $this;
    }

    /**
     * Insert the data into the table specified before
     *
     * @param mixed $data the data to insert into the table specified before
     * @return bool
     */
    public function insert(array $data = []): bool {
        $sql = 'INSERT INTO __table__(__fields__) VALUES (__values__)';

        $fields = array_keys($data);

        // cal the bind values
        $values = [];
        foreach ($data as $key => $item) {
            $values[":" . $key] = $item;
        }

        $sql = strtr($sql, [
            '__table__'  => $this->table,
            '__fields__' => implode(", ", $fields),
            '__values__' => implode(", ", array_keys($values))
        ]);
        $this->statement = $this::$connection->prepare($sql);
        return $this->execStatement($values);
    }

    /**
     * Override the data into the table specified before
     *
     * @param mixed $data the data to override into the table specified before
     * @return bool
     */
    public function update(array $data = []): bool {
        $sql = 'UPDATE __table__ SET __set__ __where__';

        $set = [];
        $values = []; // cal the bind values
        foreach ($data as $key => $item) {
            $set[] = $key . "=" . ":set_" . $key;
            $values[":set_" . $key] = $item;
        }

        $whereValues = [];
        $sql = strtr($sql, [
            '__table__' => $this->table,
            '__set__'   => implode(", ", $set),
            '__where__' => $this->getWhereString($whereValues)
        ]);

        $this->statement = $this::$connection->prepare($sql);
        return $this->execStatement($values, $whereValues);
    }

    /**
     * Delete the data in the table that was specified earlier
     *
     * You can set the condition to delete data. If not, all data of table will be deleted.
     *
     * @return bool true if delete successful, false if get an error when deleting the data
     */
    public function delete(): bool {
        $sql = 'DELETE FROM __table__ __where__';
        $whereValues = [];
        $sql = strtr($sql, [
            '__table__' => $this->table,
            '__where__' => $this->getWhereString($whereValues)
        ]);
        $this->statement = $this::$connection->prepare($sql);
        return $this->execStatement($whereValues);
    }

    /**
     * Get list of data
     *
     * @return array array of data
     */
    public function get(): array {
        $sql = 'SELECT __select__ FROM __table__ __join__ __where__ __group__ __order__ __limit__ __offset__';
        $whereValues = [];
        $sql = strtr($sql, [
            '__table__'  => $this->table,
            '__select__' => $this->getSelectString(),
            '__join__'   => $this->getJoinString(),
            '__where__'  => $this->getWhereString($whereValues),
            '__group__'  => $this->getGroupString(),
            '__order__'  => $this->getOrderString(),
            '__limit__'  => $this->getLimitString(),
            '__offset__' => $this->getOffsetString(),
        ]);
        $this->statement = $this::$connection->prepare($sql);
        $this->execStatement($whereValues);

        return $this->fetchData();
    }

    /**
     * Get one row of list of data
     *
     * @return array array column of first row
     */
    public function getOne(): array {
        $this->limit(1);
        $result = $this->get();
        if (empty($result)) {
            return [];
        }
        return $result[0];
    }

    /**
     * Run any sql command
     *
     * @param string $sql The sql command to run
     * @return  int|bool if run sql with no error, return true, otherwise, return error code
     */
    public function execSql(string $sql, array $params = []) {
        $this->statement = $this::$connection->prepare($sql);
        return $this->execStatement($params);
    }

    /**
     * Get the data from statement of ActiveRecord
     *
     * @return array An array of result
     */
    public function fetchData(): array {
        $data = $this->statement->fetchAll(\PDO::FETCH_ASSOC);
        if (empty($data)) {
            return [];
        }
        return $data;
    }

    /**
     * Reset all state of ActiveRecord into default state as initial
     *
     * @return object ActiveRecord after reset all state into default
     */
    public function reset(): \Core\Db {
        $this->error = null;
        $this->errorText = null;
        $this->statement = null;
        $this->result = null;
        $this->where = [];
        $this->join = [];
        $this->select = [];
        $this->order = [];
        $this->offset = null;
        $this->limit = null;
        $this->group = [];
        return $this;
    }

    /**
     * Get error code
     * @return int|null
     */
    public function getError(): int|null {
        return $this->error;
    }

    /**
     * Get error text
     * @return string|null
     */
    public function getErrorText(): string|null {
        return $this->errorText;
    }

    ////////////////////////////////////////////////////////////////////////////
    // For internal use only ///////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////

    private function execStatement(array ...$values): bool {
        try {
            if (!empty($values)) {
                $values = array_merge(...$values);
                foreach ($values as $key => $value) {
                    $this->statement->bindValue($key, $value);
                }
            }

            $this->result = $this->statement->execute();
        } catch (\Exception $ex) {
            $this->result = false;
            $this->error = $ex->getCode();
            $this->errorText = $ex->getMessage();
        }
        return $this->result;
    }

    private function getJoinString(): string {
        if (empty($this->join)) {
            return "";
        } else {
            $joins = [];
            $types = [
                self::JOIN_LEFT  => 'left join',
                self::JOIN_RIGHT => 'right join',
                self::JOIN_INNER => 'inner join',
                self::JOIN_CROSS => 'cross join',
            ];

            foreach ($this->join as $item) {
                array_push($joins, $types[$item['mode']] . " " . $item['table'] . " on " . $item['on']);
            }

            $joinStr = implode(" ", $joins);

            return $joinStr;
        }
    }

    private function getLimitString(): string {
        if (!isset($this->limit)) {
            return "";
        } else {
            return "LIMIT " . $this->limit;
        }
    }

    private function getOffsetString(): string {
        if (!isset($this->offset)) {
            return "";
        } else {
            return "OFFSET " . $this->offset;
        }
    }

    private function getOrderString(): string {
        if (empty($this->order)) {
            return '';
        } else {
            $orderAr = [];
            foreach ($this->order as $key => $value) {
                array_push($orderAr, $key . " " . $value);
            }
            return $order = "ORDER BY " . implode(", ", $orderAr);
        }
    }

    private function getGroupString(): string {
        if (empty($this->group)) {
            return '';
        } else {
            return $order = "GROUP BY " . implode(", ", $this->group);
        }
    }

    private function getSelectString(): string {
        if (empty($this->select)) {
            return "*";
        }
        return implode(", ", $this->select);
    }

    private function getWhereString(array &$values = []) {
        if (empty($this->where)) {
            return "";
        }
        $wheres = [];
        foreach ($this->where as $key => $condition) {
            $condition = ConditionItem::cast($condition);
            if ($condition->operator == self::OPERATOR_IN || $condition->operator == self::OPERATOR_NOT_IN) {
                $where = '';
                if (is_array($condition->value)) {
                    $placeHolders = [];
                    foreach ($condition->value as $keyIn => $valueIn) {
                        $placeHolder = $this->getWherePlaceHolder($condition->field, $key . "_" . $keyIn);
                        $placeHolders[] = $placeHolder;
                        $values[$placeHolder] = $valueIn;
                    }
                    $placeHolderStr = implode(',', $placeHolders);
                    if ($condition->operator == self::OPERATOR_IN) {
                        $where = $condition->field . " IN(" . $placeHolderStr . ')';
                    } else {
                        $where = $condition->field . " NOT IN(" . $placeHolderStr . ')';
                    }
                }
            } else if ($condition->operator == self::OPERATOR_FULLTEXT_SEARCH) {
                $placeHolder = $this->getWherePlaceHolder($condition->field, $key);
                $values[$placeHolder] = $condition->value;
                $where = 'MATCH(' . $condition->field . ") AGAINST( " . $placeHolder . ")";
            } else {
                $placeHolder = $this->getWherePlaceHolder($condition->field, $key);
                $values[$placeHolder] = $condition->value;
                $where = $condition->field . " " . $condition->operator . " " . $placeHolder;
            }

            if ($where !== '') {
                if ($key != 0){
                    $where = $condition->logical . ' ' . $where;
                }
                $wheres[] = $where;
            }

        }
        $whereStr = "WHERE " . implode(" ", $wheres);
        return $whereStr;

    }

    private function getWherePlaceHolder($field, $indentify) {
        return ":where_" . $indentify . "_" . bin2hex($field);
    }

}