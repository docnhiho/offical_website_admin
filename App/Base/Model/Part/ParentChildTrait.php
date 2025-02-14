<?php

namespace App\Base\Model\Part;

use App\Base\Model\Schema\SchemaFactory;

trait ParentChildTrait {
    public \App\Base\Model\Field\NumberField $fieldIdParent;

    public \App\Base\Model\Field\NumberField $fieldIndex;

    /**
     * @var static[] List of direct child of this model.
     */
    public array $directChilds = [];
    protected function initParentChildTrait() {
        $this->fieldIdParent = SchemaFactory::number('m_id_parent', 'Parent category ID')
            ->setDefault(static::idParentRoot())
            ->createField();

        $this->fieldIndex = SchemaFactory::number('m_index', 'Category order')
            ->setDefault(1)
            ->createField();
    }

    protected function beforeAddParentChildTrait(array &$errors = []): bool {
        $instance = $this->clone();
        $instance->fieldIndex->setOrder(\App\Base\DbIF::ORDER_DESC);
        // Calc the index of new pattern
        $last = $instance->findOne($errors, [
            $this->fieldIdParent
        ]);
        if (!$last->isEmpty()){
            $this->fieldIndex->setValue($last->fieldIndex->getValue() + 1);
        }
        return true;
    }

    public function getAllChild(): array {
        $instance = $this->clone();
        // Get from database
        $instance->directChilds = $instance->getDirectChild();
        foreach ($instance->directChilds as &$item){
            $item = self::cast($item);
            $item->directChilds = $item->getAllChild();
        }

        return $instance->directChilds;
    }

    public function getAllParent(array &$errors = []): array {
        if (!$this->fieldId->isSettedValue()){
            return [];
        }
        $instance = $this->clone();
        $parents = [];

        while ($instance->fieldId->isSettedValue() && $instance->fieldId->getValue() != static::idParentRoot()){
            $instance->fieldId->setValue($instance->fieldIdParent->getValue());
            $instance = $instance->findOne($errors, [
                $this->fieldId
            ]);
            if (!$instance->isEmpty()) {
                $parents[] = $instance->clone();
            }
        }
        return array_reverse($parents);
    }

    public function getDirectChild(array &$errors = []): array {
        $instance = $this->clone();
        $instance->fieldIdParent->setValue($instance->fieldId->getValue());
        $instance->fieldIndex->setOrder(\App\Base\DbIF::ORDER_ASC);
        $list = $instance->find($errors, [
            $instance->fieldIdParent
        ]);

        return $list;
    }

    abstract public static function idParentRoot(): int;

}
