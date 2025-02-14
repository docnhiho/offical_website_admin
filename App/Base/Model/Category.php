<?php

namespace App\Base\Model;

abstract class Category extends \App\Base\Model implements \App\Base\Model\Part\AvatarIF {

    use \App\Base\Model\Part\AvatarTrait;
    use \App\Base\Model\Part\SeoTrait;
    use \App\Base\Model\Part\ParentChildTrait;

    const VALUE_STATUS__READY = 'ready';

    public Field\NumberField $fieldId;
    public Field\StringField $fieldTitle;
    public Field\StringField $fieldStatus;
    public Field\NumberField $fieldView;

    public function __construct() {
        parent::__construct();

        $this->fieldId = $this->sf::number('id', 'Category ID')
            ->setIsPrimary(true)
            ->setAutoIncrement(true)
            ->createField();

        $this->fieldTitle = $this->sf::string('m_title', 'Category Name')
            ->setMaxLength(100)
            ->createField();

        $this->fieldStatus = $this->sf::string('m_status', 'Status')
            ->setEnum([
                self::VALUE_STATUS__READY => 'Ready'
            ])
            ->createField();

        $this->fieldView = $this->sf::number('m_view', 'View')
            ->setDefault(0)
            ->createField();
    }
}
