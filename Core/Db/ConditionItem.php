<?php

namespace Core\Db;
class ConditionItem {
    public string $field = '';
    public mixed $value = '';
    public string $operator = DbIF::OPERATOR_EQUAL;
    public string $logical = DbIF::LOGIC_AND;

    public function __construct() {
    }

    public static function cast(self $conditionItem): self{
        return $conditionItem;
    }
}