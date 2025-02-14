<?php

namespace App\Model;

class StatisticAccessModel extends \App\Base\Model {

    public \App\Base\Model\Field\NumberField $fieldId;
    public \App\Base\Model\Field\NumberField  $fieldYear;
    public \App\Base\Model\Field\NumberField  $fieldMonth;
    public \App\Base\Model\Field\NumberField  $fieldDate;
    public \App\Base\Model\Field\NumberField  $fieldHouse;
    public \App\Base\Model\Field\NumberField  $fieldTotal;

    public function __construct() {
        parent::__construct();
        $this->fieldId = $this->sf::number('id', 'Statistic ID')
            ->setIsPrimary(true)
            ->setAutoIncrement(true)
            ->createField();

        $this->fieldYear = $this->sf::number('m_year', 'Year')
            ->createField();

        $this->fieldMonth = $this->sf::number('m_month', 'Month')
            ->createField();

        $this->fieldDate = $this->sf::number('m_date', 'Date')
            ->createField();

        $this->fieldHouse = $this->sf::number('m_hour', 'time')
            ->createField();

        $this->fieldTotal = $this->sf::number('m_total', 'Total access')
            ->setDefault(0)
            ->createField();

        return $this;
    }

    public static function getTableName(): string {
        return 'statistic_access';
    }


}
