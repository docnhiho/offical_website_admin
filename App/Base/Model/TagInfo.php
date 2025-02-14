<?php

namespace App\Base\Model;

use App\Helper\PagingUtil as PagingUtil;

abstract class TagInfo extends \App\Base\Model {

    public Field\NumberField $fieldId;
    public Field\StringField $fieldTitle;
    public Field\StringField $fieldTitleSearch;
    public Field\NumberField $fieldTotalUsed;

    public function __construct() {
        parent::__construct();

        $this->fieldId = $this->sf::number('id', 'ID')
            ->setAutoIncrement(true)
            ->setIsPrimary(true)
            ->createField();

        $this->fieldTitle = $this->sf::string('m_title', 'Title')
            ->setMaxLength(255)
            ->createField();

        $this->fieldTitleSearch = $this->sf::string('m_title_search', 'Title (search)')
            ->createField();

        $this->fieldTotalUsed = $this->sf::number('m_total_used', 'Number of uses')
            ->createField();

        return $this;
    }

    protected function beforeAdd(array &$errors = []): bool {
        $this->setFieldTitleSearch();
        return true;
    }

    protected function beforeUpdate(array &$errors = []): bool {
        $this->setFieldTitleSearch();
        return true;
    }

    public function list(PagingUtil &$paging = null, array $filter = [], array $order = []): array {
        $this->db->reset();

        // For filter
        if (!empty($filter)) {
            $this->db->where($filter);
        }

        // Calc total item
        $this->db->select('count(' . static::getTableName() . '.' . $this->fieldId->schema()->name . ') as m_total');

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
        if (!empty($order)) {

            $this->db->order($order);
        }

        $list = $this->db->get();

        return $list;
    }

    /**
     * Get the top rank of tag info by total number of uses
     * @param int $topBy limit of rank, default = 10
     * @return array list of top rank
     */
    public function listTopUsed(int $topBy = 10): array {
        $instance = new static();
        $instance->limit($topBy);
        $instance->fieldTotalUsed->setOrder(\App\Base\DbIF::ORDER_DESC);

        return $instance->find();
    }
    
    public function search(string $title): array {
        $titleSearch = $this->calcFulltextSearch($title);
        $list = $this->db
                ->reset()
                ->where($this->fieldTitleSearch->name(), $titleSearch, \App\Base\DbIF::OPERATOR_FULLTEXT_SEARCH)
                ->get();

        return $list;
    }

    
    //////// For internal use ONLY /////////////////////////////////////////////
    private function setFieldTitleSearch(): void{
        if ($this->fieldTitle->isSettedValue()) {
            $nameSearch = $this->calcFulltextSearch($this->fieldTitle->getValue());
            $this->fieldTitleSearch->setValue($nameSearch);
        }
    }
}
