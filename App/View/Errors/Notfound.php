<?php

namespace App\View\Errors;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;
use App\Base\View\Js as Js;
use App\Helper\LangUtil;

class Notfound extends \App\Base\ViewPublic {

    protected function renderMain() {
        echo $this->templateHelper->getFromTemplateFile('errors/notfound.html');
    }

    protected function init() {
        $this->metaData->title = 'Not Found';
        $this->metaData->description = 'The page you just requested is not available on the system, or has been moved to another place. You can return to the home page now';
        
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/errors/notFound.min.css', Css::RENDER_FILE);
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/errors/notFound.js');
    }

}
