<?php

namespace App\Model;

use \App\Model\ParamGroupModel as ParamGroupModel;

class ParamModel extends \App\Base\Model {
    /** name of params */
    public \App\Base\Model\Field\StringField  $fieldName;

    /** group id of group that param belong to */
    public \App\Base\Model\Field\NumberField  $fieldIdGroup;

    /** value of param */
    public \App\Base\Model\Field\StringField $fieldValue;

    /** describle about the param */
    public \App\Base\Model\Field\StringField $fieldComment;

    public function __construct() {
        parent::__construct();

        $this->fieldName = $this->sf::string('m_name', 'Param name')
            ->setIsPrimary(true)
            ->createField();

        $this->fieldIdGroup = $this->sf::number('m_id_group', 'Param group ID')
            ->createField();

        $this->fieldValue = $this->sf::string('m_value', 'Value')
            ->setMaxLength(65535)
            ->createField();

        $this->fieldComment = $this->sf::string('m_comment', 'Note')
            ->setMaxLength(200)
            ->createField();

        return $this;
    }

    protected function beforeAdd(array &$errors = []): bool {
        // Check duplicate param name
        if (!$this->findOne($errors, [$this->fieldName])->isEmpty()){
            $errors[$this->fieldName->schema()->name][] = 'Param already exists';
            return false;
        }
        return true;
    }

    public function getValueByName(string $name): string{
        $paramModel = new ParamModel();
        $paramModel->fieldName->setValue($name);
        $paramModel = $paramModel->findOne();
        
        if($paramModel->isEmpty()){
            return '';
        }
        
        return $paramModel->fieldValue->getValue();
    }
    
    public function getAllByGroup(): array{
        $list = [];
        
        // Get all group
        $paramGroupModel = new ParamGroupModel();
        $paramGroupModel->fieldId->setOrder(\App\Base\DbIF::ORDER_ASC);
        $list = $paramGroupModel->find();

        foreach ($list as $key => $item){
            $item = ParamGroupModel::cast($item);
            $list[$key] = $item->toArray();
        }
        
        // Add undefined group
        $list[] = [
            $paramGroupModel->fieldId->name()   => -1,
            $paramGroupModel->fieldName->name() => 'Unknown group',
            $paramGroupModel->fieldNote->name() => 'Includes ungrouped param',
        ];
        
        // Get detail for group
        foreach ($list as $key => $group) {
            $list[$key]['params'] = $this->getByGroup($group[$paramGroupModel->fieldId->name()]);
        }
        
        return $list;
    }
    
    private function getByGroup(int $groupId): array{
        $list = $this->db
                ->reset()
                ->where($this->fieldIdGroup->schema()->name, $groupId)
                ->get();
        return $list;
    }

    public static function getTableName(): string {
        return 'param';
    }

}
