<?php

namespace App\Config;

class Common {
    public static function getDefaultTimezone(): string{
        return 'Asia/Ho_Chi_Minh';
    }
    public static function getImageFileTypes(): array {
        return [
            'png' => 'image/png',
            'wbmp' => 'image/bmp',
            'gif' => 'image/gif',
            'jpg' => 'image/jpeg'
        ];
    }
    
    public static function getAssetVersion(): string {
        return '23051801';
    }

    public static function getCronjobToken(): string{
        return 'alwieutyalvkshflisauvfhaslviuhwliutahferfghwwoeuvbyoihsaliutyaeu';
    }

}
