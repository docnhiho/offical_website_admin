function base64ToImgTag(base64String, mimeType = "image/png") {
    return `data:${mimeType};base64,${base64String}`;
}

function loadCSS() {
    var style = $("style.styleload");
    if (style.length > 0) {
        $.each(style, function () {
            var c = $(this);
            var href = c.attr('data-href');
            $.ajax({
                url: href,
                type: "get",
                dateType: "html",
                success: function (result) {
                    //console.log("loaded " + href);
                    if (result.indexOf('data-error-404="true"') == -1) {
                        $("style[data-href='" + href + "']").text(result);
                    }
                    c.attr('data-loaded', 'true');
                    var t = $("style.styleload[data-loaded='false']");
                    if (t.length < 1) {
                        $("body").trigger('onload');
                    }
                }
            });
        });
    } else {
        $("body").trigger('onload');
    }
}

// For dialog
var dialogs = [];
dialogOption = function () {
    /**
     * Width of dialog in the UI.
     */
    this.width = -1; // Accept both number of pixel or string include 'px'
    return this;
}

function addDialog(title, content, option = new dialogOption()) {
    var dialogStr = ''
        + '<div class="common-dialog active">'
        + '    <div class="common-dialog-popup-box">'
        + '        <div class="common-dialog-popup">'
        + '            <div class="common-dialog-title">'
        + '                <span class="common-dialog-title-text"></span>'
        + '                <span class="myicon myicon-xmark-circle float-right common-dialog-cancel">'
        + '                <div class="clear-both"></div>'
        + '            </div>'
        + '            <div class="common-dialog-content margin-vertical-5"></div>'
        + '        </div>'
        + '    </div>'
        + '</div>';

    var dialog = $(dialogStr);
    dialogs.push(dialog);
    $('#dialogs').append(dialog);

    dialog.find('.common-dialog-title-text').html(title);
    dialog.find('.common-dialog-content').html(content);

    // Apply the modifications from option
    if (typeof option.width != 'undefined') {
        var width = option.width + '';
        width = width.replace(/px$/, "");
        if (width >= 0) {
            width = width + 'px';
            dialog.find('.common-dialog-popup').css({
                'width': option.width
            });
        }
    }


    // If user has open the dialog and scroll down
    // When open the dialog at next time, the content will scroll down automatically
    // To fix this problem, always scroll to top of dialog every time
    dialog.find('.common-dialog-popup').scrollTop(0);


    // Events

    dialog.find('.common-dialog-cancel').click(function () {
        closeDialog();
    });
    dialog.find('.common-dialog-popup-box').click(function (e) {
        e.stopPropagation();
    });
    dialog.click(function () {
        dialog.find('.common-dialog-popup-box').addClass('shake');
        setTimeout(function () {
            dialog.find('.common-dialog-popup-box').removeClass('shake');
        }, 600);

    });
}

function closeDialog() {
    if (dialogs.length == 0) {
        // There are no item in list of dialog, do nothing.
        return;
    }
    // Get the last item from list of dialog, delete it, then remove it from UI.
    var dialog = dialogs.pop();
    dialog.remove();
}

// End for dialog

function ajaxCaller() {
    var self = this;
    this.url = "";
    this.method = "get";
    this.contentType = "";
    this.data = {};
    this.beforeSend = function () {
    };
    this.error = function () {
    };
    this.success = function () {
    };

    // Get new instance to perform new ajax request
    this.reset = function () {
        return new ajaxCaller();
    };

    this.setUrl = function (url) {
        self.url = url;
        return this;
    };
    this.setMethod = function (method) {
        self.method = method;
        return this;
    };
    this.setContentType = function (contentType) {
        self.contentType = contentType;
        return this;
    };

    this.setData = function (data) {
        self.data = data;
        return this;
    };
    this.setBeforeSend = function (cb) {
        self.beforeSend = cb;
        return this;
    };
    this.setError = function (cb) {
        self.error = cb;
        return this;
    };
    this.setSuccess = function (cb) {
        self.success = cb;
        return this;
    };

    this.ajaxCall = function () {
        var ajaxData = {
            'url': self.url,
            'method': self.method,
            'contentType': self.contentType,
            'beforeSend': function () {
                self.beforeSend();
            },
            'error': function () {
                self.error();
            },
            'success': function (result) {
                self.success(result);
            }
        };

        if (self.method.toLowerCase() === 'post') {
            ajaxData.data = JSON.stringify(self.data);
        }
        $.ajax(ajaxData);
    };
}

