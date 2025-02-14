<?php

namespace App\View\Admin;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;

class ServiceCategory extends \App\Base\ViewAdmin {
    
    protected function init() {
        $this->metaData->title = 'Admin';
        $this->metaData->description = 'Admin > ServiceCategory';
        
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/admin/serviceCategory.min.css', Css::RENDER_FILE);
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/admin/serviceCategory.js');
    }

    protected function renderAdminContent(): void {
        echo $this->templateHelper->getFromTemplateFile('admin/serviceCategory.html', [
            
        ]);
    }

    protected function breadcumps(): array {
        return ['serviceCategory'];
    }
}
