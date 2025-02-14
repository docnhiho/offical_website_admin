<?php

namespace App\View\Recruitment;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;
use App\Base\View\Js as Js;
use App\Helper\LangUtil;

class Main extends \App\Base\ViewPublic {

    protected function renderMain() {
        echo $this->templateHelper->getFromTemplateFile('recruitment/index.html');
    }

    protected function init() {
        $this->metaData->title = "Light Vision | AI solutions";
        $this->metaData->description = "Company specializing in AI solutions and applications";
        $this->metaData->keyWord = "AI solutions";
        // For css
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . "css/recruitment/index.css", Css::RENDER_PLAIN);
        // For js
        $this->metaData->addJS(MetaData::ASSET_FOLDER . "js/recruitment/index.js");
    }
    protected function getHeaderMenuActive(): array {
        return ['recruitment'];
    }
}