//show message
function showMessageItem(msg) {
    var self = this;
    this.container = $('#showMsg-main');
    this.msgItem = $(''
        + '<div class="showMsg-item-box">'
        + '    <div class="showMsg-item margin-bottom-2">'
        + '        <span class="msg-content" >' + msg + '</span>'
        + '    </div>'
        + '</div>');

    this.msgError = function () {
        this.msgItem.find('.showMsg-item').prepend('<span class="myicon myicon-xmark-circle msg-icon msg-error"></span>');
        this.container.append(this.msgItem);
    };
    this.msgSuccess = function () {
        this.msgItem.find('.showMsg-item').prepend('<span class="myicon myicon-check msg-icon msg-success"></span>');
        this.container.append(this.msgItem);
    };
    this.msgNotification = function () {
        this.msgItem.find('.showMsg-item').prepend('<span class="myicon myicon-info msg-icon msg-notif"></span>');
        this.container.append(this.msgItem);
    };

    setTimeout(function () {
        self.msgItem.remove();
    }, 3000);
    return this;
};
showMessageItem = showMessageItem.bind({});

function showMessage(msg) {
    return new showMessageItem(msg);
}

// end for show mess

function getListPaging(paging, currentPage) {
    var listPage = [];
    var items_left_current = currentPage - 1;
    var items_right_current = paging - currentPage;

    if (items_left_current >= 0) {
        if (items_left_current > 2) {
            if (items_right_current <= 0) {
                items_left_current = Math.min(items_left_current, 4);
            } else if (items_right_current <= 2) {
                items_left_current = 4 - items_right_current;
            } else {
                items_left_current = 2;
            }

        }
        if (currentPage - items_left_current > 1) {
            listPage.push(1);

        }
        for (var i = currentPage - items_left_current; i < currentPage; i++) {
            listPage.push(i);
        }
        listPage.push(currentPage);
    }
    if (items_right_current > 0) {
        if (items_right_current <= 2) {
            for (var i = currentPage + 1; i <= paging; i++) {
                listPage.push(i);
            }
        } else {
            if (items_left_current <= 0) {
                items_right_current = Math.min(items_right_current, 4);
            } else if (items_left_current <= 2) {
                items_right_current = 4 - items_left_current;
            } else {
                items_right_current = 2;
            }

            for (var i = currentPage + 1; i <= currentPage + items_right_current; i++) {
                listPage.push(i);
            }
            if (currentPage + items_right_current < paging) {
                listPage.push(paging);
            }
        }

    }
    return listPage;
}

function templateUtil() {
    this.render = function (idTemplate, data) {
        let tmpl = $("#" + idTemplate).html();
        mustache.tags = ['[[', ']]'];
        mustache.parse(tmpl);

        let rendered = mustache.render(tmpl, data);
        return rendered;

    };

}

function base64Util() {
    this.encode = function (plainText) {
        return btoa(plainText);
    };
    this.decode = function (base64Text) {
        const text = atob(base64Text);
        const length = text.length;
        const bytes = new Uint8Array(length);
        for (let i = 0; i < length; i++) {
            bytes[i] = text.charCodeAt(i);
        }
        const decoder = new TextDecoder(); // default is utf-8
        return decoder.decode(bytes);
    };
}

function fileLoadedItem() {
    this.name = ''; // file name in local client
    this.content = ''; // base64 of file content
    this.lastModified = 0; // in microsecond timestamp
    this.size = 0; // in bytes
    this.type = ''; // mine type of file
    this.originalFile = ''; // original File() object
    this.validateErrors = [
        {
            code: 'unknown', // code of validation error, in list: "unknown", "max-size", "type", "content"
            msg: 'error message'
        }
    ];
    this.getValidateMsg = function () {
        var msg = [];
        this.validateErrors.forEach(function (errorItem) {
            msg.push(errorItem.msg);
        });
        return msg;
    };
    return this;
}

