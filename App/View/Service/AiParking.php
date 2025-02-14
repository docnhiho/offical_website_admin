<?php

namespace App\View\Service;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;
use App\Base\View\Js as Js;
use App\Helper\LangUtil;

class AiParking extends \App\Base\ViewPublic {

    protected function renderMain() {
        echo $this->templateHelper->getFromTemplateFile('service/aiParking.html');
    }

    protected function init() {
        $this->metaData->title = "AI Parking";
        $this->metaData->description = "AI Parking application, find and share parking lot easy";
        // For css
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . "css/service/aiParking.css", Css::RENDER_PLAIN);
        // For js
        $this->metaData->addJS(MetaData::ASSET_FOLDER . "js/service/aiParking.js");
    }
    protected function getHeaderMenuActive(): array {
        return ['service', 'parking'];
    }
}
