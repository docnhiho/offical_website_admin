<?php

namespace App\Base\View;

class js {

    const POS_HEAD_START = 'POS_HEAD_START';
    const POS_HEAD_END = 'POS_HEAD_END';
    const POS_BODY_START = 'POS_BODY_START';
    const POS_BODY_END = 'POS_BODY_END';
    const RENDER_PLAIN = 'PLAIN';
    const RENDER_FILE = 'FILE';

    public string $file;
    public string $pos;
    public string $renderType;
    public string $async;
    public string $defer;
    
    public static function cast($value): Js{
        return $value;
    }

}
