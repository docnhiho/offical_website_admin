<?php

namespace App\Base\Model\Schema;

use App\Base\Model\Field\StringField;

class StringSchema extends BaseSchema{
    public int $maxLength;
    public int $minLength;

    public function setMaxLength(int $maxLength): static{
        $this->maxLength = $maxLength;
        return $this;
    }
    public function setMinLength(int $minLength): static{
        $this->minLength = $minLength;
        return $this;
    }

    protected function additionValidate($value, array &$errors) {
        $valueLen = mb_strlen($value);
        if (isset($this->minLength) && $valueLen < $this->minLength){
            array_push($errors, $this->label . ' is less than min length ('.$this->minLength.' character(s))');
        }
        if (isset($this->maxLength) && $valueLen > $this->maxLength){
            array_push($errors, $this->label . ' is greater than max length ('.$this->maxLength.' character(s))');
        }
    }

    public function createField(): StringField {
        return new StringField($this);
    }

    protected function processNormalize(mixed $value) {
        return (string)$value;
    }
}
