<?php
namespace App\Base\Model\Schema;

class SchemaFactory{
    public static function number(string $name, string $label): NumberSchema{
        return new NumberSchema($name, $label);
    }
    public static function string(string $name, string $label): StringSchema{
        return new StringSchema($name, $label);
    }
}