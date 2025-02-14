(function ($) {
    var settingParam = function () {
        var self = this;
        var temp = new templateUtil();
        //load list param
        var loadList = function () {
            var ajaxLoadlist = new ajaxCaller();
            ajaxLoadlist
                    .setUrl('adminSettingAPI/listParam')
                    .setMethod('POST')
                    .setContentType('application/json')

                    .setError(function () {
                        addDialog('An error has occurred!', 'Please try again later.');
                    })
                    .setSuccess(function (resultReceive) {
                        resultReceive = JSON.parse(resultReceive);

                        for (var i = 0; i < resultReceive.data.length; i++) {
                            var rendered = temp.render("settingParam-list-groupParam-temp", {
                                indexGroupParam: i,
                                nameGroup: resultReceive.data[i].m_name
                            });
                            $('.admin-settingParam-page .admin-settingParam-list').append(rendered);
                            if (resultReceive.data[i].id === -1) {
                                $('.param-group-item-' + i + ' .icon-delete-paramGroup').css({
                                    'display': 'none'
                                });
                                $('.param-group-item-' + i + ' .icon-edit-paramGroup').css({
                                    'display': 'none'
                                });
                            }
                            if (resultReceive.data[i].params.length > 0) {
                                for (var j = 0; j < resultReceive.data[i].params.length; j++) {
                                    var rendered = temp.render("settingParam-list-param-temp", {
                                        indexParam: j,
                                        idGroup: resultReceive.data[i].id,
                                        nameParam: resultReceive.data[i].params[j].m_name,
                                        value: resultReceive.data[i].params[j].m_value
                                    });
                                    $('.admin-settingParam-page .param-group-item-' + i + ' .admin-item-content').append(rendered);
                                }
                            } else {
                                $('.admin-settingParam-page .param-group-item-' + i + ' .admin-item-content').append('Empty group!');
                            }
                        }
                        for (var r = 0; r < resultReceive.data.length; r++) {
                            $('.admin-settingParam-page .admin-item-group').append('<option value="' + resultReceive.data[r].id + '" class="group-param-selector">' + resultReceive.data[r].m_name + '</option>');
                        }
                        var select = $('.admin-settingParam-page .admin-item-group');
                        for (var t = 0; t < select.length; t++) {
                            $(select[t]).val($(select[t]).data("group"));
                        }

                        $('.admin-settingParam-page .icon-show-list').click(function () {
                            $(this).parents('.admin-settingParam-item').find('.admin-item-content').toggleClass('hide');
                            $(this).toggleClass('rotate-180deg-static');

                        });
                        $('.admin-settingParam-page .icon-show-list-child').click(function () {
                            $(this).parents('.admin-item-param').find('.admin-item-info').toggleClass("hide");
                            $(this).toggleClass("rotate-180deg-static");
                        });

                        $('.admin-settingParam-page .admin-item-group-name').click(function () {

                            $(this).parents('.admin-settingParam-item').find('.admin-item-content').toggleClass('hide');
                            $(this).parents('.admin-settingParam-item').find('.icon-show-list').toggleClass('rotate-180deg-static');
                        });

                        $('.admin-settingParam-page .admin-param-name').click(function () {
                            $(this).parents('.admin-item-param').find('.admin-item-info').toggleClass('hide');
                            $(this).parents('.admin-item-param').find('.icon-show-list-child').toggleClass('rotate-180deg-static');
                        });

                        //action for list param
                        //delete group param
                        $('.admin-settingParam-page .icon-delete-paramGroup').click(function () {
                            var index = $(this).parents('.admin-settingParam-item').data("groupparam");
                            var nameGroupDeleted = resultReceive.data[index].m_name;
                            var idGroupDeleted = resultReceive.data[index].id;
                            var rendered = temp.render("settingParam-del-groupParam-temp",{nameGroupDeleted: nameGroupDeleted});
                            addDialog('Confirm deletion of param group', rendered);
                            $('.common-dialog .close-btn').click(function () {
                                closeDialog();
                            });

                            $('.common-dialog .delete-btn').click(function () {

                                var ajaxDeleteGroupParam = new ajaxCaller();
                                ajaxDeleteGroupParam
                                        .setUrl('adminSettingAPI/deleteParamGroup')
                                        .setMethod('POST')
                                        .setContentType('application/json')

                                        .setData({
                                            "id": idGroupDeleted
                                        })
                                        .setError(function () {
                                            addDialog('An error has occurred!', 'Please try again later.');
                                        })
                                        .setSuccess(function () {
                                            closeDialog();
                                            refresh();
                                            showMessage("Delete parameter group successfully").msgSuccess();
                                        })
                                        .ajaxCall();
                            });
                        });

                        //edit group param
                        $('.admin-settingParam-page .icon-edit-paramGroup').click(function () {
                            var index = $(this).parents('.admin-settingParam-item').data("groupparam");
                            var id = resultReceive.data[index].id;
                            var name = resultReceive.data[index].m_name;
                            var note = resultReceive.data[index].m_note;
                            var rendered = temp.render("settingParam-edit-groupParam-temp",{
                                name: name,
                                note: note
                            });
                            addDialog("Edit param groups", rendered);
                            $('.common-dialog .close-btn').click(function () {
                                closeDialog();
                            });

                            $('.common-dialog .save-btn').click(function () {
                                var newName = $('.common-dialog .admin-settingParam-popup-edit-name').val();
                                var newNote = $('.common-dialog .admin-settingParam-popup-edit-note').val();

                                var ajaxEditGroupParam = new ajaxCaller();
                                ajaxEditGroupParam
                                        .setUrl('adminSettingAPI/updateParamGroup')
                                        .setMethod('POST')
                                        .setContentType('application/json')

                                        .setData({
                                            "id": id,
                                            "name": newName,
                                            "note": newNote
                                        })
                                        .setError(function () {
                                            addDialog('An error has occurred!', 'Please try again later.');
                                        })
                                        .setSuccess(function (resultReceive) {
                                            resultReceive = JSON.parse(resultReceive);
                                            if (resultReceive.status === "NG") {
                                                var errorArray = [];
                                                if (typeof (resultReceive.data.errors.m_name) !== "undefined") {
                                                    for (let i = 0; i < resultReceive.data.errors.m_name.length; i++) {
                                                        errorArray.push(resultReceive.data.errors.m_name[i]);
                                                    }
                                                }

                                                if (typeof (resultReceive.data.errors.m_note) !== "undefined") {
                                                    for (let i = 0; i < resultReceive.data.errors.m_note.length; i++) {
                                                        errorArray.push(resultReceive.data.errors.m_note[i]);
                                                    }
                                                }
                                                addDialog('An error has occurred!', errorArray.join("<br>"));
                                            } else {
                                                closeDialog();
                                                refresh();
                                                showMessage("Parameter group editing successful").msgSuccess();
                                            }
                                        })
                                        .ajaxCall();
                            });
                        });

                        //edit param
                        $('.admin-settingParam-page .save-param-btn').click(function () {
                            var indexGroup = $(this).parents('.admin-settingParam-item').data("groupparam");
                            var indexParam = $(this).parents('.admin-item-param').data("param");
                            var name = resultReceive.data[indexGroup].params[indexParam].m_name;
                            var value = $(this).parents('.admin-item-info').find('.admin-item-info-value').val();
                            var idGroup = $(this).parents('.admin-item-info').find('.admin-item-group').val();

                            var ajaxUtil = new ajaxCaller();
                            ajaxUtil
                                    .setUrl('adminSettingAPI/updateParam')
                                    .setMethod('POST')
                                    .setContentType('application/json')
                                    .setData({
                                        "name": name,
                                        "id_group": idGroup,
                                        "value": value
                                    })
                                    .setError(function () {
                                        addDialog('An error has occurred!', 'Please try again later.');
                                    })
                                    .setSuccess(function () {
                                        refresh();
                                        showMessage("Parameter editing successful").msgSuccess();
                                    })
                                    .ajaxCall();

                        });

                        //delete param
                        $('.admin-settingParam-page .delete-param-btn').click(function () {
                            var indexGroup = $(this).parents('.admin-settingParam-item').data("groupparam");
                            var indexParam = $(this).parents('.admin-item-param').data("param");
                            var name = resultReceive.data[indexGroup].params[indexParam].m_name;
                            var rendered = temp.render("settingParam-del-param-temp",{name: name});
                            addDialog('Xác nhận xóa thông số', rendered);
                            $('.common-dialog .close-btn').click(function () {
                                closeDialog();
                            });
                            $('.common-dialog .delete-btn').click(function () {
                                var ajaxUtil = new ajaxCaller();
                                ajaxUtil
                                        .setUrl('adminSettingAPI/deleteParam')
                                        .setMethod('POST')
                                        .setContentType('application/json')

                                        .setData({
                                            "name": name
                                        })
                                        .setError(function () {
                                            addDialog('An error has occurred!', 'Please try again later.');
                                        })
                                        .setSuccess(function () {
                                            closeDialog();
                                            refresh();
                                            showMessage("Deleted parameters successfully").msgSuccess();
                                        })
                                        .ajaxCall();
                            });
                        });


                    })
                    .ajaxCall();
        };

        loadList();

        var refresh = function () {
            $('.admin-settingParam-page .admin-settingParam-list').empty();
            loadList();
        };

        $('.admin-page .admin-settingParam-page .admin-settingParam-refresh-btn').click(function () {
            refresh();
        });
        //add param
        $('.admin-page .admin-settingParam-page .admin-settingParam-addParam-btn').click(function () {
            var rendered = temp.render("settingParam-addNew-param-temp", "");
            addDialog("Add param", rendered);

            $('.common-dialog .admin-settingParam-addParam').click(function () {
                var name = $('.common-dialog #admin-addParam-name').val();
                var value = $('.common-dialog #admin-addParam-value').val();
                var cmt = $('.common-dialog #admin-addParam-comment').val();

                var ajaxUtil = new ajaxCaller();
                ajaxUtil
                        .setUrl('adminSettingAPI/addParam')
                        .setMethod('POST')
                        .setContentType('application/json')
                        .setData({
                            "name": name,
                            "value": value,
                            "comment": cmt
                        })
                        .setError(function () {
                            addDialog('An error has occurred!', 'Please try again later.');
                        })
                        .setSuccess(function (resultReceive) {
                            resultReceive = JSON.parse(resultReceive);
                            if (resultReceive.status === "NG") {
                                var errorArray = [];

                                if (typeof (resultReceive.data.errors.m_name) !== "undefined") {
                                    for (var i = 0; i < resultReceive.data.errors.m_name.length; i++) {
                                        errorArray.push(resultReceive.data.errors.m_name[i]);
                                    }
                                }
                                if (typeof (resultReceive.data.errors.m_value) !== "undefined") {
                                    for (var i = 0; i < resultReceive.data.errors.m_value.length; i++) {
                                        errorArray.push(resultReceive.data.errors.m_value[i]);
                                    }
                                }
                                if (typeof (resultReceive.data.errors.m_comment) !== "undefined") {
                                    for (var i = 0; i < resultReceive.data.errors.m_comment.length; i++) {
                                        errorArray.push(resultReceive.data.errors.m_comment[i]);
                                    }
                                }
                                addDialog('An error has occurred!', errorArray.join("<br>"));
                            } else {
                                closeDialog();
                                refresh();
                                showMessage("Added parameters successfully").msgSuccess();
                            }
                        })
                        .ajaxCall();
            });
        });

        //add group param
        $('.admin-page .admin-settingParam-page .admin-settingParam-addGroup-btn').click(function () {
            var rendered = temp.render("settingParam-addNew-groupParam-temp", "");
            addDialog("Add param group", rendered);

            $('.common-dialog .admin-settingParam-addGroup').click(function () {
                var name = $('.common-dialog #admin-addGroup-name').val();
                var note = $('.common-dialog #admin-addGroup-note').val();

                var ajaxUtil = new ajaxCaller();
                ajaxUtil
                        .setUrl('adminSettingAPI/addParamGroup')
                        .setMethod('POST')
                        .setContentType('application/json')
                        .setData({
                            "name": name,
                            "note": note
                        })
                        .setError(function () {
                            addDialog('An error has occurred!', 'Please try again later.');
                        })
                        .setSuccess(function (resultReceive) {
                            resultReceive = JSON.parse(resultReceive);
                            if (resultReceive.status === "NG") {
                                var errorArray = [];

                                if (typeof (resultReceive.data.errors.m_name) !== "undefined") {
                                    for (var i = 0; i < resultReceive.data.errors.m_name.length; i++) {
                                        errorArray.push(resultReceive.data.errors.m_name[i]);
                                    }
                                }
                                if (typeof (resultReceive.data.errors.m_note) !== "undefined") {
                                    for (var i = 0; i < resultReceive.data.errors.m_note.length; i++) {
                                        errorArray.push(resultReceive.data.errors.m_note[i]);
                                    }
                                }
                                addDialog('An error has occurred!', errorArray.join("<br>"));
                            } else {
                                closeDialog();
                                refresh();
                                showMessage("Add parameter group successfully").msgSuccess();
                            }
                        })
                        .ajaxCall();
            });
        });
    };
    $(document).ready(function () {
        new settingParam();
    });
})($);