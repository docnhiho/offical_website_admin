<?php

namespace App\Base\Model\Field;

use App\Base\Model\Schema\NumberSchema;

class NumberField extends BaseField {

    public function __construct(NumberSchema $schema) {
        parent::__construct($schema);
    }

    public function schema(): NumberSchema {
        return NumberSchema::cast($this->schema);
    }

}