<?php
namespace App\Config;
class Lang extends \Core\Config\Lang{

    /**
     * @inheritDoc
     */
    public static function getAvailableLang(): array {
        return [
            'en',
            'ko',
            'vi',
            'rus',
            'fr'
        ];
    }
}