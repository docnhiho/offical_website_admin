var url = "http://localhost:8080";
var langSelected = $('#pageSetting').data('lang');

(function ($) {
    var dashboard = function () {
        var self = this;
        var temp = new templateUtil();

        this.selector = {
            statisticTotalAccess: $('.admin-dashboard-sumary-number.total-access'),
            statisticTotalUser: $('.admin-dashboard-sumary-number.total-user'),
            statisticTotalContact: $('.admin-dashboard-sumary-number.total-contact'),
            listNewUser: $('#admin-dashboard-new-user-list'),
            listOnlineUser: $('#admin-dashboard-online-user-list'),
        };

        this.templates = {
            newUserItem: 'admin-dashboard-template-user-new',
            onlineUserItem: 'admin-dashboard-template-user-online'
        };

        this.templateUtil = new templateUtil();
        this.ajaxUtil = new ajaxCaller();
        this.timeUtil = new timeUtil();

        this.loadStatistic = function () {
            this.ajaxUtil.reset()
                .setUrl('AdminDashboardAPI/statistic')
                .setMethod('get')
                .setError(function () {
                    addDialog('An error has occurred!', 'Please try again later.');
                })
                .setSuccess(function (rawResult) {
                    result = JSON.parse(rawResult);
                    self.onLoadStatistic(result);
                })
                .ajaxCall();
        };

        this.onLoadStatistic = function (result) {
            if (result.status == 'OK') {
                this.selector.statisticTotalAccess.text(result.data.total_access);
                this.selector.statisticTotalUser.text(result.data.total_user);
                this.selector.statisticTotalContact.text(result.data.total_contact);
            }
        };

        this.loadNewUser = function () {
            this.ajaxUtil.reset()
                .setUrl('AdminDashboardAPI/newUser')
                .setMethod('get')
                .setError(function () {
                    addDialog('An error has occurred!', 'Please try again later.');
                })
                .setSuccess(function (rawResult) {
                    result = JSON.parse(rawResult);
                    self.onLoadNewUser(result);
                })
                .ajaxCall();
        };

        this.onLoadNewUser = function (result) {
            if (result.status == 'NG') {
                this.selector.listNewUser.text(result.msg);
            } else if (result.data.length == 0) {
                this.selector.listNewUser.text('Empty list');
            } else {
                this.selector.listNewUser.html("");
                result.data.forEach(function (item, idx) {
                    var timeCreateInfo = '--';
                    var dateCreateInfo = '--';

                    if (item.m_time_create != null) {
                        var timeCreate = self.timeUtil.toLocal(item.m_time_create * 1000);
                        dateCreateInfo = self.timeUtil.getInfoFromDate(timeCreate).dateString;
                    }
                    var str = self.templateUtil.render(self.templates.newUserItem, {
                        'avatar': item.r_avatar.small,
                        'name': item.m_name,
                        'register-date': dateCreateInfo
                    });
                    self.selector.listNewUser.append(str);
                });
                this.selector.listNewUser.find('img.lazyload').lazyLoadImages();
            }
        };

        this.loadOnlineUser = function () {
            this.ajaxUtil.reset()
                .setUrl('AdminDashboardAPI/onlineUser')
                .setMethod('get')
                .setError(function () {
                    addDialog('An error has occurred!', 'Please try again later.');
                })
                .setSuccess(function (rawResult) {
                    result = JSON.parse(rawResult);
                    self.onLoadOnlineUser(result);
                })
                .ajaxCall();
        };

        this.onLoadOnlineUser = function (result) {
            if (result.status == 'NG') {
                this.selector.listOnlineUser.text(result.msg);
            } else if (result.data.length == 0) {
                this.selector.listOnlineUser.text('Empty list');
            } else {
                this.selector.listOnlineUser.html("");
                result.data.forEach(function (item, idx) {
                    var timeOnlineInfo = '--';
                    if (item.m_time_online != null) {
                        var timeOnline = self.timeUtil.toLocal(item.m_time_online * 1000);
                        timeOnlineInfo = self.timeUtil.getInfoFromDate(timeOnline).timeago;
                    }
                    var str = self.templateUtil.render(self.templates.onlineUserItem, {
                        'avatar': item.r_avatar.small,
                        'name': item.m_name,
                        'online-time': timeOnlineInfo
                    });
                    self.selector.listOnlineUser.append(str);
                });
                this.selector.listOnlineUser.find('img.lazyload').lazyLoadImages();
            }
        };
        this.loadStatistic();
        this.loadNewUser();
        this.loadOnlineUser();

        /////////////////////////////////////////////
        // Events
        //ADD NEW
        $('.admin-banner-edit-content-button').on("click", function () {
            let rendered = temp.render("edit-infomation", "");
            addDialog("ADD NEW", rendered);
        })
     
    };
    $(document).ready(function () {
        new dashboard();
    });
})($);
var section_Cta = 44;
//Get infomartion
var CtaID = null; 
document.addEventListener("DOMContentLoaded", function () {
    
    fetch(`${url}/section/search?pageId=5&lang=${langSelected}`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.id != null);
                if (found) {
                    document.querySelector(".headline .headline").textContent = found.headLine || "N/A";
                    document.querySelector(".sub .subheadline").textContent = found.subHeadline || "N/A";
                    document.querySelector(".content-info-description .descriptionmenu").textContent = found.description || "N/A";
                   
                    CtaID = found.id;
                    document.dispatchEvent(new CustomEvent("CtaIDUpdated", { detail: CtaID }));
                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
});

//Get Id
document.addEventListener("CtaIDUpdated", (event) => {
    CtaID = event.detail;
});
//EDIT CTA BANNER
async function submitForm() {
    console.log(CtaID)
    const headline = document.getElementById('headlineCta').value.trim() ;
    const subheadline = document.getElementById('subheadlineCta').value.trim();
    const description = document.getElementById('descriptionCta').value.trim();
    const image = document.getElementById('imageCover');

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadline", subheadline);
    formData.append("description", description);


    if (image.files.length > 0) {
        formData.append("image", image.files[0]);
    }
    try {
        const response = await fetch(`${url}/section/${CtaID}`, {
            method: 'PUT',
            body: formData
        });

        if (response.ok) {
            alert('Cta banner information saved successfully!');
            location.reload();
        } else {
            let errorData;
            try {
                errorData = await response.json();
                console.error('Error data:', errorData);
                alert(`Failed to save. Server error: ${response.status} - ${errorData.message || response.statusText}`);
            } catch (err) {
                alert(`Failed to save. Server returned: ${response.status} - ${response.statusText}`);
            }
        }
    } catch (error) {
        console.error('Error:', error);
        alert('There was an error with the request.');
    }
}











