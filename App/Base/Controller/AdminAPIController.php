<?php

namespace App\Base\Controller;

use App\Helper\InputUtil as Input;
use App\Helper\ApiResultUtil as ApiResult;

abstract class AdminAPIController extends APIController {

    protected function checkRole(int $minRole) {
        $currentUserRole = -1;
        if (!empty($this->userInfo)) {
            $currentUserRole = $this->userInfo['role'] * 1;
        }
        if ($currentUserRole < $minRole) {
            $this->api->msg = 'Action not allowed';
            $this->api->status = ApiResult::STATUS_NG;

            echo $this->api->output();
            exit;
        }
    }

}
