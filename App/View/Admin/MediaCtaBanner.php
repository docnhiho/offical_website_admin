<?php

namespace App\View\Admin;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;

class MediaCtaBanner extends \App\Base\ViewAdmin {
    
    protected function init() {
        $this->metaData->title = 'Admin';
        $this->metaData->description = 'Admin > MediaCtaBanner';
        
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/admin/mediaCtaBanner.min.css', Css::RENDER_FILE);
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/admin/mediaCtaBanner.js');
    }

    protected function renderAdminContent(): void {
        echo $this->templateHelper->getFromTemplateFile('admin/mediaCtaBanner.html', [
            
        ]);
    }

    protected function breadcumps(): array {
        return ['mediaCtaBanner'];
    }
}
