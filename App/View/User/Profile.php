<?php

namespace App\View\User;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;
use App\Base\View\Js as Js;
use App\Helper\LangUtil;
use App\Model\UserModel as UserModel;

class Profile extends \App\Base\ViewPublic {
    public UserModel $profileUser;

    protected function renderMain() {
        $profileUser = $this->profileUser;

        $dateUtil = new \App\Helper\TimeUtil();
        $registerDate = $dateUtil->setTime($profileUser->fieldTimeCreate->getValue());

        $dateUtil = new \App\Helper\TimeUtil();
        $lastOnlineDate = $dateUtil->setTime($profileUser->fieldTimeOnline->getValue());

        echo $this->templateHelper->getFromTemplateFile('user/profile.html', [
            'id'            => $profileUser->fieldId->getValue(),
            'name'          => $profileUser->fieldName->getValue(),
            'gender_text'   => $profileUser->fieldGender->getValueEnum(),
            'register_date' => $registerDate->toString('[ngay]-[thang]-[nam]'),
            'last_time'     => $lastOnlineDate->toString('[ngay]-[thang]-[nam], [gio]h[phut]'),
            'avatar'        => $profileUser->getAvatarThumb('small')
        ]);
    }

    protected function init() {
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/user/profile.min.css');
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/user/profile.js', Js::POS_BODY_END);
    }

}
