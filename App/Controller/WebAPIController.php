<?php
namespace App\Controller;

use App\Config\Lang;
use App\Config\Lang as LangConfig;
use App\Helper\InputUtil;
use App\Helper\LangUtil;

class WebAPIController extends \App\Base\Controller\APIController{
    public function getTrans(){
        $this->api->setOK('Get translated data successfully!');
        $modules = InputUtil::get('modules');
        $modules = explode(',', $modules);
        // Get current lang before running logic
        $currentLang = LangUtil::$lang;
        foreach (LangConfig::getAvailableLang() as $lang){
            LangUtil::$lang = $lang;
            $this->api->data[$lang] = LangUtil::getInstance()->getTransDatas($modules);
        }
        // Set current lang back after running logic
        LangUtil::$lang = $currentLang;

        // Print result
        echo $this->api->output();
    }
}
