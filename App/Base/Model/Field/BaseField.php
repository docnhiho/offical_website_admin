<?php

namespace App\Base\Model\Field;

use App\Base\Model\Schema\BaseSchema;

abstract class BaseField {
    protected mixed      $value         = null;
    protected bool       $isSettedValue = false;

    protected string      $order         = '';

    protected BaseSchema $schema;

    public function __construct($schema) {
        $this->schema = $schema;
    }

    /**
     * @return mixed
     */
    public function getValue(mixed $default = null): mixed {
        if (!$this->isSettedValue){
            return $default;
        }
        return $this->value;
    }

    public function getOrder(): string {
        return $this->order;
    }

    /**
     * @return mixed
     */
    public function getValueEnum(mixed $default = null): mixed {
        if (!$this->isSettedValue){
            return $default;
        }
        if (empty($this->schema()->enum) || !isset($this->schema()->enum[$this->value])){
            return $default;
        }
        return $this->schema()->enum[$this->value];
    }

    /**
     * @return bool
     */
    public function isSettedValue(): bool {
        return $this->isSettedValue;
    }


    /**
     * @param mixed $value
     * @return BaseField
     */
    public function setValue(mixed $value, $normalize = false): static {
        if ($normalize){
            $value = $this->schema()->normalize($value);
        }
        $this->value = $value;
        $this->isSettedValue = true;
        return $this;
    }

    public function setOrder(string $order): static {
        $this->order = $order;
        return $this;
    }

    /**
     * @param mixed $value
     * @return BaseField
     */
    public function unsetValue(): static {
        $this->value = null;
        $this->isSettedValue = false;
        return $this;
    }

    public function validate(&$errors = []): bool{
        if (!$this->isSettedValue()){
            return true;
        }
        return $this->schema->validate($this->value, $errors);
    }

    public static function cast($obj): static {
        return $obj;
    }

    public function name(): string{
        return $this->schema()->name;
    }

    public abstract function schema(): BaseSchema;
}