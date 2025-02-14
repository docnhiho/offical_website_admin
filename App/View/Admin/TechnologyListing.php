<?php

namespace App\View\Admin;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;

class TechnologyListing extends \App\Base\ViewAdmin {
    
    protected function init() {
        $this->metaData->title = 'Admin';
        $this->metaData->description = 'Admin > TechnologyListing';
        
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/admin/technologyListing.min.css', Css::RENDER_FILE);
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/admin/technologyListing.js');
    }

    protected function renderAdminContent(): void {
        echo $this->templateHelper->getFromTemplateFile('admin/technologyListing.html', [
            
        ]);
    }

    protected function breadcumps(): array {
        return ['technologyListing'];
    }
}
