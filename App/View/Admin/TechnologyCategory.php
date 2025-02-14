<?php

namespace App\View\Admin;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;

class TechnologyCategory extends \App\Base\ViewAdmin {
    
    protected function init() {
        $this->metaData->title = 'Admin';
        $this->metaData->description = 'Admin > TechnologyCategory';
        
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/admin/technologyCategory.min.css', Css::RENDER_FILE);
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/admin/technologyCategory.js');
    }

    protected function renderAdminContent(): void {
        echo $this->templateHelper->getFromTemplateFile('admin/technologyCategory.html', [
            
        ]);
    }

    protected function breadcumps(): array {
        return ['technologyCategory'];
    }
}
