(function ($) {
    var contactForm = function () {
        var self = this;

        this.selector = {
            bulkActionSelect: $("#admin-contactForm-bulkaction-select"),
            bulkActionBtn: $("#admin-contactForm-bulkaction-btn"),
            listContent: $("#admin-contactForm-list .list-content"),
            listCheckAll: $("#admin-contactForm-checkAll"),
        };

        this.templates = {
            listItem: "admin-contactForm-template-list-item",
            listItemEmpty: "admin-contactForm-template-list-item-empty"
        };

        this.templateUtil = new templateUtil();
        this.ajaxUtil = new ajaxCaller();
        this.timeUtil = new timeUtil();

        this.listData = [];

        this.loadlist = function () {
            this.ajaxUtil.reset()
                    .setUrl('AdminContactFormAPI/list')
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
                    var sendTimeInfo = '';
                    if (item.m_time != null){
                        var sendTime = self.timeUtil.toLocal(item.m_time * 1000);
                        sendTimeInfo = self.timeUtil.getInfoFromDate(sendTime);
                    }
                    var str = self.templateUtil.render(self.templates.listItem, {
                        'id': item.id,
                        'email': item.m_email,
                        'content': item.m_content,
                        'time': sendTimeInfo === '' ? '--' : sendTimeInfo.dateTimeString,
                        'user': item.m_id_user == null ? '--' : item.r_user.m_name,
                        'fromlink': item.m_fromlink
                    });
                    self.selector.listContent.append(str);
                });

                // Events
                this.selector.listContent.find(".item-btn-delete").click(function () {
                    var tagId = $(this).data('id');
                    self.delete(tagId);
                });
            }
        };

        this.delete = function (id) {
            this.ajaxUtil
                    .reset()
                    .setUrl('AdminContactFormAPI/delete')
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
            this.selector.bulkActionSelect.val("");
            if (action === 'delete') {
                for (var i = 0; i < listIdAction.length; i++) {
                    self.delete(listIdAction[i]);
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
        new contactForm();
    });
})($);