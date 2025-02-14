<?php

namespace App\Controller;

use App\Helper\LangUtil;
use App\Model\ContactFormModel as ContactFormModel;
use App\Helper\ApiResultUtil as ApiResult;

class CommonAPIController extends \App\Base\Controller\APIController {

    public function __construct() {
        parent::__construct();
        return $this;
    }

    public function index() {
        //
    }
    
    public function addContactForm() {
        $this->api->msg = LangUtil::trans('notification.addedSuccessfully');
        $contactFormModel = new ContactFormModel();
        $contactFormModel->fieldIdUser->setValue(empty($this->userInfo) ? -1: $this->userInfo['id']);
        $contactFormModel->fieldEmail->setValue($this->rawJson['email']);
        $contactFormModel->fieldContent->setValue($this->rawJson['content']);
        $contactFormModel->fieldFromLink->setValue($this->rawJson['from_link']);
        $errors = [];
        $ret = $contactFormModel->add($errors);

        if ($ret !== true) {
            $this->api->setNG(LangUtil::trans('notification.addFailed'));
            $this->api->data = [
                'errors' => $errors
            ];
        }

        echo $this->api->output();
    }
    
}
