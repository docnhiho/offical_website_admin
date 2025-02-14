<?php

namespace App\Base\Model\Field;

use App\Base\Model\Schema\StringSchema;

class StringField extends BaseField {

    public function __construct(StringSchema $schema) {
        parent::__construct($schema);
    }

    public function schema(): StringSchema {
        return StringSchema::cast($this->schema);
    }
}