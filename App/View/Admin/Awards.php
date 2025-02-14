<?php

namespace App\View\Admin;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;

class Awards extends \App\Base\ViewAdmin {
    
    protected function init() {
        $this->metaData->title = 'Admin';
        $this->metaData->description = 'Admin > Awards';
        
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/admin/awards.min.css', Css::RENDER_FILE);
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/admin/awards.js');
    }

    protected function renderAdminContent(): void {
        echo $this->templateHelper->getFromTemplateFile('admin/awards.html', [
            
        ]);
    }

    protected function breadcumps(): array {
        return ['data', 'awards'];
    }
}
