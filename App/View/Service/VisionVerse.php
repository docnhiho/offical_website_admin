<?php

namespace App\View\Service;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;
use App\Base\View\Js as Js;
use App\Helper\LangUtil;

class VisionVerse extends \App\Base\ViewPublic {

    protected function renderMain() {
        echo $this->templateHelper->getFromTemplateFile('service/visionVerse.html');
    }

    protected function init()
    {
        $this->metaData->title = "Vision Verse";
        $this->metaData->description = "";
        // For css
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . "css/service/visionVerse.css", Css::RENDER_PLAIN);
        // For js
        $this->metaData->addJS(MetaData::ASSET_FOLDER . "js/service/visionVerse.js");
    }
    protected function getHeaderMenuActive(): array {
        return ['service', 'visionVerse'];
    }
}
