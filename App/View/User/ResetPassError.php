<?php
namespace App\View\User;
use App\Base\View\MetaData as MetaData;
use App\Helper\LangUtil;

class ResetPassError extends \App\Base\ViewPublic{

    public $errors = [];

    protected function init() {
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/user/resetPass.min.css');
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/user/resetPass.js');
    }

    protected function renderMain() {
        echo $this->templateHelper->getFromTemplateFile('user/reset_pass_error.html', [
            'errors' => implode('<br>', $this->errors),
        ]);
    }
}