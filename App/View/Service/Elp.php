<?php

namespace App\View\Service;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;
use App\Base\View\Js as Js;
use App\Helper\LangUtil;

class Elp extends \App\Base\ViewPublic {

    protected function renderMain() {
        echo $this->templateHelper->getFromTemplateFile('service/elp.html');
    }

    protected function init() {
        $this->metaData->title = "ELP-Easy Learning Platform for everyone";
        $this->metaData->description = "Visually impaired-friendly video conference platform";
        // For css
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . "css/service/elp.css", Css::RENDER_PLAIN);
        // For js
        $this->metaData->addJS(MetaData::ASSET_FOLDER . "js/service/elp.js");
    }
    protected function getHeaderMenuActive(): array {
        return ['service', 'elp'];
    }
}
