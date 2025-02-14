<?php

namespace App\Base\Model\Part;
use App\Base\Model\Schema\SchemaFactory;
trait RatingTrait {
    public \App\Base\Model\Field\NumberField $fieldRatingAverage;
    protected function initRatingTrait(){
        $this->fieldRatingAverage = SchemaFactory::number('m_rating_average', "Rate")
            ->setMin(0)
            ->setMax(5)
            ->setDefault(0)
            ->createField();

    }

}
