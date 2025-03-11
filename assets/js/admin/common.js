(function ($) {
    var common = function () {
        var self = this;
        $('.admin-page .admin-content-title .admin-open-btn').click(function () {
            $(this).toggleClass('rotate-180deg-static');
            $('.admin-page .admin-navi-left').toggleClass("hide");
        });
        
        $('#admin-header-infoUserIcon').mouseup(function (e) {
            e.stopPropagation();
        });

        $('#admin-header-infoUserIcon').click(function () {
            $('.admin-header-popupInfoUser').toggleClass('active');

        });
        
        $('.admin-header-menu-btnshow').mouseup(function (e) {
            e.stopPropagation();
        });

        $('.admin-header-menu-btnshow').click(function () {
            $('.admin-header-menu').toggleClass('active');
        });

        $(document).mouseup(function (e) {
            var popupUser = $(".admin-header-popupInfoUser");
            var popupMenu = $(".admin-header-menu");
            if (!popupUser.is(e.target) && popupUser.has(e.target).length === 0) {
                popupUser.removeClass('active');
            }
            if (!popupMenu.is(e.target) && popupMenu.has(e.target).length === 0) {
                popupMenu.removeClass('active');
            }
        });
    };

    $(document).ready(function () {
        new common();
    });
})($);

