<?php

namespace App\Controller;

use App\Model\UserModel as UserModel;
use App\Model\ResetPassModel as ResetPassModel;
use App\Helper\InputUtil as Input;
use App\Helper\ApiResultUtil as ApiResult;
use App\Helper\LangUtil;


class UserController extends \App\Base\Controller {

    public function index() {
        if ($this->userInfo == null) {
            $this->redirect("user/login");
        }
        $userId = $this->userInfo['id'];

        $view = new \App\View\User\Index();
        $view->currentUser = new UserModel();
        $view->currentUser->fieldId->setValue($userId);
        $view->currentUser = $view->currentUser->findOne();

        $this->view($view);
    }

    public function register() {
        $view = new \App\View\User\Register();
        $captchaUtil = new \App\Helper\CaptchaUtil();
        $sessionUtil = new \App\Helper\SessionUtil();
        $sessionUtil->set('register-captcha', $captchaUtil->code);
        $view->captchaImage = $captchaUtil->image;

        $this->view($view);
    }

    public function login($redirect = '') {
        $view = new \App\View\User\LogIn();
        $view->redirectUrl = $redirect;
        $this->view($view);
    }

    public function logout() {
        $sessionUtil = new \App\Helper\SessionUtil();
        $sessionUtil->remove('user-info');
        $this->redirect(\App\Config\Routes::getDefaulController());
    }

    public function profile($id = '') {
        $id = (int)$id;
        $userModel = new UserModel();
        $userModel->fieldId->setValue($id);
        $userModel = $userModel->findOne();
        if ($userModel->isEmpty()) {
            $view = new \App\View\User\ProfileNotFound();
            $this->view($view);

        } else {
            $view = new \App\View\User\Profile();
            $view->profileUser = $userModel;
            $this->view($view);
        }
    }

    public function apiRegister() {
        $apiResult = new ApiResult(ApiResult::STATUS_OK, LangUtil::trans('notification.registeredSuccessful'));
        $rawJson = Input::rawJson();
        $captchaCode = $rawJson['captcha'];
        $sessionUtil = new \App\Helper\SessionUtil();
        if ($captchaCode == '' || $captchaCode !== $sessionUtil->get('register-captcha')) {
            $apiResult->status = ApiResult::STATUS_NG;
            $apiResult->msg = LangUtil::trans('notification.registerFailed');
            $apiResult->data = [
                'errors' => [
                    'captcha' => [
                        LangUtil::trans('notification.securityIncorrect')
                    ]
                ]
            ];
        } else {
            $userModel = new UserModel();
            $userModel->fieldUsername->setValue($rawJson['username']);
            $userModel->fieldPassword->setValue($rawJson['password']);
            $userModel->fieldName->setValue($rawJson['name']);
            $userModel->fieldGender->setValue($rawJson['gender']);
            $userModel->fieldBirthday->setValue($rawJson['birthday']);
            $userModel->fieldPhone->setValue($rawJson['phone']);
            $userModel->fieldEmail->setValue($rawJson['email']);
            $userModel->fieldAddress->setValue($rawJson['address']);
            $userModel->fieldTimeCreate->setValue(time());
            $errors = [];
            $ret = $userModel->add($errors);

            if ($ret !== true) {
                $apiResult->status = ApiResult::STATUS_NG;
                $apiResult->msg = "Registration failed";
                $apiResult->data = [
                    'errors' => $errors
                ];
            }
        }

        echo $apiResult->output();
    }

