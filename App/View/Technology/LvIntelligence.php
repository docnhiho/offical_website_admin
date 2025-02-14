<?php

namespace App\View\Technology;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;
use App\Base\View\Js as Js;
use App\Helper\LangUtil;

class LvIntelligence extends \App\Base\ViewPublic {

    protected function renderMain() {
        echo $this->templateHelper->getFromTemplateFile('technology/lvIntelligence.html');
    }

    protected function init()
    {
        $this->metaData->title = "LV Intelligence";
        $this->metaData->description = "";
        // For css
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . "css/technology/lvIntelligence.css", Css::RENDER_PLAIN);
        // For js
        $this->metaData->addJS(MetaData::ASSET_FOLDER . "js/technology/lvIntelligence.js");
    }
    protected function getHeaderMenuActive(): array {
        return ['technology', 'lv'];
    }
}
