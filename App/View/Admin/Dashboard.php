<?php

namespace App\View\Admin;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;

class Dashboard extends \App\Base\ViewAdmin {
    
    protected function init() {
        $this->metaData->title = 'Admin';
        $this->metaData->description = 'Admin > Dashboard';
        
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/admin/dashboard.min.css', Css::RENDER_FILE);
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/admin/dashboard.js');
    }

    protected function renderAdminContent(): void {
        echo $this->templateHelper->getFromTemplateFile('admin/dashboard.html', [
            
        ]);
    }

    protected function breadcumps(): array {
        return ['dashboard'];
    }
}
