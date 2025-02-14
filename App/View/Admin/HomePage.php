<?php

namespace App\View\Admin;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;

class HomePage extends \App\Base\ViewAdmin {
    
    protected function init() {
        $this->metaData->title = 'Admin';
        $this->metaData->description = 'Admin > Homepage';
        
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/admin/homepage.min.css', Css::RENDER_FILE);
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/admin/homepage.js');
    }

    protected function renderAdminContent(): void {
        echo $this->templateHelper->getFromTemplateFile('admin/homePage.html', [
            
        ]);
    }

    protected function breadcumps(): array {
        return ['homepage'];
    }
}
