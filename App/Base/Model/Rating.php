<?php

namespace App\Base\Model;

abstract class Rating extends \App\Base\Model {

    public Field\NumberField $fieldId;
    public Field\NumberField $fieldIdEntity;
    public Field\NumberField $fieldIdUser;
    public Field\NumberField $fieldStar;
    public Field\StringField $fieldComment;
    public Field\NumberField $fieldTime;

    public function __construct() {
        parent::__construct();

        $this->fieldId = $this->sf::number('id', 'Rating ID')
            ->setIsPrimary(true)
            ->createField();

        $this->fieldIdEntity = $this->sf::number('m_id_entity', 'Entity ID')
            ->setNullAble(false)
            ->createField();

        $this->fieldIdUser = $this->sf::number('m_id_user', 'User ID')
            ->createField();

        $this->fieldStar = $this->sf::number('m_star', 'Star')
            ->setNullAble(false)
            ->setMin(1)
            ->setMax(5)
            ->createField();

        $this->fieldComment = $this->sf::string('m_comment', 'Comment')
            ->setMaxLength(5000)
            ->createField();

        $this->fieldTime = $this->sf::number('m_time', 'Time')
            ->createField();

        return $this;
    }

    protected function beforeAdd(array &$errors = []): bool {
        $this->fieldTime->setValue(time(), true);
        return true;
    }

}
