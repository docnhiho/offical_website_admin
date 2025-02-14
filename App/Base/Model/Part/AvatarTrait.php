<?php

namespace App\Base\Model\Part;
use App\Base\Model\Schema\SchemaFactory;
use App\Base\Model\Field\BaseField;

trait AvatarTrait {
    public \App\Base\Model\Field\NumberField $fieldAvatarHide;
    public \App\Base\Model\Field\StringField $fieldFileType;
    protected function initAvatarTrait() {
        $this->fieldAvatarHide = SchemaFactory::number('m_avatar_hide', 'Hide avatar')
            ->setEnum([
                AvatarIF::VALUE_AVATAR_HIDE__NORMAL => "Show",
                AvatarIF::VALUE_AVATAR_HIDE__HIDE => "Hide",
            ])
            ->setDefault(AvatarIF::VALUE_AVATAR_HIDE__NORMAL)
            ->createField();

        $this->fieldFileType = SchemaFactory::string('m_file_type', 'File ext')
            ->setMaxLength(20)
            ->createField();
    }

    public function getAvatarThumb(string $thumbLabel = 'small'): string {
        if (!isset($this->getAvatarThumbConfig()[$thumbLabel])) {
            return $this->getAvatarOriginal();
        }
        $primaryField = $this->getPrimaryField();
        if ($primaryField != false){
            $primaryField = BaseField::cast($primaryField);
            $file = $this->getAvatarThumbConfig()[$thumbLabel]['path'] . "" . $primaryField->getValue() . ".jpg";
            if (file_exists($file)) {
                return $file;
            }
        }

        return $this->getAvatarOriginal();
    }

    public function getAvatarOriginal(): string {
        $primaryField = $this->getPrimaryField();
        if ($primaryField != false){
            $primaryField = BaseField::cast($primaryField);
            $id = $primaryField->getValue();
            $baseModel = \App\Base\Model::cast($this);
            $records = $baseModel
                ->db
                ->reset()
                ->where([
                    $primaryField->schema()->name => $id
                ])
                ->get();
            if ($records != false) {
                $record = $records[0];
                $avatar = $this->getAvatarFolder() . "" . $id . "." . $record[$this->fieldFileType->schema()->name];
                if (file_exists($avatar)) {
                    return $avatar;
                }
            }
        }

        return $this->getAvatarDefault();
    }
    
    public function getAvatarAll(): array{
        $avatars = [
            'original' => $this->getAvatarOriginal(),
        ];
        foreach ($this->getAvatarThumbConfig() as $key => $config) {
            $avatars[$key] = $this->getAvatarThumb($key);
        }
        return $avatars;
    }

    public function getAvatarOriginalVirtual(string $virtualSlug = ''): string {
        $primaryField = $this->getPrimaryField();
        if ($primaryField != false) {
            $primaryField = BaseField::cast($primaryField);
            $id = $primaryField->getValue();
            if ($virtualSlug === '') {
                return $this->getAvatarOriginal();
            }

            $baseModel = \App\Base\Model::cast($this);
            $records = $baseModel
                 ->db
                ->reset()
                ->where([
                    $primaryField->schema()->name => $id
                ])
                ->get();
            if ($records != false) {
                $record = $records[0];
                $ext = $record[$this->fieldFileType->getValue()];
                $avatar = $this->getAvatarFolder() . "" . $id . "." . $ext;
                if (file_exists($avatar)) {

                    $virtualUrl = \App\Helper\StringUtil::urlEncode($virtualSlug);
                    return $this->getAvatarFolderVirtual() . $virtualUrl . "-" . $id . "." . $ext;
                }
            }
        }


        return $this->getAvatarDefault();
    }

