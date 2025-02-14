<?php

namespace App\Model;
use App\Helper\LangUtil;

class UserModel extends \App\Base\Model implements \App\Base\Model\Part\AvatarIF {

    use \App\Base\Model\Part\AvatarTrait;

    /* /////////////////////////    Enum values    ////////////////////////// */
    const VALUE_GENDER__MALE = 1;
    const VALUE_GENDER__FEMALE = 2;
    // ---------------------
    const VALUE_ROLE__USER = 1;
    const VALUE_ROLE__ASSISTANT = 2;
    const VALUE_ROLE__ADMIN = 3;
    // ---------------------
    const VALUE_LOCK__NO = 0;
    const VALUE_LOCK__YES = 1;

    /* /////////////////////////    Main logic     ////////////////////////// */
    public \App\Base\Model\Field\NumberField $fieldId;
    public \App\Base\Model\Field\StringField $fieldFbToken;
    public \App\Base\Model\Field\StringField $fieldUsername;
    public \App\Base\Model\Field\StringField $fieldPassword;
    public \App\Base\Model\Field\StringField $fieldName;
    public \App\Base\Model\Field\StringField $fieldNameSearch;
    public \App\Base\Model\Field\NumberField $fieldGender;
    public \App\Base\Model\Field\StringField $fieldBirthday;
    public \App\Base\Model\Field\StringField $fieldPhone;
    public \App\Base\Model\Field\StringField $fieldEmail;
    public \App\Base\Model\Field\StringField $fieldAddress;
    public \App\Base\Model\Field\NumberField $fieldTimeCreate;
    public \App\Base\Model\Field\NumberField $fieldTimeOnline;
    public \App\Base\Model\Field\NumberField $fieldRole;
    public \App\Base\Model\Field\NumberField $fieldLock;

    public function __construct() {
        parent::__construct();

        $this->fieldId = $this->sf::number('id', 'User ID')
            ->setIsPrimary(true)
            ->setAutoIncrement(true)
            ->setNullAble(false)
            ->createField();

        $this->fieldFbToken = $this->sf::string('m_fb_token', 'Facebook login token')
            ->setMaxLength(100)
            ->createField();

        $this->fieldUsername = $this->sf::string('m_username', 'User name')
            ->setMaxLength(50)
            ->createField();

        $this->fieldPassword = $this->sf::string('m_password', 'Password')
            ->setMaxLength(200)
            ->createField();

        $this->fieldName = $this->sf::string('m_name', 'Display name')
            ->setNullAble(false)
            ->setMaxLength(200)
            ->createField();

        $this->fieldNameSearch = $this->sf::string('m_name_search', 'Display name (search)')
            ->setMaxLength(100)
            ->createField();

        $this->fieldGender = $this->sf::number('m_gender', 'Gender')
            ->setNullAble(false)
            ->setEnum([
                self::VALUE_GENDER__MALE   => LangUtil::trans('notification.userModeGenderMale'),
                self::VALUE_GENDER__FEMALE => LangUtil::trans('notification.userModeGenderFemale')
            ])
            ->createField();

        $this->fieldBirthday = $this->sf::string('m_birthday', 'Date of birth')
            ->setMaxLength(30)
            ->createField();

        $this->fieldPhone = $this->sf::string('m_phone', 'Number phone')
            ->setMaxLength(20)
            ->createField();

        $this->fieldEmail = $this->sf::string('m_email', 'Email')
            ->setMaxLength(50)
            ->createField();

        $this->fieldAddress = $this->sf::string('m_address', 'Address')
            ->setMaxLength(100)
            ->createField();

        $this->fieldTimeCreate = $this->sf::number('m_time_create', 'Register time')
            ->createField();

        $this->fieldTimeOnline = $this->sf::number('m_time_online', 'Last online')
            ->createField();

        $this->fieldRole = $this->sf::number('m_role', 'Role')
            ->setNullAble(false)
            ->setEnum([
                self::VALUE_ROLE__USER      => LangUtil::trans('notification.userModeRoleMember'),
                self::VALUE_ROLE__ASSISTANT => LangUtil::trans('notification.userModeRoleCollaborator'),
                self::VALUE_ROLE__ADMIN     => LangUtil::trans('notification.userModeRoleAdmin')
            ])
            ->createField();

        $this->fieldLock = $this->sf::number('m_lock', 'Lock user')
            ->setEnum([
                self::VALUE_LOCK__NO  => LangUtil::trans('notification.userModeStatusAvailable'),
                self::VALUE_LOCK__YES => LangUtil::trans('notification.userModeStatusLocked')
            ])
            ->createField();
    }

    /**
     * {@inheritDoc}
     */
    public static function getTableName(): string {
        return 'user';
    }

