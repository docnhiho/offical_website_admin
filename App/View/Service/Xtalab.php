<?php

namespace App\View\Service;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;
use App\Base\View\Js as Js;
use App\Helper\LangUtil;

class Xtalab extends \App\Base\ViewPublic {

    protected function renderMain() {
        echo $this->templateHelper->getFromTemplateFile('service/xtalab.html');
    }

    protected function init() {
        $this->metaData->title = "Xtalab";
        $this->metaData->description = "AI-based microscopic image analysis";
        // For css
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . "css/service/xtalab.css", Css::RENDER_PLAIN);
        // For js
        $this->metaData->addJS(MetaData::ASSET_FOLDER . "js/service/xtalab.js");
    }
    protected function getHeaderMenuActive(): array {
        return ['service', 'xtalab'];
    }
}
