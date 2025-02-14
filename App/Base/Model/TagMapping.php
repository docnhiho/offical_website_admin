<?php

namespace App\Base\Model;

use App\Base\Model\TagInfo as TagInfo;

abstract class TagMapping extends \App\Base\Model {

    /* ///////////////////    Table fields    /////////////////////////////// */

    public Field\NumberField $fieldId;
    public Field\NumberField $fieldIdTag;
    public Field\NumberField $fieldIdEntity;

    private $relateTagInfo;

    public function __construct() {
        parent::__construct();

        /** id of tag */
        $this->fieldId = $this->sf::number('id', 'ID')
            ->setIsPrimary(true)
            ->setNullAble(false)
            ->createField();

        /** tag info id */
        $this->fieldIdTag = $this->sf::number('m_id_tag', 'Tag info ID')
            ->setNullAble(false)
            ->createField();

        /** id of entity that was tagged */
        $this->fieldIdEntity = $this->sf::number('m_id_entity', 'Entity ID')
            ->setNullAble(false)
            ->createField();

        return $this;
    }

    protected function afterAdd(): bool {
        // Increase total used of tag info
        $tagInfoModel = $this->getTagInfoModel();
        $tagInfoModel->fieldId->setValue($this->fieldIdTag->getValue());
        $tagInfo = $tagInfoModel->findOne();
        if (!$tagInfo->isEmpty()){
            $tagInfo->fieldTotalUsed->setValue($tagInfo->fieldTotalUsed->getValue() + 1);
            $errors = [];
            $tagInfo->update($errors, [
                $tagInfo->fieldTotalUsed
            ]);
        }

        return true;
    }

    protected function beforeDelete(array &$errors = []): bool {
        // Decrease total used of tag info
        $tagMapping = $this->findOne();
        if (!$tagMapping->isEmpty()){
            $tagInfoModel = $this->getTagInfoModel();
            $tagInfoModel->fieldId->setValue($tagMapping->fieldIdTag->getValue());
            $tagInfo = $tagInfoModel->findOne();
            if (!$tagInfo->isEmpty()){
                $tagInfo->fieldTotalUsed->setValue($tagInfo->fieldTotalUsed->getValue() - 1);
                $errors = [];
                $tagInfo->update($errors, [
                    $tagInfo->fieldTotalUsed
                ]);
            }

        }

        return true;
    }
    
    public function getByEntity(&$errors = []): array {
        $list = $this->find($errors, [
            $this->fieldIdEntity
        ]);
        
        // Set more information
        foreach ($list as $key => &$value) {
            $value = self::cast($value);
            $value->relateTagInfo = $value->getRelateTagInfo();
        }
        
        return $list;
    }

    public function getRelateTagInfo(): TagInfo{
        if (!isset($this->relateTagInfo) || $this->relateTagInfo->isEmpty()){
            $this->relateTagInfo = $this->getTagInfoModel();
            if ($this->fieldIdTag->isSettedValue()){
                $this->relateTagInfo->fieldId->setValue($this->fieldIdTag->getValue());
                $this->relateTagInfo = $this->relateTagInfo->findOne();
            }
        }
        return $this->relateTagInfo;
    }
    
    abstract protected function getTagInfoModel(): \App\Base\Model\TagInfo;

}
