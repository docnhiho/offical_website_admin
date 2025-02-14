<?php
namespace App\View\PdfSynthetic;
use App\Base\View\Css as Css;
use App\Base\View\MetaData as MetaData;
use App\Helper\LangUtil;

class Main extends \App\Base\ViewPublic{

    protected function init() {
        $this->metaData->title = 'PdfSynthetic';
        $this->metaData->description = '';

        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/pdfSynthetic/index.min.css');
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/pdfSynthetic/index.js');
    }

    protected function renderMain() {
        echo $this->templateHelper->getFromTemplateFile('pdfSynthetic/index.html');
    }
    protected function getHeaderMenuActive(): array {
        return ['pdfSynthetic'];
    }
}