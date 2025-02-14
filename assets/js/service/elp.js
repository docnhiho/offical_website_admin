(function ($) {
    let elp = function (translateData) {
        let self = this;
        let langSelected = $('#pageSetting').data('lang');
////////// Event ////////////
    };

    $(document).ready(function () {
        getTrans(['service'])
            .then(function (result) {
                new elp(result.data);
            })
            .catch(function (e) {
                console.log(e);
            })
    });
})($);
