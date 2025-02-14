(function ($) {
    let recruitment = function () {
        let self = this;
        this.middleCal = function (){
            let widthScreen = $(window).width();
            if (widthScreen >= 576){
                $('.recruitment-shape').each(function (){
                    let widthShapeLeft = $(this).find('.recruitment-shape-left').css('height').replace('px','');
                    let widthShapeRight = $(this).find('.recruitment-shape-right').css('height').replace('px','');
                    let widthShape = widthShapeRight > widthShapeLeft ? widthShapeRight : widthShapeLeft;
                    let halfWidthShape = (widthShape)/2;

                    $(this).find('.recruitment-shape-left-text').css('padding-right',halfWidthShape + 15 + 'px');
                    $(this).find('.recruitment-shape-right-text').css('padding-left',halfWidthShape + 15 + 'px');


                    widthShapeLeft = $(this).find('.recruitment-shape-left').css('height').replace('px','');
                    widthShapeRight = $(this).find('.recruitment-shape-right').css('height').replace('px','');
                    widthShape = widthShapeRight > widthShapeLeft ? widthShapeRight : widthShapeLeft;
                    halfWidthShape = (widthShape)/2;
                    $(this).find('.recruitment-shape-middle').css({
                        'width': widthShape + 'px',
                        'height': widthShape + 'px',
                        'margin-left': '-' + halfWidthShape + 'px'
                    })
                    $(this).find('.recruitment-shape-left-text').css('padding-right',halfWidthShape + 5 + 'px');
                    $(this).find('.recruitment-shape-right-text').css('padding-left',halfWidthShape + 5 + 'px');
                });

            }
        };
        this.middleCal();
        $(window).resize(function (){
            self.middleCal();
        });

////////// Event ////////////


    };

    $(document).ready(function () {
        new recruitment();
    });
})($);