function numberWithCommas(x) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function timeUtil() {
    /**
     * Convert the timestamp in GMT+07 to current local date
     * @param {type} timestamp
     * @returns {Date}
     */
    this.toLocal = function (timestamp) {
        var sourceOffset = 7;
        var targetOffset = this.clientOffsetTimezone();
        var now = this.convertTimestampToTargetTimeZone(timestamp, sourceOffset, targetOffset);
        var dateNow = new Date(now);
        return dateNow;
    };
    this.convertTimestampToTargetTimeZone = function (timestamp, sourceOffset, targetOffset) {
        const targetUTC = timestamp + ((targetOffset - sourceOffset) * 3600000); // convert to target UTC timestamp
        const targetDate = new Date(targetUTC); // create a Date object using the target time zone
        return targetDate.getTime(); // return the timestamp in the target time zone
    };
    this.clientOffsetTimezone = function () {
        const targetOffset = new Date().getTimezoneOffset() / -60;
        return targetOffset;
    };
    this.getInfoFromDate = function (date = new Date()) {
        var info = {
            year: date.getFullYear(),
            month: (date.getMonth() + 1) + '',
            date: date.getDate() + '',
            hour: date.getHours() + '',
            minute: date.getMinutes() + '',
            second: date.getSeconds() + ''
        };

        info.month = info.month.padStart(2, '0');
        info.date = info.date.padStart(2, '0');
        info.hour = info.hour.padStart(2, '0');
        info.minute = info.minute.padStart(2, '0');
        info.second = info.second.padStart(2, '0');

        var dateString = info.date + '/' + info.month + '/' + info.year;
        var timeString = info.hour + ':' + info.minute + ':' + info.second;
        var dateTimeString = dateString + ' ' + timeString;
        return {
            dateString: dateString,
            timeString: timeString,
            dateTimeString: dateTimeString,
            timeago: this.timeago(date)
        };
    };
    this.timeago = function (date) {
        if (!date) {
            return "";
        }
        const now = new Date();
        const duration = Math.floor((now - date) / 1000); // seconds
        if (duration < 60) {
            return duration + " seconds ago";
        }
        const minutes = Math.floor(duration / 60);
        if (minutes < 60) {
            return minutes + " minutes ago";
        }
        const hours = Math.floor(minutes / 60);
        if (hours < 24) {
            return hours + " hours ago";
        }
        const days = Math.floor(hours / 24);
        if (days < 30) {
            return days + " day ago";
        }
        const months = Math.floor(days / 30);
        if (months < 12) {
            return months + " month ago";
        }
        const years = Math.floor(months / 12);
        return years + " year ago";
    };
}

function getTrans(modulesArray) {
    return new Promise(function (resolve, reject) {
        var ajaxUtil = new ajaxCaller();
        ajaxUtil.setUrl('webAPI/getTrans?modules=' + modulesArray.join(","))
            .setMethod('GET')
            .setContentType('application/json')
            .setError(function () {
                reject('An error has occurred, Please try again later.');
            })
            .setSuccess(function (result) {
                try {
                    result = JSON.parse(result);
                    if (result.status === "NG") {
                        reject("Get translate data failed!");
                    } else {
                        resolve(result);
                    }
                } catch (e) {
                    reject("Get translate data failed!");
                }
            })
            .ajaxCall();

    });
}

