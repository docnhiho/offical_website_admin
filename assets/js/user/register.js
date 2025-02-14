(function ($) {
    var register = function (translateData) {
        var self = this;
        let langSelected = $('#pageSetting').data('lang');
        let tDataSelected = translateData[langSelected];

        this.moveTheNextStep = function (btn) {
            $('.register-fullscreen').removeClass('register-active');
            var current = $('.register-fullscreen.' + $(btn).data("to"));
            current.addClass("register-active");
            $('.register-lineStep').removeClass('step-active');
            var current = $('.register-lineStep.' + $(btn).data("to"));
            current.addClass("step-active");
        };
        $('.register-form .register-cancel-btn').click(function () {
            self.moveTheNextStep(this);
        });
        //event register
        var usernameSelector = $('.register-infoAccount #register-username');
        var passwordSelector = $('.register-infoAccount #register-password');
        var passwordRepeatSelector = $('.register-infoAccount #register-passwordRepeat');
        var fullnameSelector = $('.register-infoUser #register-infoUser-fullname');
        var genderSelector = $('.register-infoUser #register-infoUser-gender');
        var birthdaySelector = $('.register-infoUser #register-infoUser-birthday');
        var phoneSelector = $('.register-infoUser #register-infoUser-phone');
        var emailSelector = $('.register-infoUser #register-infoUser-email');
        var addressSelector = $('.register-infoUser #register-infoUser-address');
        var captchaSelector = $('.register-captcha #register-captcha-value');
        //validation step 1:
        $('.register-form .register-infoAccount .register-continue-btn').click(function () {

            var username = usernameSelector.val();
            var password = passwordSelector.val();
            var passwordRepeat = passwordRepeatSelector.val();
            var checkFlag1 = true;
            usernameSelector.removeClass('error-border');
            $('.register-infoAccount .register-username-error').html("");
            passwordSelector.removeClass('error-border');
            $('.register-infoAccount .register-password-error').html("");
            passwordRepeatSelector.removeClass('error-border');
            $('.register-infoAccount .register-passwordRepeat-error').html("");
            //check username
            if (username === "") {
                usernameSelector.addClass('error-border');
                $('.register-infoAccount .register-username-error').html(tDataSelected['notification']['enterUsername']);
                checkFlag1 = false;
            } else if (username.length > 25) {
                usernameSelector.addClass('error-border');
                $('.register-infoAccount .register-username-error').html(tDataSelected['notification']['longUsername']);
                checkFlag1 = false;
            }

//check password
            if (password === "") {
                passwordSelector.addClass('error-border');
                $('.register-infoAccount .register-password-error').html(tDataSelected['notification']['enterPw']);
                checkFlag1 = false;
            } else if (password.length > 255) {
                passwordSelector.addClass('error-border');
                $('.register-infoAccount .register-password-error').html(tDataSelected['notification']['longPw']);
                checkFlag1 = false;
            }

//check password.repeat
            if (password !== passwordRepeat) {
                passwordSelector.addClass('error-border');
                passwordRepeatSelector.addClass('error-border');
                $('.register-infoAccount .register-passwordRepeat-error').html(tDataSelected['notification']['notMatchPw']);
                checkFlag1 = false;
            }

            if (checkFlag1) {
                self.moveTheNextStep(this);
            }
        });
        //validation step 2:
        $('.register-form .register-infoUser .register-continue-btn').click(function () {
            var fullname = fullnameSelector.val();
            var phone = phoneSelector.val();
            var email = emailSelector.val();
            var address = addressSelector.val();
            var checkFlag2 = true;
            fullnameSelector.removeClass('error-border');
            $('.register-infoUser .register-fullname-error').html("");
            phoneSelector.removeClass('error-border');
            $('.register-infoUser .register-phone-error').html("");
            emailSelector.removeClass('error-border');
            $('.register-infoUser .register-email-error').html("");
            addressSelector.removeClass('error-border');
            $('.register-infoUser .register-address-error').html("");
            if (fullname.length > 255) {
                fullnameSelector.addClass('error-border');
                $('.register-infoUser .register-fullname-error').html(tDataSelected['notification']['longFName']);
                checkFlag2 = false;
            }

            if (phone !== "" && (phone.length < 9 || phone.length > 12)) {
                phoneSelector.addClass('error-border');
                $('.register-infoUser .register-phone-error').html(tDataSelected['notification']['invalidPhone']);
                checkFlag2 = false;
            }

            if (email.length > 255) {
                emailSelector.addClass('error-border');
                $('.register-infoUser .register-email-error').html(tDataSelected['notification']['longEmail']);
                checkFlag2 = false;
            }

            if (address.length > 500) {
                addressSelector.addClass('error-border');
                $('.register-infoUser .register-address-error').html(tDataSelected['notification']['longAddress']);
                checkFlag2 = false;
            }

            if (checkFlag2) {
                self.moveTheNextStep(this);
            }
        });
        //start api

        $('.register-form .register-submit-btn').click(function () {
            var acceptPolicy = $('.register-captcha #register-captcha-checkbox');
            if (acceptPolicy.is(":not(:checked)")) {
                addDialog(tDataSelected['notification']['registerFailed'], tDataSelected['notification']['agreeTerms']);
            } else {

                var username = usernameSelector.val();
                var password = passwordSelector.val();
                var passwordRepeat = passwordRepeatSelector.val();
                var fullname = fullnameSelector.val();
                var gender = genderSelector.val();
                var birthday = birthdaySelector.val();
                var phone = phoneSelector.val();
                var email = emailSelector.val();
                var address = addressSelector.val();
                var captcha = captchaSelector.val();

                var ajaxUtil = new ajaxCaller();
                ajaxUtil
                    .setUrl('user/apiRegister')
                    .setMethod('POST')
                    .setContentType('application/json')
                    .setData({
                        "captcha": captcha,
                        "username": username,
                        "password": password,
                        "name": fullname,
                        "gender": gender,
                        "birthday": birthday,
                        "phone": phone,
                        "email": email,
                        "address": address
                    })
                    .setError(function () {
                        addDialog(tDataSelected['notification']['anErrorOccurred'], tDataSelected['notification']['tryAgainLater']);
                    })
                    .setSuccess(function (result) {
                        result = JSON.parse(result);
                        if (result.status === "NG") {
                            var errorArray = [];
                            if (typeof (result.data.errors.captcha) !== "undefined") {
                                for (var i = 0; i < result.data.errors.captcha.length; i++) {
                                    errorArray.push(result.data.errors.captcha[i]);
                                }
                            }
                            if (typeof (result.data.errors.m_username) !== "undefined") {
                                for (var i = 0; i < result.data.errors.m_username.length; i++) {
                                    errorArray.push(result.data.errors.m_username[i]);
                                }
                            }
                            if (typeof (result.data.errors.m_password) !== "undefined") {
                                for (var i = 0; i < result.data.errors.m_password.length; i++) {
                                    errorArray.push(result.data.errors.m_password[i]);
                                }
                            }
                            if (typeof (result.data.errors.m_name) !== "undefined") {
                                for (var i = 0; i < result.data.errors.m_name.length; i++) {
                                    errorArray.push(result.data.errors.m_name[i]);
                                }
                            }
                            if (typeof (result.data.errors.m_gender) !== "undefined") {
                                for (var i = 0; i < result.data.errors.m_gender.length; i++) {
                                    errorArray.push(result.data.errors.m_gender[i]);
                                }
                            }
                            if (typeof (result.data.errors.m_birthday) !== "undefined") {
                                for (var i = 0; i < result.data.errors.m_birthday.length; i++) {
                                    errorArray.push(result.data.errors.m_birthday[i]);
                                }
                            }
                            if (typeof (result.data.errors.m_phone) !== "undefined") {
                                for (var i = 0; i < result.data.errors.m_phone.length; i++) {
                                    errorArray.push(result.data.errors.m_phone[i]);
                                }
                            }
                            if (typeof (result.data.errors.m_email) !== "undefined") {
                                for (var i = 0; i < result.data.errors.m_email.length; i++) {
                                    errorArray.push(result.data.errors.m_email[i]);
                                }
                            }
                            if (typeof (result.data.errors.m_address) !== "undefined") {
                                for (var i = 0; i < result.data.errors.m_address.length; i++) {
                                    errorArray.push(result.data.errors.m_address[i]);
                                }
                            }
                            addDialog(tDataSelected['notification']['anErrorOccurred'], errorArray.join("<br>"));
                        } else {
                            window.location.href = "/user/login";
                        }
                    })
                    .ajaxCall();
            }
        });
    };
    $(document).ready(function () {
        getTrans(['service'])
            .then(function (result) {
                new register(result.data);
            })
            .catch(function (e) {
                console.log(e);
            })
    });
})($);
