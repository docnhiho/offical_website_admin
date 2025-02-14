<?php

namespace App\Base\Model\Schema;

use App\Base\Model\Field\NumberField;

class NumberSchema extends BaseSchema{
    public int $max;
    public int $min;
    public bool $autoIncrement;

    public function setAutoIncrement(bool $isAutoIncrement = false): static{
        $this->autoIncrement = $isAutoIncrement;
        return $this;
    }
    public function setMax(int $max): static{
        $this->max = $max;
        return $this;
    }
    public function setMin(int $min): static{
        $this->min = $min;
        return $this;
    }

    protected function additionValidate($value, array &$errors){
        if (isset($this->min) && $value < $this->min){
            array_push($errors, $this->label . ' is less than min ('.$this->min.')');
        }
        if (isset($this->max) && $value > $this->max){
            array_push($errors, $this->label . ' is greater than max ('.$this->max.')');
        }
    }

    public function createField(): NumberField {
        return new NumberField($this);
    }

    protected function processNormalize(mixed $value) {
        $value = (int)$value;
        return $value;
    }
}
