<?php

namespace App\Base\View;

class Css {

    const RENDER_PLAIN = 'PLAIN';
    const RENDER_FILE = 'FILE';

    public string $file;
    public string $renderType;
    
    public static function cast($value): Css{
        return $value;
    }

}
