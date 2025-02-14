(function ($) {
    let pdfSynthetic = function (translateData) {
        let self = this;
        let langSelected = $('#pageSetting').data('lang');

    };

    $(document).ready(function () {
        getTrans(['pdfSynthetic'])
            .then(function (result) {
                new pdfSynthetic(result.data);
            })
            .catch(function (e) {
                console.log(e);
            })
    });
})($);