    public function apiLogin() {
        $apiResult = new ApiResult(ApiResult::STATUS_OK, LangUtil::trans('notification.loggedInSuccessful'));
        $user = new UserModel();
        $user->fieldUsername->setValue(Input::post('username'));
        $user->fieldPassword->setValue(Input::post('password'));
        $errors = [];
        $ret = $user->login($errors);

        if ($ret !== true) {
            $apiResult->status = ApiResult::STATUS_NG;
            $apiResult->msg = LangUtil::trans('notification.logInFailed');
            $apiResult->data = [
                'errors' => $errors
            ];
        } else {
            // Set the logged in session
            $sessionUtil = new \App\Helper\SessionUtil();
            $sessionUtil->set('user-info', [
                'id'       => $user->fieldId->getValue(),
                'username' => $user->fieldUsername->getValue(),
                'name'     => $user->fieldName->getValue(),
                'role'     => $user->fieldRole->getValue(),
                'gender'   => $user->fieldGender->getValue(),
            ]);
        }
        echo $apiResult->output();
    }

    public function apiUpdate() {
        $apiResult = new ApiResult(ApiResult::STATUS_OK, LangUtil::trans('notification.updatedSuccessfully'));
        $rawJson = Input::rawJson();

        $userModel = new UserModel();
        $userModel->fieldId->setValue($rawJson['id']);
        $userModel->fieldName->setValue($rawJson['name']);
        $userModel->fieldGender->setValue((int)$rawJson['gender']);
        $userModel->fieldBirthday->setValue($rawJson['birthday']);
        $userModel->fieldPhone->setValue($rawJson['phone']);
        $userModel->fieldEmail->setValue($rawJson['email']);
        $userModel->fieldAddress->setValue($rawJson['address']);
        $errors = [];

        if (isset($rawJson['password']) && $rawJson['password'] != '') {
            if (!isset($rawJson['oldPassword'])){
                $errors['old_password'] = [LangUtil::trans('notification.userControllerEnterOldPw')];

            } else if(!$userModel->isPasswordCorrect($rawJson['oldPassword'])){
                $errors['old_password'] = [LangUtil::trans('notification.userControllerOldPwIncorrect')];

            } else {
                $userModel->fieldPassword->setValue($rawJson['password']);
            }
        }

        if (empty($errors)){
            $userModel->update($errors);
        }

        if (!empty($errors)) {
            $apiResult->setNG(LangUtil::trans('notification.updateFailed'));
            $apiResult->data = [
                'errors' => $errors
            ];
        }

        echo $apiResult->output();
    }

    public function apiUpdateAvatar() {
        $apiResult = new ApiResult(ApiResult::STATUS_OK, LangUtil::trans('notification.updatedSuccessfully'));
        $rawJson = Input::rawJson();

        if (empty($this->userInfo)) {
            $apiResult->setNG(LangUtil::trans('notification.userControllerLoginToUpdateAvatar'));
        } else {
            $userModel = new UserModel();
            $userModel->fieldId->setValue($this->userInfo['id']);
            $ret = $userModel->setAvatarOriginal($rawJson['avatar']);

            if ($ret !== true) {
                $apiResult->setNG(LangUtil::trans('notification.updateFailed'));
            }
        }

        echo $apiResult->output();
    }

    public function resetPass($userId = -1, $token = '') {
        // Check information
        $resetPassModel = new ResetPassModel();
        $resetPassModel->fieldIdUser->setValue($userId);
        $resetPassModel->fieldToken->setValue($token);
        $errors = [];
        $userModel = $resetPassModel->checkInfo($errors);
        if ($userModel->isEmpty()) {
            $view = new \App\View\User\ResetPassError();
            $view->errors = $errors;
            $this->view($view);
            return false;
        }

        $errors = [];
        $isSubmit = Input::post('submit');
        if ($isSubmit !== null) {
            $password = Input::post('password');
            $repassword = Input::post('repassword');
            if ($password != $repassword) {
                $errors = [LangUtil::trans('notification.userControllerRepeatPwIncorrect')];
            } else {
                $ret = $resetPassModel->updatePass($password, $errors);
                if ($ret) {
                    $view = new \App\View\User\ResetPassSuccess();
                    $view->user = $userModel;
                    $this->view($view);
                    return true;
                }
            }
        }

        $view = new \App\View\User\ResetPass();
        $view->user = $userModel;
        $view->errors = $errors;
        $this->view($view);
    }

}
