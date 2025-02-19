<?php

namespace App\View\Admin;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;

class MediaType extends \App\Base\ViewAdmin {
    
    protected function init() {
        $this->metaData->title = 'Admin';
        $this->metaData->description = 'Admin > MediaType';
        
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/admin/mediaType.min.css', Css::RENDER_FILE);
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/admin/mediaType.js');
    }

    protected function renderAdminContent(): void {
        echo $this->templateHelper->getFromTemplateFile('admin/mediaType.html', [
            
        ]);
    }

    protected function breadcumps(): array {
        return ['mediaType'];
    }
}
