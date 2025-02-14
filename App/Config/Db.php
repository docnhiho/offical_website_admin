<?php

namespace App\Config;

class Db extends \Core\Config\Db {

    // These params must be change to correct with your system

    public static function dbHost(): string {
        return 'localhost';
    }

    public static function dbName(): string {
        return 'db';
    }

    public static function dbPass(): string {
        return '123456';
    }

    public static function dbUser(): string {
        return 'root';
    }

    // These params don't need to change, but if you want, you can change it
    
    /**
     * Get the text that append to each word of fulltext field
     * @return string
     */
    public static function fullTextSearchMask(): string{
        return 'sss';
    }
}
