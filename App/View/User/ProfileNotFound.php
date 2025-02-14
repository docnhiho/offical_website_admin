<?php

namespace App\View\User;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;
use App\Base\View\Js as Js;
use App\Helper\LangUtil;

class ProfileNotFound extends \App\Base\ViewPublic {
    protected function renderMain() {
        echo $this->templateHelper->getFromTemplateFile('user/profileNotFound.html');
    }

    protected function init() {
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/user/profileNotFound.min.css');
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/user/profileNotFound.js', Js::POS_BODY_END);
    }

}