    public function setAvatarThumb(string $avatarOriginal = ''): bool {
        $primaryField = $this->getPrimaryField();
        if ($primaryField != false) {
            $primaryField = BaseField::cast($primaryField);
            $id = $primaryField->getValue();
            if (!file_exists($avatarOriginal)) {
                $avatarOriginal = $this->getAvatarOriginal();
            }
            $imageHelper = new \App\Helper\ImageUtil();
            foreach ($this->getAvatarThumbConfig() as $key => $avatarThumbConfig) {
                $thumb = $imageHelper->resize(
                    $avatarOriginal,
                    $avatarThumbConfig['path'] . "" . $id, [
                        'width' => $avatarThumbConfig['width'],
                        'height' => $avatarThumbConfig['height'],
                        'crop' => 'cut',
                        'type' => 'jpg',
                        'quality' => $this->getAvatarThumbQuality()
                    ]
                );
            }
            return true;
        }
        return false;
    }

    public function setAvatarOriginal(string $avatar = ''): bool {
        $primaryField = $this->getPrimaryField();
        if ($primaryField != false) {
            $primaryField = BaseField::cast($primaryField);
            $id = $primaryField->getValue();
            $avatar = explode(";base64,", $avatar);
            if (count($avatar) > 1) {
                $avatarMetaData = $avatar[0];
                $avatar = $avatar[1];
                $avatar = base64_decode($avatar);
                $fileType = false;
                foreach (\App\Config\Common::getImageFileTypes() as $key => $value) {
                    if ("data:" . $value == $avatarMetaData) {
                        $fileType = $key;
                    }
                }
                if ($fileType == false) {
                    $fileType = 'gif';
                }
                $filepath = $this->getAvatarFolder() . "" . $id . "." . $fileType;
                $this->deleteAvatar();
                file_put_contents($filepath, $avatar);

                $baseModel = \App\Base\Model::cast($this);
                $baseModel
                    ->db
                    ->reset()
                    ->where([
                        $primaryField->schema()->name => $id
                    ])
                    ->update([
                        $this->fieldFileType->schema()->name => $fileType
                    ]);

                if (file_exists($filepath)) {
                    $this->setAvatarThumb($filepath);
                    return true;
                } else {
                    return false;
                }
            }
        }

        return false;
    }

    public function deleteAvatar(): bool {
        $primaryField = $this->getPrimaryField();
        if ($primaryField != false) {
            $primaryField = BaseField::cast($primaryField);
            $id = $primaryField->getValue();
            $fileType = '';
            $baseModel = \App\Base\Model::cast($this);
            $records = $baseModel
                ->db
                ->reset()
                ->where([
                    $primaryField->schema()->name => $id
                ])
                ->get();
            if ($records != false) {
                $record = $records[0];
                $fileType = $record[$this->fieldFileType->schema()->name];
            }
            $avatarOriginal = $this->getAvatarFolder() . "" . $id . "." . $fileType;
            if (file_exists($avatarOriginal)) {
                unlink($avatarOriginal);
            }
            foreach ($this->getAvatarThumbConfig() as $key => $avatarThumbConfig) {
                $thumb = $avatarThumbConfig['path'] . "" . $id . ".jpg";
                if (file_exists($thumb)) {
                    unlink($thumb);
                }
            }
        }

        return true;
    }

    /**
     * Thumbnail avatar
     * Array(
     *      'small'=>Array('path'=>"upload/post_thumb1/", 'width'=>200, 'height'=>200),
     *      'verysmall'=>Array('path'=>"upload/post_thumb2/", 'width'=>100, 'height'=>100)
     * )
     */
    protected abstract function getAvatarThumbConfig(): array;

    /**
     * Get default avatar
     * This will used in case of not set image
     */
    protected abstract function getAvatarDefault(): string;

    /**
     * Get folder that contain image of record
     */
    protected abstract function getAvatarFolder(): string;

    /**
     * Get folder that mapping to folder contain image of record
     */
    protected abstract function getAvatarFolderVirtual(): string;

    /**
     * Get folder that mapping to folder contain image of record
     */
    protected abstract function getAvatarThumbQuality(): int;
}
