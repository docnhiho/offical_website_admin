(function ($) {
    let irEngine = function (translateData) {
        let self = this;
        let langSelected = $('#pageSetting').data('lang');
        let bannerSlideText = $('.irEngine-banner-main-text-slide');
        let bannerSlideImg = $('.irEngine-banner-main-img-slide');
        this.bannerSlide = function (){
            bannerSlideText.each(function (index, element){
                $(element).toggleClass("active");
            });
            bannerSlideImg.each(function (index, element){
                $(element).toggleClass("active");
            });
        }
////////// Event ////////////
        $('.irEngine-banner-moveSlide').click(function (){
           self.bannerSlide();
        });
        setInterval(function (){
            self.bannerSlide();
            }, 5000);
    };

    $(document).ready(function () {
        getTrans(['technology'])
            .then(function (result) {
                new irEngine(result.data);
            })
            .catch(function (e) {
                console.log(e);
            })
    });
})($);
