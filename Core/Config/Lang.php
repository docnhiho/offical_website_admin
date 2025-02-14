<?php
namespace Core\Config;

abstract class Lang{
    /**
     * Get list avaiable language that used in website
     * @return array list of available language, ex: ['en', 'vi']
     */
    abstract static function getAvailableLang(): array;
}