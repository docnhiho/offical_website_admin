<?php

namespace App\Controller;

use App\Helper\UrlUtil;
use App\Model\UserModel as UserModel;
use App\Model\ParamModel as ParamModel;
use App\Model\ResetPassModel as ResetPassModel;
use App\Helper\TemplateUtil as TemplateUtil;
use App\Config\Routes as Routes;
use App\Config\Mail as MailConfig;
use App\Helper\LangUtil;

class UserAPIController extends \App\Base\Controller\APIController {

    public function __construct() {
        parent::__construct();
        return $this;
    }

    public function index() {
        //
    }

    // For reset pass

    public function addResetPass() {
        $this->api->msg = LangUtil::trans('notification.userAPIInfoSentSuccessfully');
        $resetPassModel = new ResetPassModel();
        $userModel = new UserModel();
        $token = '';
        $errors = [];
        $userInfo = [];
        $ret = $resetPassModel->createInfo($userModel, $this->rawJson['email'], $errors, $token);

        if ($ret !== true) {
            $this->api->setNG(LangUtil::trans('notification.userAPIUnableToSendInfo'));
            $this->api->data = [
                'errors' => $errors
            ];
        } else {
            // Send email

            $templateUtil = new TemplateUtil();
            $paramModel = new ParamModel();

            $domainName = $paramModel->getValueByName('website.domain');
            $link = UrlUtil::getBaseUrl() . 'user/resetPass/' . $userModel->fieldId->getValue() . '/' . $token;

            try {
                $mail = MailConfig::getInfoAccount();

                //Recipients
                $mail->addAddress($this->rawJson['email'], $userModel->fieldName->getValue());

                //Content
                $mail->isHTML(true);
                $mail->Subject = 'Reset Password';
                $mail->Body = $templateUtil->getFromTemplateFile('user/email-reset-pass.html', [
                    'domain_name' => $domainName,
                    'user_name'   => $userModel->fieldName->getValue(),
                    'link'        => $link
                ]);
                $mail->AltBody = $templateUtil->getFromTemplateFile('user/email-reset-pass-plain.txt', [
                    'domain_name' => $domainName,
                    'user_name'   => $userModel->fieldName->getValue(),
                    'link'        => $link
                ]);

                $mail->send();
            } catch (\Exception $ex) {
                var_dump($ex);
                $this->api->setNG(LangUtil::trans('notification.userAPIUnableToSendAuthenticationInfo'));
            }
        }

        echo $this->api->output();
    }
}
