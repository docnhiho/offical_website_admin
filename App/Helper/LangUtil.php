<?php
namespace App\Helper;

use App\Helper\Lang\AboutUsIF;
use App\Helper\Lang\CommonIF;
use App\Helper\Lang\HomeIF;
use App\Helper\Lang\PrivacyPolicyIF;
use App\Helper\Lang\ServiceIF;
use App\Helper\Lang\RecruitmentIF;
use App\Helper\Lang\ContactIF;
use App\Helper\Lang\TermOfUseIF;
use App\Helper\Lang\UserIF;
use App\Helper\Lang\NotificationIF;

class LangUtil extends \Core\Helper\LangUtil {

    protected static function getLangFolder(): string {
        return __DIR__ . '/' . 'Lang';
    }
}