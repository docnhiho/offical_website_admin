<?php

namespace App\Base\Model\Schema;

use App\Base\Model\Field\BaseField;

abstract class BaseSchema {
    /**
     * @var string $name Name of field in table of database
     */
    public string $name;

    /**
     * @var bool $isPrimary Field is primary of field or not
     */
    public bool $isPrimary = false;

    /**
     * @var bool $nullAble Field is allowed as null or not
     */
    public bool $nullAble = true;

    /**
     * @var string $label Display label of field
     */
    public string $label;

    /**
     * @var mixed $default Default value of field
     */
    public mixed $default;

    /**
     * @var array $list Single list of value - indexed array
     */
    public array $list = [];

    /**
     * @var array $enum List of key-value pair - Associative array
     */
    public array $enum = [];

    public function __construct(string $name, string $label) {
        $this->name = $name;
        $this->label = $label;
        return $this;
    }

    public function setName(string $name): static {
        $this->name = $name;
        return $this;
    }

    public function setLabel(string $label): static {
        $this->label = $label;
        return $this;
    }

    public function setIsPrimary(bool $isPrimary): static {
        $this->isPrimary = $isPrimary;
        return $this;
    }

    public function setNullAble(bool $nullAble = true): static {
        $this->nullAble = $nullAble;
        return $this;
    }

    public function setDefault(mixed $default): static {
        $this->default = $default;
        return $this;
    }

    /**
     * Set list of value for this field
     * @param array $list indexed array of values, such as: [1, 9, 11]
     * @return BaseSchema $this
     */
    public function setList(array $list): static {
        $this->list = $list;
        return $this;
    }

    /**
     * Set key-value pair for this field
     * @param array $enum associative array of values, such as: [1 => "Male", 2 => "Female"]
     * @return BaseSchema $this
     */
    public function setEnum(array $enum): static {
        $this->enum = $enum;
        return $this;
    }

    public function normalize(mixed $value){
        return $this->processNormalize($value);
    }

    public function validate($value, array &$errors): bool {
        // For list of value
        if (!empty($this->list)) {
            if (!in_array($value, $this->list)) {
                array_push($errors, $this->label . ' is not in list of [' . join(', ', $this->list) . ']');
            }
        }

        // For list of key-value pair
        if (!empty($this->enum)) {
            if (!in_array($value, array_keys($this->enum))) {
                $msg = array_map(function ($key, $value) {
                    return $key . '(' . $value . ')';
                },
                    array_keys($this->enum),
                    $this->enum);
                $msg = join(', ', $msg);
                array_push($errors, $this->label . ' is not in list of [' . $msg . ']');
            }
        }

        $this->additionValidate($value, $errors);
        if (!empty($errors)) {
            return false;
        }

        return true;
    }

//    abstract public function createField(): BaseField;

    public static function cast($obj): static {
        return $obj;
    }

    abstract protected function additionValidate($value, array &$errors);

    abstract protected function processNormalize(mixed $value);
}
