<?php
namespace App\Base\View;

use App\Model\ParamModel as ParamModel;

class PageSetting {
    public bool $gaShow = true;
    public string $gaID = '';
    public function __construct(){
        $paramModel = new ParamModel();
        $this->gaID = $paramModel->getValueByName('website.gaID');
    }
}