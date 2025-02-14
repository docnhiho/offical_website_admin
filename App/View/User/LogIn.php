<?php

namespace App\View\User;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;
use App\Base\View\Js as Js;
use App\Helper\LangUtil;

class LogIn extends \App\Base\ViewPublic {
    public string $redirectUrl = '';
    protected function renderMain() {
        echo $this->templateHelper->getFromTemplateFile('user/login.html',[
            'redirect_login' => base64_decode($this->redirectUrl)
        ]);
    }

    protected function init() {
        $this->pageSetting->gaShow = false;
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/user/login.min.css');
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/user/login.js', Js::POS_BODY_END);
    }

}
