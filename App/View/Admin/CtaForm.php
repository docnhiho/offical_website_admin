<?php

namespace App\View\Admin;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;

class CtaForm extends \App\Base\ViewAdmin {
    
    protected function init() {
        $this->metaData->title = 'Admin';
        $this->metaData->description = 'Admin > CtaForm';
        
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/admin/ctaForm.min.css', Css::RENDER_FILE);
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/admin/ctaForm.js');
    }

    protected function renderAdminContent(): void {
        echo $this->templateHelper->getFromTemplateFile('admin/ctaForm.html', [
            
        ]);
    }

    protected function breadcumps(): array {
        return ['ctaForm'];
    }
}