(function ($) {
    /*
     * Check all checkbox or radio
     * ex <input class='btn_checkall' type = 'checkbox' data-checkallfor='_selector_'>
     * $('.btn_checkall').mybindcheckall();
     */
    $.fn.myBindCheckAll = function () {
        if (this.length > 0) {
            this.change(function () {
                var checkallfor = $($(this).attr('data-checkallfor'));
                if (checkallfor) {
                    checkallfor.prop('checked', $(this).prop('checked'));
                }
            });
        }
        return this;
    };

    $.fn.myBindOptions = function () {
        if (this.length > 0) {
            if ($(this).data('binded-option') != 1) {
                $(this).attr('data-binded-option', 1);
                var options = $(this).data('options');

                var base64 = new base64Util();

                options = base64.decode(options);
                options = JSON.parse(options);
                for (optionKey in options) {
                    var optionText = options[optionKey];
                    var element = $('<option>', {value: optionKey});
                    element.text(optionText);
                    $(this).append(element);
                }
            }
        }
        return this;
    };

    /**
     * Bind the event when the file of input[type=file] has been selected by user
     * @param callback cbOnCompleted(result, element) the function that run after loaded file(s), with params:
     * - result: information of file(s)
     * - element: current input[type=file]
     * @returns void
     */
    $.fn.myBindChangedFile = function (cbOnCompleted) {
        if (this.length > 0) {
            this.change(function () {
                var self = this;
                var files = this.files;
                if (files.length > 0) {
                    const reader = new FileReader();
                    var file = files[0];
                    reader.onload = function (e) {
                        var result = new fileLoadedItem();
                        result.name = file.name;
                        result.content = e.target.result;
                        result.type = file.type;
                        result.size = file.size;
                        result.lastModified = file.lastModified;
                        result.originalFile = file;
                        result.validateErrors = [];

                        // Validate for max-size
                        var maxSize = $(self).data('max-size');
                        if (typeof maxSize !== 'undefined') {
                            if (result.size > maxSize) {
                                result.validateErrors.push({
                                    code: 'max-size',
                                    msg: 'Uploaded data exceeds size limit (' + numberWithCommas(maxSize) + ' Bytes)'
                                });
                            }
                        }

                        // Validate for mine-type, content
                        var typeGroup = $(self).data('type');
                        if (typeof typeGroup !== 'undefined') {
                            if (typeGroup === 'image') {
                                var supportedMineType = [
                                    'image/png',
                                    'image/jpeg'
                                ];
                                if (supportedMineType.indexOf(result.type) == -1) {
                                    result.validateErrors.push({
                                        code: 'type',
                                        msg: 'Invalid file type (only png, jpg image files are accepted)'
                                    });
                                } else {
                                    var image = new Image();
                                    image.onerror = function () {
                                        result.validateErrors.push({
                                            code: 'content',
                                            msg: 'Invalid image content'
                                        });
                                        cbOnCompleted(result, self);
                                    };
                                    image.onload = function (e) {
                                        cbOnCompleted(result, self);
                                    };
                                    image.src = result.content;
                                    return;
                                }
                            }
                        }

                        cbOnCompleted(result);
                    };
                    reader.readAsDataURL(file);
                }
            });
        }
        return this;
    };
    $.fn.lazyLoadImages = function (options = {attribute: "data-original"}) {
        if (!('attribute' in options)) {
            options.attribute = 'data-original';
        }

        var images = {};

        this.each(function (idx, item) {
            images[idx] = item;
        });

        let throttleTimer;

        function lazyLoad() {
            if (throttleTimer) {
                clearTimeout(throttleTimer);
            }

            throttleTimer = setTimeout(function () {
                const scrollTop = $(window).scrollTop();

                for (imageKey in images) {
                    const $img = $(images[imageKey]);

                    if ($img.offset().top < $(window).height() + scrollTop) {
                        $img.attr('src', $img.attr(options.attribute));
                        delete images[imageKey];
                    }
                }

            }, 100);
        }

        document.addEventListener("scroll", lazyLoad);

        lazyLoad();
    };


    $.fn.ObserveInteracted = function (cb) {
        var images = {};

        this.each(function (idx, item) {
            images[idx] = item;
        });

        let throttleTimer;

        function lazyLoad() {
            if (throttleTimer) {
                clearTimeout(throttleTimer);
            }

            throttleTimer = setTimeout(function () {
                const scrollTop = $(window).scrollTop();

                for (imageKey in images) {
                    const $img = $(images[imageKey]);

                    if ($img.offset().top < $(window).height() + scrollTop) {
                        cb(images[imageKey]);
                        delete images[imageKey];
                    }
                }

            }, 100);
        }

        document.addEventListener("scroll", lazyLoad);

        lazyLoad();
    };
}($));

