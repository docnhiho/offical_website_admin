(function ($) {
    let login = function (translateData) {
        let self = this;
        this.ajaxUtil = new ajaxCaller();
        let langSelected = $('#pageSetting').data('lang');
        let tDataSelected = translateData[langSelected];

        this.login = function () {
            var username = $('#login-page-username').val();
            var password = $('#login-page-password').val();
            $.ajax({
                url: 'user/apiLogin',
                method: 'POST',
                data: {
                    username: username,
                    password: password
                },
                error: function () {
                    addDialog(tDataSelected['notification']['anErrorOccurred'], tDataSelected['notification']['tryAgainLater']);
                },
                success: function (result) {
                    result = JSON.parse(result);

                    if (result.status === "NG") {
                        var errorArray = [];
                        if (typeof (result.data.errors.dbError) !== "undefined") {
                            for (var i = 0; i < result.data.errors.dbError.length; i++) {
                                errorArray.push(result.data.errors.dbError[i]);
                            }
                        }
                        if (typeof (result.data.errors.usernameOrPassword) !== "undefined") {

                            for (var i = 0; i < result.data.errors.usernameOrPassword.length; i++) {
                                errorArray.push(result.data.errors.usernameOrPassword[i]);
                            }
                        }
                        addDialog(tDataSelected['notification']['anErrorOccurred'], errorArray.join("<br>"));
                    } else {
                        // var redirectUrl = $("#login-page-redirect").attr('data-rdr');
                        // if (redirectUrl != ''){
                        //     window.location.href = redirectUrl;
                        //     return;
                        // }
                        window.location.href = "admin/dashboard";
                    }
                }
            });
        };

        this.forgetPasswordSend = function(){
            var email = $('.login-forgetPassword-data').val();
            if (email == ''){
                addDialog(tDataSelected['notification']['anErrorOccurred'], tDataSelected['notification']['tryAgainLater']);
                return false;
            }
            this.ajaxUtil
                .reset()
                .setUrl('UserAPI/addResetPass')
                .setMethod('POST')
                .setData({
                    email: email
                })
                .setBeforeSend(function(){
                    $('#login-forgetPassword-form').text(tDataSelected['notification']['forgetPwInProcess']);
                })
                .setSuccess(function(result){
                    result = JSON.parse(result);
                    if (result.status == 'NG'){
                        $('#login-forgetPassword-form').html(result.data.errors.join('<br>'));
                    } else {
                        $('#login-forgetPassword-form').text(tDataSelected['notification']['resetPwRequireSent']);
                    }
                })
                .ajaxCall();
        }

        // catch event
        $('.login-forgetPassword').click(function () {
            addDialog(tDataSelected['user']['logInForgetPwBtn'], ""
                    + "<div id='login-forgetPassword-form'>"
                    + "    <p class='margin-bottom-3'>"+ tDataSelected['notification']['forgetPwFormEnterEmail'] +"</p>"
                    + "    <input type='email' class='login-forgetPassword-data'>"
                    + "    <button type='button' class='btn float-right margin-vertical-3' id='login-forgetPassword-btn-send'>"+ tDataSelected['user']['registerNextBtn'] +"</button>"
                    + "</div>");
            $("#login-forgetPassword-btn-send").click(function(){
                self.forgetPasswordSend();
            });
        });


        // event login
        $('.login-page .login-mainContent .login-btn').click(function () {
            self.login();
        });
        $('.login-page .login-mainContent .showPw').click(function () {
            var passwordField = $('#login-page-password');
            var type = passwordField.attr('type') === 'password' ? 'text' : 'password';
            passwordField.attr('type', type);
        });
    };
    $(document).ready(function () {
        getTrans(['notification', 'user'])
            .then(function(result){
                new login(result.data);
            })
            .catch(function (e) {
                console.log(e);
            })
    });
})($);