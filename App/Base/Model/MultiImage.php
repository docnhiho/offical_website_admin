<?php

namespace App\Base\Model;

abstract class MultiImage extends \App\Base\Model implements \App\Base\Model\Part\AvatarIF {

    use \App\Base\Model\Part\AvatarTrait;

    /* ///////////////////    Table fields    /////////////////////////////// */


    public Field\NumberField $fieldId;
    public Field\NumberField $fieldIdEntity;
    public Field\NumberField $fieldIndex;

    public function __construct() {
        parent::__construct();

        $this->fieldId = $this->sf::number('id', 'ID image')
            ->setIsPrimary(true)
            ->createField();
        $this->fieldIdEntity = $this->sf::number('m_id_entity', 'Entity ID')
            ->createField();
        $this->fieldIndex = $this->sf::number('m_index', 'Index')
            ->createField();

        return $this;
    }

    protected function beforeAdd(array &$errors = []): bool {
        // Calc the index of new images
        $this->fieldIndex->setValue(1);
        $last = $this->db
            ->reset()
            ->where($this->fieldIdEntity->name(), $this->fieldIdEntity->getValue())
            ->order([
                $this->fieldIndex->name() => \App\Base\DbIF::ORDER_DESC
            ])
            ->getOne();
        if (!empty($last)) {
            $this->fieldIndex->setValue($last[$this->fieldIndex->name()] + 1);
        }
        return true;
    }

}