function goToTop() {
    var self = this;
    this.selectorBtn = $("#goToTop-button");
    this.show = function () {
        this.selectorBtn.show();
        $('body').attr('data-show-goToTop', 1);
    }
    this.hide = function () {
        this.selectorBtn.hide();
        $('body').attr('data-show-goToTop', null);
    }
    this.activeEffect = function (x0) {
        x = (x0 < 10) ? x0 * 0.9 : x0 * 0.8;
        if (x < 2) {
            x = 0;
        }
        $(window).scrollTop(x);
        if (x0 != 0) {
            setTimeout(function () {
                self.activeEffect(x);
            }, 50);
        }
    }
    this.selectorBtn.click(function () {
        self.activeEffect($(window).scrollTop());
    });
}

// Init the data and event
(function () {
    var common = function (translateData) {
        var self = this;
        let langSelected = $('#pageSetting').data('lang');
        let tDataSelected = translateData[langSelected];
        this.selectors = {
            quickContactForm: $('footer .footer-quickContact'),
            quickContactName: $('footer .footer-quickContact-name'),
            quickContactEmail: $('footer .footer-quickContact-email'),
            quickContactContent: $('footer .footer-quickContact-content'),
            pageSetting: $('#pageSetting')
        };

        this.isInitPage = false;
        this.initPage = function () {
            if (this.isInitPage == false) {
                this.isInitPage = true;
                /*
                 * Load google analytic
                 */
                if (this.selectors.pageSetting.data('ga-show') == '1') {
                    var gaID = this.selectors.pageSetting.data('ga-id');
                    gaID = gaID.trim();
                    if (gaID != '') {
                        console.log('load GA');
                        $('body').append(''
                            + '<script async src="https://www.googletagmanager.com/gtag/js?id=' + gaID + '"></script>'
                            + '<script>'
                            + '    window.dataLayer = window.dataLayer || [];'
                            + '    function gtag(){dataLayer.push(arguments);}'
                            + '    gtag("js", new Date());'

                            + '    gtag("config", "' + gaID + '");'
                            + '</script>'
                        );
                    }
                }
            }
        };

        this.ajaxUtil = new ajaxCaller();

        this.sendQuestion = function () {
            var name = self.selectors.quickContactName.val();
            var email = self.selectors.quickContactEmail.val();
            var content = self.selectors.quickContactContent.val();
            var fromLink = window.location.href;
            this.ajaxUtil.reset()
                .setUrl('CommonAPI/addContactForm')
                .setMethod('post')
                .setData({
                    "name": name,
                    "email": email,
                    "content": content,
                    "from_link": fromLink,
                })
                .setError(function () {
                    alert(tDataSelected['notification']['sendQuestionFail']);
                })
                .setSuccess(function (data) {
                    self.selectors.quickContactName.val("");
                    self.selectors.quickContactEmail.val("");
                    self.selectors.quickContactContent.val("");
                    addDialog(tDataSelected['common']['menuContact'], tDataSelected['notification']['sendQuestionSuccessful']);
                })
                .ajaxCall();

        };
        this.zoomText = function (zoomIndex) {
            const shrinkText = $('.header-zoomText .shrinkText');
            const enlargeText = $('.header-zoomText .enlargeText');
            const headerCover = $('.header-cover');
            const aiParkingFeatureItem = $('.service-aiParking-feature-item');

            if (zoomIndex == 0) {
                shrinkText.addClass('disabledIcon');
                $('html').css('font-size', '0.875rem');
                headerCover.addClass('textLevel-0').removeClass('textLevel-1 textLevel-2 textLevel-3');
            } else if (zoomIndex == 1) {
                shrinkText.removeClass('disabledIcon');
                enlargeText.removeClass('disabledIcon');
                $('html').css('font-size', '1rem');
                aiParkingFeatureItem.css('height', '300px');
                headerCover.addClass('textLevel-1').removeClass('textLevel-0 textLevel-2 textLevel-3');
            } else if (zoomIndex == 2) {
                shrinkText.removeClass('disabledIcon');
                enlargeText.removeClass('disabledIcon');
                $('html').css('font-size', '1.25rem');
                aiParkingFeatureItem.css('height', '350px');
                headerCover.addClass('textLevel-2').removeClass('textLevel-0 textLevel-1 textLevel-3');
            } else if (zoomIndex == 3) {
                enlargeText.addClass('disabledIcon');
                $('html').css('font-size', '1.5rem');
                aiParkingFeatureItem.css('height', '450px');
                headerCover.addClass('textLevel-3').removeClass('textLevel-0 textLevel-1 textLevel-2');
            }
        }

        this.goToTop = new goToTop();
        // Events
        var zoomIndex = 1;
        $('.header-zoomText .shrinkText').click(function () {
            if (zoomIndex > 0) {
                zoomIndex--;
                self.zoomText(zoomIndex);
            }
        });
        $('.header-zoomText .enlargeText').click(function () {
            if (zoomIndex < 3) {
                zoomIndex++;
                self.zoomText(zoomIndex);
            }
        });

        //translate
        $('.header-lang .translate-icon').click(function () {
            $('.header-lang .lang-area').toggleClass('hide');
        });
        $('.header-lang .header-lang-current').html(langSelected.toUpperCase());

        //menu
        $('.header-menu-box .header-menu-btnshow').click(function () {
            $('.header-menu-btnshow-top').toggleClass('header-menu-btnshow-top-dynamic');
            $('.header-menu-btnshow-bottom').toggleClass('header-menu-btnshow-bottom-dynamic');
            $('.header-menu-btnshow-middle').toggleClass('hide');
            $('.page-cover').toggleClass('active');
        });


        $('#header-infoUserIcon').mouseup(function (e) {
            e.stopPropagation();
        });

        $('#header-infoUserIcon').click(function () {
            $('.header-popupInfoUser').toggleClass('active');

        });

        $('.header-menu-btnshow').mouseup(function (e) {
            e.stopPropagation();
        });

        $('.header-menu-btnshow').click(function () {
            $('.header-menu').toggleClass('active');
        });

        $(document).mouseup(function (e) {
            var popupUser = $(".header-popupInfoUser");
            var popupMenu = $(".header-menu");
            var btnTop = $('.header-menu-btnshow-top');
            var btnMiddle = $('.header-menu-btnshow-middle');
            var btnBottom = $('.header-menu-btnshow-bottom');
            var pageCover = $('.page-cover');
            if (!popupUser.is(e.target) && popupUser.has(e.target).length === 0) {
                popupUser.removeClass('active');
            }

            if (!popupMenu.is(e.target) && popupMenu.has(e.target).length === 0) {
                popupMenu.removeClass('active');
                btnTop.removeClass('header-menu-btnshow-top-dynamic');
                btnBottom.removeClass('header-menu-btnshow-bottom-dynamic');
                btnMiddle.removeClass('hide');
                pageCover.removeClass('active');
            }
        });
        // Fast contact
        if (langSelected == "ko") {
            $('.public-fast-contact .zalo').css({'display': 'none'});
            $('.public-fast-contact .kakaotalk').css({'display': 'inline-block'});
            $('.public-fast-contact .phone').attr('href', 'tel:01057887960');
        } else {
            $('.public-fast-contact .kakaotalk').css({'display': 'none'});
            $('.public-fast-contact .zalo').css({'display': 'inline-block'});
            $('.public-fast-contact .phone').attr('href', 'tel:0903308700');
        }
        this.selectors.quickContactForm.submit(function () {
            self.sendQuestion();
        });
        $(window).scroll(function () {
            if ($(window).scrollTop() > 10) {
                self.initPage();
            }
            if ($(window).scrollTop() > 200) {
                self.goToTop.show();
            } else {
                self.goToTop.hide();
            }
        });

    };
    $(document).ready(function () {
        $('body').on('onload', function () {
            $("body").addClass('onload');
            $("img[data-original]").lazyLoadImages({
                attribute: "data-original"
            });
            getTrans(['common', 'notification'])
                .then(function (result) {
                    new common(result.data);
                })
                .catch(function (e) {
                    console.log(e);
                })
        });
        loadCSS();
    });
})($);
