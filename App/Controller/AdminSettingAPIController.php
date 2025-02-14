<?php

namespace App\Controller;

use App\Model\UserModel as UserModel;
use App\Model\ParamModel as ParamModel;
use App\Model\ParamGroupModel as ParamGroupModel;
use App\Helper\ApiResultUtil as ApiResult;

class AdminSettingAPIController extends \App\Base\Controller\AdminAPIController {

    public function __construct() {
        parent::__construct();
        return $this;
    }
    public function index() {
        //
    }

    public function deleteParam() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $this->api->msg = 'Deleted successfully';
        $paramModel = new ParamModel();
        $errors = [];
        $paramModel->fieldName->setValue($this->rawJson['name']);
        $ret = $paramModel->delete($errors);

        if ($ret !== true) {
            $this->api->setNG('Delete failed');
            $this->api->data = [
                'errors' => $errors
            ];
        }

        echo $this->api->output();
    }

    public function deleteParamGroup() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $this->api->msg = 'Deleted successfully';
        $paramGroupModel = new ParamGroupModel();
        $paramGroupModel->fieldId->setValue($this->rawJson['id']);
        $errors = [];
        $ret = $paramGroupModel->delete($errors);

        if ($ret !== true) {
            $this->api->setNG('Delete failed');
            $this->api->data = [
                'errors' => $errors
            ];
        }

        echo $this->api->output();
    }

    public function addParam() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $this->api->msg = 'Added successfully';
        $paramModel = new ParamModel();
        $paramModel->fieldName->setValue($this->rawJson['name']);
        $paramModel->fieldValue->setValue($this->rawJson['value']);
        $paramModel->fieldComment->setValue($this->rawJson['comment']);
        $errors = [];
        $ret = $paramModel->add($errors);

        if ($ret !== true) {
            $this->api->setNG('Add failed');
            $this->api->data = [
                'errors' => $errors
            ];
        }

        echo $this->api->output();
    }
    
    public function updateParam() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $this->api->msg = 'Update successful';
        $paramModel = new ParamModel();
        $paramModel->fieldName->setValue($this->rawJson['name']);
        $paramModel->fieldIdGroup->setValue($this->rawJson['id_group']);
        $paramModel->fieldValue->setValue($this->rawJson['value']);
        $errors = [];
        $ret = $paramModel->update($errors, [
            $paramModel->fieldIdGroup,
            $paramModel->fieldValue
        ]);

        if ($ret !== true) {
            $this->api->setNG('Update failed');
            $this->api->data = [
                'errors' => $errors
            ];
        }

        echo $this->api->output();
    }

    public function addParamGroup() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $this->api->msg = "Added successfully";
        $paramGroupModel = new ParamGroupModel();
        $paramGroupModel->fieldName->setValue($this->rawJson['name']);
        $paramGroupModel->fieldNote->setValue($this->rawJson['note']);
        $errors = [];
        $ret = $paramGroupModel->add($errors);

        if ($ret !== true) {
            $this->api->setNG('Add failed');
            $this->api->data = [
                'errors' => $errors
            ];
        }

        echo $this->api->output();
    }
    
    public function updateParamGroup() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $this->api->msg = "Update successful";
        $paramGroupModel = new ParamGroupModel();
        $paramGroupModel->fieldId->setValue($this->rawJson['id']);
        $paramGroupModel->fieldName->setValue($this->rawJson['name']);
        $paramGroupModel->fieldNote->setValue($this->rawJson['note']);
        $errors = [];
        $ret = $paramGroupModel->update($errors, [
            $paramGroupModel->fieldName,
            $paramGroupModel->fieldNote
        ]);

        if ($ret !== true) {
            $this->api->setNG('Update failed');
            $this->api->data = [
                'errors' => $errors
            ];
        }
        echo $this->api->output();
    }
    
    public function listParam(){
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $this->api->msg = 'Load list successful';
        $paramModel = new ParamModel();
        $this->api->data = $paramModel->getAllByGroup();

        echo $this->api->output();
    }

}
