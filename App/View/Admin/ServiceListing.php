<?php

namespace App\View\Admin;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;

class ServiceListing extends \App\Base\ViewAdmin {
    
    protected function init() {
        $this->metaData->title = 'Admin';
        $this->metaData->description = 'Admin > ServiceListing';
        
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/admin/serviceListing.min.css', Css::RENDER_FILE);
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/admin/serviceListing.js');
    }

    protected function renderAdminContent(): void {
        echo $this->templateHelper->getFromTemplateFile('admin/serviceListing.html', [
            
        ]);
    }

    protected function breadcumps(): array {
        return ['serviceListing'];
    }
}
