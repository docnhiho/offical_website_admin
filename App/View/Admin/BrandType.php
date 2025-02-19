<?php

namespace App\View\Admin;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;

class BrandType extends \App\Base\ViewAdmin {
    
    protected function init() {
        $this->metaData->title = 'Admin';
        $this->metaData->description = 'Admin > BrandType';
        
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/admin/brandType.min.css', Css::RENDER_FILE);
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/admin/brandType.js');
    }

    protected function renderAdminContent(): void {
        echo $this->templateHelper->getFromTemplateFile('admin/brandType.html', [
            
        ]);
    }

    protected function breadcumps(): array {
        return ['brandType'];
    }
}
