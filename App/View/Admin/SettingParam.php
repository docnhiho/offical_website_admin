<?php

namespace App\View\Admin;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;

class SettingParam extends \App\Base\ViewAdmin {
    
    protected function init() {
        $this->metaData->title = 'Admin';
        $this->metaData->description = 'Admin > SettingParam';
        
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/admin/settingParam.min.css', Css::RENDER_FILE);
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/admin/settingParam.js');
    }

    protected function renderAdminContent(): void {
        echo $this->templateHelper->getFromTemplateFile('admin/settingParam.html', [
            
        ]);
    }

    protected function breadcumps(): array {
        return ['setting', 'setting_param'];
    }
}
