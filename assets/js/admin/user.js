(function ($) {
    var user = function () {
        var self = this;

        this.selector = {
            bulkActionSelect: $("#admin-user-bulkaction-select"),
            bulkActionBtn: $("#admin-user-bulkaction-btn"),
            listContent: $("#admin-user-list .list-content"),
            listCheckAll: $("#admin-user-checkAll"),
        };

        this.templates = {
            listItem: "admin-user-template-list-item",
            listItemEmpty: "admin-user-template-list-item-empty",
            formEdit: "admin-user-template-form-edit"
        };

        this.templateUtil = new templateUtil();
        this.ajaxUtil = new ajaxCaller();
        this.base64Util = new base64Util();

        this.listData = [];

        this.loadlist = function () {
            this.ajaxUtil.reset()
                    .setUrl('AdminUserAPI/list')
                    .setMethod('get')
                    .setError(function () {
                        addDialog('An error has occurred!', 'Please try again later.');
                    })
                    .setSuccess(function (rawResult) {
                        result = JSON.parse(rawResult);
                        self.onLoadlist(result);
                    })
                    .ajaxCall();
        };

        this.onLoadlist = function (result) {
            this.listData = result.data;
            if (result.status == 'NG') {
                this.selector.listContent.html(result.msg);
            } else if (result.data.length == 0) {
                var str = this.templateUtil.render(this.templates.listItemEmpty, {});
                this.selector.listContent.html(str);
            } else {
                this.selector.listContent.html("");
                result.data.forEach(function (item, idx) {
                    var str = self.templateUtil.render(self.templates.listItem, {
                        'id': item.id,
                        'name': item.m_name
                    });
                    self.selector.listContent.append(str);
                });

                // Events
                this.selector.listContent.find(".item-btn-delete").click(function () {
                    var id = $(this).data('id');
                    self.delete(id);
                });

                this.selector.listContent.find(".item-btn-open-edit").click(function () {
                    var id = $(this).data('id');
                    self.openFormEdit(id);
                });
            }
        };

        this.openFormEdit = function (id) {
            var editItem = false;
            this.listData.forEach(function (item) {
                if (id == item.id) {
                    editItem = item;
                }
            });
            if (editItem == false) {
                alert("Can not edit this user");
            } else {
                var str = this.templateUtil.render(this.templates.formEdit, {
                    'id': editItem.id,
                    'title': editItem.m_title
                });
                addDialog('Edit user information', str);

                // Set value for edit form
                var userRoleSelector = $("#admin-user-formEdit-role").myBindOptions();
                userRoleSelector.val(editItem.m_role);

                // Events
                $("#admin-user-formEdit-btn-save").click(function () {
                    self.update();
                });
            }

        };

        this.update = function () {
            var id = $("#admin-user-formEdit-btn-save").data('id');
            var role = $("#admin-user-formEdit-role").val();
            this.ajaxUtil
                    .reset()
                    .setUrl('adminUserAPI/update')
                    .setMethod('POST')
                    .setData({
                        "id": id,
                        "role": role
                    })
                    .setError(function () {
                        addDialog('An error has occurred!', 'Please try again later.');
                    })
                    .setSuccess(function (result) {
                        result = JSON.parse(result);
                        if (result.status === "NG") {
                            var errorArray = [];
                            if (typeof (result.data.errors.id) !== "undefined") {
                                for (var i = 0; i < result.data.errors.id.length; i++) {
                                    errorArray.push(result.data.errors.id[i]);
                                }
                            }
                            addDialog('An error has occurred!', errorArray.join("<br>"));
                        } else {
                            closeDialog();
                            self.loadlist();
                            showMessage("Update successful.").msgSuccess();
                        }
                    })
                    .ajaxCall();
        };
        
        this.lock = function (id) {
            this.ajaxUtil
                    .reset()
                    .setUrl('adminUserAPI/lock')
                    .setMethod('POST')
                    .setData({
                        "id": id
                    })
                    .setError(function () {
                        addDialog('An error has occurred!', 'Please try again later.');
                    })
                    .setSuccess(function (result) {
                        result = JSON.parse(result);
                        if (result.status === "NG") {
                            var errorArray = [];
                            if (typeof (result.data.errors.id) !== "undefined") {
                                for (var i = 0; i < result.data.errors.id.length; i++) {
                                    errorArray.push(result.data.errors.id[i]);
                                }
                            }
                            addDialog('An error has occurred!', errorArray.join("<br>"));
                        } else {
                            closeDialog();
                            self.loadlist();
                        }
                    })
                    .ajaxCall();
        };
        
        this.unlock = function (id) {
            this.ajaxUtil
                    .reset()
                    .setUrl('adminUserAPI/unlock')
                    .setMethod('POST')
                    .setData({
                        "id": id
                    })
                    .setError(function () {
                        addDialog('An error has occurred!', 'Please try again later.');
                    })
                    .setSuccess(function (result) {
                        result = JSON.parse(result);
                        if (result.status === "NG") {
                            var errorArray = [];
                            if (typeof (result.data.errors.id) !== "undefined") {
                                for (var i = 0; i < result.data.errors.id.length; i++) {
                                    errorArray.push(result.data.errors.id[i]);
                                }
                            }
                            addDialog('An error has occurred!', errorArray.join("<br>"));
                        } else {
                            closeDialog();
                            self.loadlist();
                        }
                    })
                    .ajaxCall();
        };

        this.delete = function (id) {
            this.ajaxUtil
                    .reset()
                    .setUrl('adminUserAPI/delete')
                    .setMethod('POST')
                    .setData({
                        "id": id
                    })
                    .setError(function () {
                        addDialog('An error has occurred!', 'Please try again later.');
                    })
                    .setSuccess(function (result) {
                        result = JSON.parse(result);
                        if (result.status === "NG") {
                            var errorArray = [];
                            if (typeof (result.data.errors.id) !== "undefined") {
                                for (var i = 0; i < result.data.errors.id.length; i++) {
                                    errorArray.push(result.data.errors.id[i]);
                                }
                            }
                            addDialog('An error has occurred!', errorArray.join("<br>"));
                        } else {
                            closeDialog();
                            self.loadlist();
                        }
                    })
                    .ajaxCall();
        };

        this.bulkAction = function () {
            var listIdAction = [];
            this.selector.listContent.find('.list-item-check:checked').each(function (idx, element) {
                var idAction = $(this).data("id");
                listIdAction.push(idAction);
            });

            var action = this.selector.bulkActionSelect.val();
            if (action === 'delete') {
                for (var i = 0; i < listIdAction.length; i++) {
                    self.delete(listIdAction[i]);
                }
            } else if (action === 'lock') {
                for (var i = 0; i < listIdAction.length; i++) {
                    self.lock(listIdAction[i]);
                }
            } else if (action === 'unlock') {
                for (var i = 0; i < listIdAction.length; i++) {
                    self.unlock(listIdAction[i]);
                }
            }
        };

        this.loadlist();

        // Events
        this.selector.bulkActionBtn.click(function () {
            self.bulkAction();
        });
        this.selector.listCheckAll.myBindCheckAll();
    };
    $(document).ready(function () {
        new user();
    });
})($);