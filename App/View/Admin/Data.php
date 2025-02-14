<?php

namespace App\View\Admin;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;

class Data extends \App\Base\ViewAdmin {
    
    protected function init() {
        $this->metaData->title = 'Admin';
        $this->metaData->description = 'Admin > Data';
        
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/admin/data.min.css', Css::RENDER_FILE);
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/admin/data.js');
    }

    protected function renderAdminContent(): void {
        echo $this->templateHelper->getFromTemplateFile('admin/data.html', [
            
        ]);
    }

    protected function breadcumps(): array {
        return ['data'];
    }
}
