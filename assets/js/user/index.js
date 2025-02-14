(function ($) {
    var user = function (translateData) {
        var self = this;
        let langSelected = $('#pageSetting').data('lang');
        let tDataSelected = translateData[langSelected];


        $('.user-page #user-edit-btn').click(function () {
            var idUser = $('.user-page #user-edit-id').val();
            var fullname = $('.user-page #user-edit-name').val();
            var gender = $('.user-page #user-edit-gender').val();
            var birthday = $('.user-page #user-edit-birthday').val();
            var passOld = $('.user-page #user-edit-password-old').val();
            var passNew = $('.user-page #user-edit-password-new').val();
            var phone = $('.user-page #user-edit-phone').val();
            var email = $('.user-page #user-edit-email').val();
            var address = $('.user-page #user-edit-address').val();


            var ajaxUtil = new ajaxCaller();
            ajaxUtil
                    .setUrl('user/apiUpdate')
                    .setMethod('POST')
                    .setContentType('application/json')

                    .setData({
                        "id": idUser,
                        "oldPassword": passOld,
                        "password": passNew,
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

                            if (typeof (result.data.errors.m_password) !== "undefined") {
                                for (var i = 0; i < result.data.errors.m_password.length; i++) {
                                    errorArray.push(result.data.errors.m_password[i]);
                                }
                            }
                            if (typeof (result.data.errors.old_password) !== "undefined") {
                                for (var i = 0; i < result.data.errors.old_password.length; i++) {
                                    errorArray.push(result.data.errors.old_password[i]);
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
                            showMessage(tDataSelected['notification']['updatedSuccessfully']).msgSuccess();
                        }
                    })
                    .ajaxCall();

        });
        /*upload avatar*/
        var btnDefault = $('.user-page #user-upload-avatar-default-btn');
        let regExp = /[0-9a-zA-Z\^\&\'\@\{\}\[\]\,\$\=\!\-\#\(\)\.\%\+\~\_ ]+$/;
        $('.user-page .user-avatar-update-btn').click(function () {
            btnDefault.click();
        });
        btnDefault.click(function () {
            this.value = null;
        });
        btnDefault.change(function (inputEvent) {
            const file = this.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function (e) {
                    const result = e.target.result;
                    addDialog(tDataSelected['user']['profileAvtUpdate'], ""
                            + "<div class='user-preview-new-avatar'>"
                            + "<img src=" + result + " alt='New Avatar' class='user-preview-new-avatar-img '/>"
                            + "</div>"
                            + "<div class='align-center'>"
                            + "<button class='btn btn-colorNegative margin-right-3 use-updata-new-avatar-cancel'>"+ tDataSelected['notification']['cancel'] +"</button>"
                            + "<button class='btn  margin-left-3 use-updata-new-avatar-save'>"+ tDataSelected['notification']['save'] +"</button>"
                            + "</div>"
                            );

                    var btnSave = $('.common-dialog .use-updata-new-avatar-save');
                    var btnCancel = $('.common-dialog .use-updata-new-avatar-cancel');
                    btnCancel.click(function () {
                        closeDialog();
                    });
                    btnSave.click(function () {

                        var ajaxUtil = new ajaxCaller();
                        ajaxUtil
                                .setUrl('user/apiUpdateAvatar')
                                .setMethod('POST')
                                .setContentType('application/json')
                                .setData({
                                    "avatar": result
                                })
                                .setError(function () {
                                    addDialog(tDataSelected['notification']['anErrorOccurred'], tDataSelected['notification']['tryAgainLater']);
                                })
                                .setSuccess(function (resultReceive) {
                                    resultReceive = JSON.parse(resultReceive);
                                    if (resultReceive.status === "NG") {
                                        addDialog(tDataSelected['notification']['anErrorOccurred'],tDataSelected['user']['profileUpdateFailed']);
                                    } else {
                                        window.location.href = "user";
                                    }
                                })
                                .ajaxCall();

                    });

                };
                reader.readAsDataURL(file);

            }
        });

    };
    $(document).ready(function () {
        getTrans(['service', 'notification','user'])
            .then(function (result) {
                new user(result.data);
            })
            .catch(function (e) {
                console.log(e);
            })
    });
})($);