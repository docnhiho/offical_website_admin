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
            } else if (result.data.length == 0){
                this.selector.listNewUser.text('Empty list');
            } else {
                this.selector.listNewUser.html("");
                result.data.forEach(function (item, idx) {
                    var timeCreateInfo = '--';
                    var dateCreateInfo = '--';
                    
                    if (item.m_time_create != null){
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
            } else if (result.data.length == 0){
                this.selector.listOnlineUser.text('Empty list');
            } else {
                this.selector.listOnlineUser.html("");
                result.data.forEach(function (item, idx) {
                    var timeOnlineInfo = '--';
                    if (item.m_time_online != null){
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

        // Events

        //EDIT SEO
        $('.admin-seo-setting-content-button').on("click", function(){
            let rendered = temp.render("edit-seo-content", "");
            addDialog("EDIT INFORMATION", rendered);
        })

        //ADD BANNER
        $('.admin-banner-add-content-button').on("click", function(){
            let rendered = temp.render("add-new-banner", "");
            addDialog("EDIT BANNER", rendered);
        })

    };
    $(document).ready(function () {
        new dashboard();
    });
})($);

var acc = document.getElementsByClassName("accordion");
var i;

for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {
    this.classList.toggle("active");
    var panel = this.nextElementSibling;
    var arrowIcon = this.querySelector(".arrow-img");

    if (panel.style.maxHeight) {
      panel.style.maxHeight = null;
      panel.classList.remove("open"); 
      arrowIcon.classList.remove("rotate");
    } else {
      panel.style.maxHeight = panel.scrollHeight + "px";
      panel.classList.add("open"); 
      arrowIcon.classList.add("rotate");
    } 
  });
}

// function openForm() {
//     document.getElementById("popupOverlay").style.display = "flex";
//     document.getElementById("myForm").style.display = "block";
//   }
  
//   function closeForm() {
//     document.getElementById("popupOverlay").style.display = "none";
//     document.getElementById("myForm").style.display = "none";
//   }
  
//   // Đóng popup khi nhấn ra ngoài
//   window.addEventListener("click", function(event) {
//     var popupOverlay = document.getElementById("popupOverlay");
//     var popupForm = document.getElementById("myForm");
  
//     if (event.target === popupOverlay) {
//       closeForm();
//     }
//   });

