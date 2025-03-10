<?php

namespace App\View\Admin;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;

class SuggSection extends \App\Base\ViewAdmin {
    
    protected function init() {
        $this->metaData->title = 'Admin';
        $this->metaData->description = 'Admin > SuggSection';
        
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/admin/suggSection.min.css', Css::RENDER_FILE);
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/admin/suggSection.js');
    }

    protected function renderAdminContent(): void {
        echo $this->templateHelper->getFromTemplateFile('admin/suggSection.html', [
            
        ]);
    }

    protected function breadcumps(): array {
        return ['suggSection'];
    }
}
