<?php
namespace App\View\User;
use App\Base\View\MetaData as MetaData;
use App\Helper\LangUtil;
use App\Model\UserModel as UserModel;
use App\Helper\UrlUtil as UrlUtil;

class ResetPass extends \App\Base\ViewPublic{

    public UserModel $user;
    public array $errors = [];

    protected function init() {
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/user/resetPass.min.css');
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/user/resetPass.js');
    }

    protected function renderMain() {
        $errors = [];
        foreach ($this->errors as $errorItem){
            if (!is_array($errorItem)){
                $errors[] = $errorItem;
            } else {
                foreach ($errorItem as $subItem){
                    $errors[] = $subItem;
                }
            }
        }
        echo $this->templateHelper->getFromTemplateFile('user/reset_pass.html', [
            'user_name' => $this->user->fieldName->getValue(),
            'link' => UrlUtil::getFullUrl(),
            'errors' => implode('<br>', $errors)
        ]);
    }
}