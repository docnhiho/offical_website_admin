<?php

namespace App\Controller;

use App\Model\UserModel as UserModel;
use App\Model\ContactFormModel as ContactFormModel;
use App\Model\Post\PostContentModel as PostContentModel;
use App\Model\Post\PostCommentModel as PostCommentModel;
use App\Helper\ApiResultUtil as ApiResult;
use App\Helper\ArrayUtil as ArrayUtil;

class AdminDashboardAPIController extends \App\Base\Controller\AdminAPIController {

    public function __construct() {
        parent::__construct();
        return $this;
    }

    public function index() {
        //
    }

    public function statistic() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);

        $this->api->msg = 'Load dashboard successfully';

        // Total access
        // TODO calc the total access
        $this->api->data['total_access'] = 0;

        // Total user
        $userModel = new UserModel();
        $totalUser = $userModel->db
                ->reset()
                ->select('count(' . $userModel->fieldId->schema()->name . ') as m_total')
                ->get();
        if (!empty($totalUser)) {
            $this->api->data['total_user'] = $totalUser[0]['m_total'];
        } else {
            $this->api->data['total_user'] = 0;
        }

        // Total contact
        $contactFormModel = new ContactFormModel();
        $totalContact     = $contactFormModel->db
                ->reset()
                ->select('count(' . $contactFormModel->fieldId->schema()->name . ') as m_total')
                ->get();
        if (!empty($totalContact)) {
            $this->api->data['total_contact'] = $totalContact[0]['m_total'];
        } else {
            $this->api->data['total_contact'] = 0;
        }

        echo $this->api->output();
    }

    public function newUser() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);

        $this->api->msg = 'Load top new members successfully';
        $userModel      = new UserModel();
        $list           = $userModel->db
                ->reset()
                ->order([
                    $userModel->fieldId->schema()->name => \App\Base\DbIF::ORDER_DESC
                ])
                ->limit(5)
                ->offset(0)
                ->get();
        foreach ($list as $key => $value) {
            $list[$key]['r_avatar'] = [
                'small' => $userModel->getAvatarThumb($value[$userModel->fieldId->schema()->name], 'verysmall')
            ];
        }

        $this->api->data = $list;
        echo $this->api->output();
    }

    public function onlineUser() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);

        $this->api->msg = 'Load recent online members successfully';
        $userModel      = new UserModel();
        $list           = $userModel->db
                ->reset()
                ->order([
                    $userModel->fieldTimeOnline->schema()->name => \App\Base\DbIF::ORDER_DESC
                ])
                ->limit(5)
                ->offset(0)
                ->get();
        foreach ($list as $key => $value) {
            $list[$key]['r_avatar'] = [
                'small' => $userModel->getAvatarThumb($value[$userModel->fieldId->schema()->name], 'verysmall')
            ];
        }

        $this->api->data = $list;
        echo $this->api->output();
    }

}
