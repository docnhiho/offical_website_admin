<?php

namespace App\Controller;

use App\Model\UserModel as UserModel;
use App\Model\ContactFormModel as ContactFormModel;
use App\Helper\ApiResultUtil as ApiResult;

class AdminContactFormAPIController extends \App\Base\Controller\AdminAPIController {

    public function __construct() {
        parent::__construct();
        return $this;
    }

    public function index() {
        //
    }
    
    public function list() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $this->api->msg = 'Load list successfully';
        $contactFormModel = new ContactFormModel;
        $this->api->data = $contactFormModel->list();

        echo $this->api->output();
    }
    
    public function delete() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $this->api->msg = 'Deleted successfully';
        $contactFormModel = new ContactFormModel;
        $contactFormModel->fieldId->setValue($this->rawJson['id']);
        $errors = [];
        $ret = $contactFormModel->delete($errors);

        if ($ret !== true) {
            $this->api->setNG('Delete failed');
            $this->api->data = [
                'errors' => $errors
            ];
        }

        echo $this->api->output();
    }
    
}
