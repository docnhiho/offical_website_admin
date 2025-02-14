<?php

namespace App\View\Admin;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;

class Technology extends \App\Base\ViewAdmin {
    
    protected function init() {
        $this->metaData->title = 'Admin';
        $this->metaData->description = 'Admin > Technology';
        
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/admin/technology.min.css', Css::RENDER_FILE);
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/admin/technology.js');
    }

    protected function renderAdminContent(): void {
        echo $this->templateHelper->getFromTemplateFile('admin/technology.html', [
            
        ]);
    }

    protected function breadcumps(): array {
        return ['technology'];
    }
}
