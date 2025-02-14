<?php

namespace App\View\Admin;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;

class ContactForm extends \App\Base\ViewAdmin {
    
    protected function init() {
        $this->metaData->title = 'Admin';
        $this->metaData->description = 'Admin > ContactForm';
        
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/admin/contactForm.min.css', Css::RENDER_FILE);
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/admin/contactForm.js');
    }

    protected function renderAdminContent(): void {
        echo $this->templateHelper->getFromTemplateFile('admin/contactForm.html', [
            
        ]);
    }

    protected function breadcumps(): array {
        return ['data', 'contactForm'];
    }
}
