<?php
namespace App\View\Contact;
use App\Base\View\Css as Css;
use App\Base\View\MetaData as MetaData;
use App\Helper\LangUtil;

class Index extends \App\Base\ViewPublic{

    protected function init() {
        $this->metaData->title = 'Contact';
        $this->metaData->description = 'Contact us';

        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/contact/index.min.css');
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/contact/index.js');
    }

    protected function renderMain() {
        echo $this->templateHelper->getFromTemplateFile('contact/main.html');
    }
    protected function getHeaderMenuActive(): array {
        return ['contact'];
    }
}