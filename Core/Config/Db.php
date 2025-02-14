<?php

namespace Core\Config;

abstract class Db {
    abstract public static function dbHost(): string;
    abstract public static function dbUser(): string;
    abstract public static function dbPass(): string;
    abstract public static function dbName(): string;
}
