<?php

namespace App\Base;

use App\Helper\Logger;
use App\Config\Logger as LoggerConfig;
use App\Helper\SessionUtil;
use App\Model\UserModel as UserModel;
use App\Helper\LangUtil;


class Controller extends \Core\Controller {

    /**
     * Helper for write logging.
     * @var Logger $logger
     */
    public Logger $logger;

    /**
     * Information of logged-in user
     * @var array Contain information of logged-in user, such as:
     * - id  
     * - username  
     * - name  
     * - role  
     * - gender  
     * - avatar_verysmall  
     * - is_admin
     * ...
     * Note: it is NOT contain sensitive information such as: password...
     */
    protected array $userInfo = [];
    private \App\Base\View $viewBase;

    public function __construct() {
        parent::__construct();
        $this->logger = new Logger(LoggerConfig::logFile(), LoggerConfig::logLevels());
        $sessionUtil = new \App\Helper\SessionUtil();
        $userInfoFromSession = $sessionUtil->get('user-info');

        $sessionUtil = new SessionUtil();
        LangUtil::$lang = 'en';
        if ($sessionUtil->has('lang')){
            LangUtil::$lang = $sessionUtil->get('lang');
        }

        if ($userInfoFromSession != null) {
            $userModel = new UserModel();
            $userModel->fieldId->setValue($userInfoFromSession['id']);
            $userModel = $userModel->findOne();

            if ($userModel->isEmpty()) {
                $sessionUtil->remove('user-info');

            } else {
                $userInfo = [
                    'id' => $userInfoFromSession['id'],
                    'username' => $userModel->fieldUsername->getValue(),
                    'name' => $userModel->fieldName->getValue(),
                    'gender' => $userModel->fieldGender->getValue(),
                    'role' => $userModel->fieldRole->getValue(),
                ];
                $userInfo['avatar_verysmall'] = $userModel->getAvatarThumb('verysmall');

                $this->userInfo = $userInfo;
            }
        }
    }

    public function view(\Core\View $view) {
        $this->assignViewBase($view);
        $this->viewBase->logger = $this->logger;
        $this->viewBase->userInfo = $this->userInfo;

        $sessionUtil = new \App\Helper\SessionUtil();
        if ($sessionUtil->has('lang')){
            $this->viewBase->lang = $sessionUtil->get('lang');
        }

        parent::view($this->viewBase);
    }
    private function assignViewBase(\App\Base\View $view){
        $this->viewBase = $view;
    }
}
