<?php

namespace App\Helper;

class ApiResultUtil extends \Core\Helper\ApiResult {

    public function __construct($status = self::STATUS_OK, $msg = '') {
        parent::__construct($status, $msg);
        return $this;
    }

}
