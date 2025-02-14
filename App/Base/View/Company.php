<?php
namespace App\Base\View;

use App\Model\ParamModel as ParamModel;

class Company {
    public string $name = '';
    public string $address = '';
    public string $phone = '';
    public string $email = '';
    public function __construct(){
        $paramModel = new ParamModel();
        $this->name = $paramModel->getValueByName('company.name');
        $this->address = $paramModel->getValueByName('company.address');
        $this->phone = $paramModel->getValueByName('company.phone');
        $this->email = $paramModel->getValueByName('company.email');
    }
}