    protected function beforeAdd(array &$errors = []): bool {

        // Check duplicate user
        if ($this->isDuplicateUserName()) {
            $errors[$this->fieldUsername->schema()->name][] = LangUtil::trans('notification.userModeUsernameExisted');
            return false;
        }

        if ($this->isDuplicateEmail()) {
            $errors[$this->fieldUsername->schema()->name][] = LangUtil::trans('notification.userModeEmailExisted');
            return false;
        }
        // encrypt password
        $this->fieldPassword->setValue(sha1($this->fieldPassword->getValue()));

        // For name search
        $this->setFieldNameSearch();

        return true;
    }

    protected function beforeUpdate(array &$errors = []): bool {
        // If change email > check new email is duplicate
        $oldUser = $this->findOne($errors, [$this->fieldId]);
        if (!$oldUser->isEmpty()) {
            if ($this->fieldEmail->isSettedValue() && $oldUser->fieldEmail->getValue() != $this->fieldEmail->getValue()) {
                if ($this->isDuplicateEmail()) {
                    $errors[$this->fieldUsername->schema()->name][] = LangUtil::trans('notification.userModeEmailExisted');
                    return false;
                }
            }
        }

        // For name search
        $this->setFieldNameSearch();

        // For password
        if ($this->fieldPassword->isSettedValue()) {
            $this->fieldPassword->setValue(sha1($this->fieldPassword->getValue()));
        }

        return true;
    }

    public function isPasswordCorrect(string $plainPassword): bool{
        $errors = [];
        $userModel = $this->findOne($errors, [$this->fieldId]);
        if ($userModel->isEmpty()){
            return false;
        }
        return sha1($plainPassword) == $userModel->fieldPassword->getValue();
    }

    public function resetPassword($password, &$errors = []): bool {
        $this->fieldPassword->setValue($password);
        return parent::update($errors);
    }

    public function list(): array {
        $list = $this->db
            ->reset()
            ->get();

        foreach ($list as $key => $value) {
            unset($list[$key][$this->fieldFbToken->schema()->name]);
            unset($list[$key][$this->fieldPassword->schema()->name]);
        }

        return $list;
    }

    public function login(array &$errors = []): bool {
        // encrypt password
        $this->fieldPassword->setValue(sha1($this->fieldPassword->getValue()));
        $userModel = $this->findOne($errors, [
            $this->fieldUsername,
            $this->fieldPassword
        ]);

        if ($userModel->isEmpty()) {
            if ($this->db->getErrorText() != '') {
                $errors['dbError'] = [$this->db->getErrorText()];
            } else {
                $errors['usernameOrPassword'] = [LangUtil::trans('notification.userModeAccountIncorrect')];
            }

            return false;
        } else {
            $this->bindFrom($userModel);
            $this->fieldPassword->unsetValue();
            // Update last logged in time
            $this->fieldTimeOnline->setValue(time());
            $temp = [];
            $this->update($temp, [
                $this->fieldTimeOnline
            ]);
        }
        return true;
    }

    protected function getAvatarDefault(): string {
        return 'assets/img/default/user.png';
    }

    public function getAvatarByGender(string $avatar) {
        if ($avatar == $this->getAvatarDefault()) {
            if ($this->fieldGender->getValue() == self::VALUE_GENDER__MALE) {
                return 'assets/img/default/user-male.jpg';
            }
            if ($this->fieldGender->getValue() == self::VALUE_GENDER__FEMALE) {
                return 'assets/img/default/user-female.jpg';
            }
        }
        return $avatar;
    }

    protected function getAvatarFolder(): string {
        return 'upload/img/user/original/';
    }

    protected function getAvatarFolderVirtual(): string {
        return '';
    }

    protected function getAvatarThumbConfig(): array {
        return [
            'verysmall' => array('path' => "upload/img/user/verysmall/", 'width' => 100, 'height' => 100),
            'small'     => array('path' => "upload/img/user/small/", 'width' => 200, 'height' => 200),
            'medium'    => array('path' => "upload/img/user/medium/", 'width' => 600, 'height' => 600),
            'large'     => array('path' => "upload/img/user/large/", 'width' => 900, 'height' => 900),
        ];
    }

    protected function getAvatarThumbQuality(): int {
        return 80;
    }

    ///////////////////////// For internal use only ////////////////////////////
    private function setFieldNameSearch(): void {
        if ($this->fieldName->isSettedValue()) {
            $nameSearch = $this->calcFulltextSearch($this->fieldName->getValue());
            $this->fieldNameSearch->setValue($nameSearch);
        }
    }

    private function isDuplicateUserName(): bool {
        $user = $this->db->reset()->where([
            $this->fieldUsername->schema()->name => $this->fieldUsername->getValue()
        ])->get();

        if (empty($user)) {
            return false;
        }
        return true;
    }

    private function isDuplicateEmail(): bool {
        if ($this->fieldEmail->getValue() === '') {
            return false;
        }
        $user = $this->db
            ->reset()
            ->where([
                $this->fieldEmail->schema()->name => $this->fieldEmail->getValue()
            ])
            ->get();

        if (empty($user)) {
            return false;
        }
        return true;
    }

}
