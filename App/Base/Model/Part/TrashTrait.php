<?php

namespace App\Base\Model\Part;
use App\Base\Model\Schema\SchemaFactory;
trait TrashTrait{
    public \App\Base\Model\Field\NumberField $fieldTrash;

    protected function initTrashTrait(){
        $this->fieldTrash = SchemaFactory::number('m_trash', "Deleted")
            ->setEnum([
                TrashIF::VALUE_TRASH__YES => 'Deleted',
                TrashIF::VALUE_TRASH__NO => 'Active',
            ])
            ->setDefault(TrashIF::VALUE_TRASH__NO)
            ->createField();

    }

    public function trash(): bool {
        $this->fieldTrash->setValue(TrashIF::VALUE_TRASH__YES);
        $errors = [];
        return $this->update($errors, [
            $this->fieldTrash
        ]);
    }
    
    public function untrash(): bool {
        $this->fieldTrash->setValue(TrashIF::VALUE_TRASH__NO);
        $errors = [];
        return $this->update($errors, [
            $this->fieldTrash
        ]);
    }
}
