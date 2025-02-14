<?php

namespace App\Model;

class ContactFormModel extends \App\Base\Model {

    public \App\Base\Model\Field\NumberField $fieldId;
    public \App\Base\Model\Field\StringField $fieldEmail;
    public \App\Base\Model\Field\StringField $fieldContent;
    public \App\Base\Model\Field\NumberField $fieldTime;
    public \App\Base\Model\Field\NumberField $fieldIdUser;
    public \App\Base\Model\Field\StringField $fieldFromLink;

    public function __construct() {
        parent::__construct();
        $this->fieldId = $this->sf::number('id', 'Contact form ID')
            ->setIsPrimary(true)
            ->setAutoIncrement(true)
            ->createField();

        $this->fieldEmail = $this->sf::string('m_email', 'Email')
            ->setMaxLength(100)
            ->createField();

        $this->fieldContent = $this->sf::string('m_content', 'Content')
            ->setNullAble(false)
            ->createField();

        $this->fieldTime = $this->sf::number('m_time', 'Contact time')
            ->createField();

        $this->fieldIdUser = $this->sf::number('m_id_user', 'User ID')
            ->createField();

        $this->fieldFromLink = $this->sf::string('m_fromlink', 'Contact from')
            ->setMaxLength(300)
            ->createField();

        return $this;
    }

    protected function  beforeAdd(array &$errors = []): bool {
        $this->fieldTime->setValue(time());
        return true;
    }
    
    public function list(): array {
        $list = $this->db
                ->reset()
                ->get();
        
        foreach ($list as $key => $item){
            $userModel = new UserModel();
            $userModel->fieldId->setValue($item[$this->fieldIdUser->name()]);
            $user = $userModel->findOne();
            $list[$key]['r_user'] = $user->toArray();
        }

        return $list;
    }


    public static function getTableName(): string {
        return 'contact_form';
    }

}
