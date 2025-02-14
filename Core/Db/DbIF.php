<?php

namespace Core\Db;

interface DbIF {

    const JOIN_LEFT = 'LEFT';
    const JOIN_RIGHT = 'RIGHT';
    const JOIN_INNER = 'INNER';
    const JOIN_CROSS = 'CROSS';
    
    const OPERATOR_EQUAL = '=';
    const OPERATOR_NOT_EQUAL = '!=';
    const OPERATOR_LESS_THAN = '<';
    const OPERATOR_LESS_THAN_EQUAL = '<=';
    const OPERATOR_GREATER_THAN = '>';
    const OPERATOR_GREATER_THAN_EQUAL = '>=';
    const OPERATOR_IS = 'IS';
    const OPERATOR_IS_NOT = 'IS NOT';
    const OPERATOR_IN = 'IN';
    const OPERATOR_NOT_IN = 'NOT IN';
    const OPERATOR_FULLTEXT_SEARCH = 'FULLTEXT SEARCH';
    
    const ORDER_ASC = 'ASC';
    const ORDER_DESC = 'DESC';

    const LOGIC_AND = 'AND';
    const LOGIC_OR = 'OR';
}
