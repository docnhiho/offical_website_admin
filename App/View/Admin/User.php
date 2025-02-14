<?php

namespace App\View\Admin;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;

class User extends \App\Base\ViewAdmin {
    public array $userRoles = [];

    protected function init() {
        $this->metaData->title = 'Admin';
        $this->metaData->description = 'Admin > User';
        
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/admin/user.min.css', Css::RENDER_FILE);
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/admin/user.js');
    }

    protected function renderAdminContent(): void {
        echo $this->templateHelper->getFromTemplateFile('admin/user.html', [
            'roles' => base64_encode(json_encode($this->userRoles, JSON_UNESCAPED_UNICODE))
        ]);
    }

    protected function breadcumps(): array {
        return ['user'];
    }

}
