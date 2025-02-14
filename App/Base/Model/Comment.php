<?php

namespace App\Base\Model;

use App\Helper\PagingUtil as PagingUtil;
use App\Model\UserModel as UserModel;

abstract class Comment extends \App\Base\Model {

    public Field\NumberField $fieldId;
    public Field\NumberField $fieldIdEntity;
    public Field\NumberField $fieldIdUser;
    public Field\StringField $fieldContent;
    public Field\StringField $fieldTime;
    public Field\StringField $fieldStatus;

    /* /////////////////////////    Enum values    ////////////////////////// */
    const VALUE_STATUS__PUBLISH = 'publish';
    const VALUE_STATUS__LOCK = 'lock';

    public function __construct() {
        parent::__construct();
        $this->fieldId = $this->sf::number('id', 'Comment ID')
            ->setIsPrimary(true)
            ->setAutoIncrement(true)
            ->createField();

        $this->fieldIdEntity = $this->sf::number('m_id_entity', 'Entity ID')
            ->setNullAble(false)
            ->createField();

        $this->fieldIdUser = $this->sf::number('m_id_user', 'User ID')
            ->setNullAble(false)
            ->createField();

        $this->fieldContent = $this->sf::string('m_content', 'Content')
            ->setNullAble(false)
            ->setMaxLength(2000)
            ->createField();

        $this->fieldTime = $this->sf::string('m_time', 'Time')
            ->setMaxLength(30)
            ->createField();

        $this->fieldStatus = $this->sf::string('m_status', 'Status')
            ->setEnum([
                self::VALUE_STATUS__PUBLISH => 'Publish',
                self::VALUE_STATUS__LOCK => 'Locked',
            ])
            ->setNullAble(false)
            ->createField();
    }

    protected function beforeAdd(array &$errors = []): bool {
        $this->fieldTime->setValue(time());
        return true;
    }



    // For internal use ONLY ///////////////////////////////////////////////////
    private function setRelateUser(array &$row) {
        $idUser = $row[self::FIELD_ID_USER];
        $user = [];
        if ($idUser !== "") {
            $userModel = new UserModel();
            $user = $userModel->getRow($idUser);
            if (!empty($user)){
                unset($user[UserModel::FIELD_PASSWORD]);
            }
        }
        $row['r_user'] = $user;
    }

}
