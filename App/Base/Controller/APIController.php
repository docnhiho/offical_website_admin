<?php
namespace App\Base\Controller;

use App\Helper\InputUtil as Input;
use App\Helper\ApiResultUtil as ApiResult;

abstract class APIController extends \App\Base\Controller {
    protected ApiResult $api;
    protected array $rawJson;
    public function __construct() {
        parent::__construct();
        $this->api = new ApiResult(ApiResult::STATUS_OK);
        $this->rawJson = Input::rawJson();
        return $this;
    }
}