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

        // Events

        //EDIT SEO
        $('.admin-seo-setting-content-button').on("click", function () {
            let rendered = temp.render("edit-seo-content", "");
            addDialog("EDIT INFORMATION", rendered);
        })

        //ADD SUGGESTED BLOG
        $('.admin-suggBlog-add-content-button').on("click", function () {
            // let rendered = temp.render("add-suggBlog", "");
            // addDialog("ADD BANNER", rendered);
            self.loadMeidaList();
        })
        this.loadMeidaList = function () {
            this.ajaxUtil.reset()
                .setUrl(`${url}/medialist/lang/${langSelected}`)
                .setMethod('get')
                .setContentType('application/json')
                .setError(function () {
                    addDialog('An error has occurred!', 'Please try again later.');
                })
                .setSuccess(function (result) {
                    let rendered = temp.render("add-suggBlog", "");
                    addDialog("ADD INFOMARTION", rendered);
                    let container = $(".form-container");
  
                    $.each(result, function (idx, item) {
                        if (item?.mediaType?.type === "Blog") {
                            let imageSrc = base64ToImgTag(item?.image);

                            let brandHtml = `
                                <div class="option-list">
                                    <div class="option-image">
                                        <img src="${imageSrc}" alt="">
                                    </div>
                                    <div class="option-item">
                                        <p class="client-name">${item?.title}</p>
                                        <span class="clients-type">${item.mediaType?.name}</span>
                                    </div>
                                    <div class="option-checkbox">
                                        <input type="checkbox" data-id="${item?.id}">
                                    </div>
                                </div>
                                           
    
                            `;
                            container.append(brandHtml);
    
                            $(".option-checkbox input").on("change", function () {
                                let technologyId = $(this).data("id");
    
                                if ($(this).is(":checked")) {
                                    if (!$(this).data("submitted")) {
                                        $(this).data("submitted", true);
                                        editSuggBlog(technologyId, $(this));
                                    }
                                }
                            });
                        }

                    });
                })
                .ajaxCall();
        };
        function editSuggBlog(technologyId) {
            let formData = new FormData();
            formData.append("suggBlog", 1);

            $.ajax({
                url: `${url}/medialist/${technologyId}`,
                method: "PUT",
                processData: false,
                contentType: false,
                data: formData,

                error: function (xhr, status, error) {
                    console.error("Fail to add:", xhr.responseText || status || error);
                    addDialog('Fail to add.');
                }
            });
        }



        //ADD SUGGESTEST VIDEO
        $('.admin-suggVideo-add-content-button').on("click", function () {
            self.loadMediaVideo();
        })
        this.loadMediaVideo = function () {
            this.ajaxUtil.reset()
                .setUrl(`${url}/medialist/lang/${langSelected}`)
                .setMethod('get')
                .setContentType('application/json')
                .setError(function () {
                    addDialog('An error has occurred!', 'Please try again later.');
                })
                .setSuccess(function (result) {
                    let rendered = temp.render("add-suggBlog", "");
                    addDialog("ADD INFOMARTION", rendered);
                    let container = $(".form-container");

                    $.each(result, function (idx, item) {
                        if (item?.mediaType?.type === "Video") {
                            let imageSrc = base64ToImgTag(item?.image);

                            let brandHtml = `
                                <div class="option-list">
                                    <div class="option-image">
                                        <img src="${imageSrc}" alt="">
                                    </div>
                                    <div class="option-item">
                                        <p class="client-name">${item?.title}</p>
                                        <span class="clients-type">${item.mediaType?.name}</span>
                                    </div>
                                    <div class="option-checkbox">
                                        <input type="checkbox" data-id="${item?.id}">
                                    </div>
                                </div>
                                           
    
                            `;
                            container.append(brandHtml);
    
                            $(".option-checkbox input").on("change", function () {
                                let technologyId = $(this).data("id");
    
                                if ($(this).is(":checked")) {
                                    if (!$(this).data("submitted")) {
                                        $(this).data("submitted", true);
                                        editSuggVideo(technologyId, $(this));
                                    }
                                }
                            });
                        }
                    });
                })
                .ajaxCall();
        };
        function editSuggVideo(technologyId) {
            let formData = new FormData();
            formData.append("suggVideo", 1);

            $.ajax({
                url: `${url}/medialist/${technologyId}`,
                method: "PUT",
                processData: false,
                contentType: false,
                data: formData,

                error: function (xhr, status, error) {
                    console.error("Fail to add:", xhr.responseText || status || error);
                    addDialog('Fail to add.');
                }
            });
        }

        //ADD HOTSEARCH
        $('.admin-hotSearch-add-content-button').on("click", function () {
            self.loadHotSearch()
        })
        this.loadHotSearch = function () {
            this.ajaxUtil.reset()
                .setUrl(`${url}/medialist/lang/${langSelected}`)
                .setMethod('get')
                .setContentType('application/json')
                .setError(function () {
                    addDialog('An error has occurred!', 'Please try again later.');
                })
                .setSuccess(function (result) {
                    let rendered = temp.render("add-suggBlog", "");
                    addDialog("ADD INFOMARTION", rendered);
                    let container = $(".form-container");

                    $.each(result, function (idx, item) {
                        let imageSrc = base64ToImgTag(item?.image);

                        let brandHtml = `
                            <div class="option-list">
                                <div class="option-image">
                                    <img src="${imageSrc}" alt="">
                                </div>
                                <div class="option-item">
                                    <p class="client-name">${item?.title}</p>
                                    <span class="clients-type">${item.mediaType?.name}</span>
                                </div>
                                <div class="option-checkbox">
                                    <input type="checkbox" data-id="${item?.id}">
                                </div>
                            </div>
                                       

                        `;
                        container.append(brandHtml);

                        $(".option-checkbox input").on("change", function () {
                            let technologyId = $(this).data("id");

                            if ($(this).is(":checked")) {
                                if (!$(this).data("submitted")) {
                                    $(this).data("submitted", true);
                                    editHotSearch(technologyId, $(this));
                                }
                            }
                        });
                    });
                })
                .ajaxCall();
        };
        function editHotSearch(technologyId) {
            let formData = new FormData();
            formData.append("hotSearch", 1);

            $.ajax({
                url: `${url}/medialist/${technologyId}`,
                method: "PUT",
                processData: false,
                contentType: false,
                data: formData,

                error: function (xhr, status, error) {
                    console.error("Fail to add:", xhr.responseText || status || error);
                    addDialog('Fail to add.');
                }
            });
        }

        //ADD DROPDOWN MENU
        $('.admin-dropDown-add-content-button').on("click", function () {
            self.loadDropdown();
        })
        this.loadDropdown = function () {
            this.ajaxUtil.reset()
                .setUrl(`${url}/medialist/lang/${langSelected}`)
                .setMethod('get')
                .setContentType('application/json')
                .setError(function () {
                    addDialog('An error has occurred!', 'Please try again later.');
                })
                .setSuccess(function (result) {
                    let rendered = temp.render("add-dropDown", "");
                    addDialog("EDIT INFOMARTION", rendered);
                    let container = $(".form-container");

                    $.each(result, function (idx, item) {
                        let imageSrc = base64ToImgTag(item?.image);

                        let brandHtml = `
                    <div class="option-list">
                        <div class="option-image">
                            <img src="${imageSrc}" alt="">
                        </div>
                        <div class="option-item">
                            <p class="client-name">${item?.title}</p>
                            <span class="clients-type">${item.mediaType?.name}</span>
                        </div>
                        <div class="option-checkbox">
                            <input type="checkbox" data-id="${item?.id}">
                        </div>
                    </div>    
                `;
                        container.append(brandHtml);

                        $(".btn-save-dropDown").on("click", function (event) {
                            event.preventDefault(); 
            
                            let selectedId = $(".option-checkbox input:checked").data("id");
                            let dropDownMenuValue = $("#section").val(); 
                            if (!selectedId) {
                                addDialog('Error', 'Please select a media.');
                                return;
                            }
            
                            editDropdown(selectedId, dropDownMenuValue);
                        });
                    });
                })
                .ajaxCall();
        };
        function editDropdown(technologyId, dropDownMenuValue) {
            let formData = new FormData();
            formData.append("dropDownMenu", dropDownMenuValue);

            $.ajax({
                url: `${url}/medialist/${technologyId}`,
                method: "PUT",
                processData: false,
                contentType: false,
                data: formData,
                success: function () {
                    location.reload();
                },
                error: function (xhr, status, error) {
                    console.error("Fail to add:", xhr.responseText || status || error);
                    addDialog('Fail to add.');
                }
            });
        }



    };
    $(document).ready(function () {
        new dashboard();
    });
})($);

///////GET API SUGGESTED BLOG///////////////
//Get 
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/medialist/lang/${langSelected}`)
        .then(response => response.json())
        .then(data => {
            const tableBody = document.getElementById("suggBlog-list");
            tableBody.innerHTML = "";
            const filteredData = data.filter(tech => tech.suggBlog === true);

            filteredData.forEach((tech, index) => {
                const suggBlog = tech.suggBlog ? `<span class="suggestSection sugg-blog">Sugg blog</span>` : "";
                const suggVideo = tech.suggVideo ? `<span class="suggestSection sugg-video">Sugg video</span>` : "";
                const hotText = tech.hotSearch ? `<span class="suggestSection hot-text">Hot Search</span>` : "";

                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>${tech.title}</td>
                    <td>${tech.mediaType.name}</td>
                    <td> ${suggBlog} ${suggVideo} ${hotText}</td>
                    <td>
                        <p class="delete-btn fa fa-trash" onclick="deleteSuggBlog(${tech.id})"></p>
                    </td>

               
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error fetching data:", error));
});
// "Delete"
async function deleteSuggBlog(id) {
    const formData = new FormData();
    formData.append("suggBlog", 0);
    try {
        const response = await fetch(`${url}/medialist/${id}`, {
            method: 'PUT',
            body: formData
        });

        if (response.ok) {
            alert(' Information saved successfully!');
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



//////////////// GET API SUGGESTED VIDEO ///////////////////////
var section_technology = 1;
//Get infomartion
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/medialist/lang/${langSelected}`)
        .then(response => response.json())
        .then(data => {
            const tableBody = document.getElementById("suggVideo-list");
            tableBody.innerHTML = "";
            const filteredData = data.filter(tech => tech.suggVideo === true) ;

            filteredData.forEach((tech, index) => {
                const suggBlog = tech.suggBlog ? `<span class="suggestSection sugg-blog">Sugg blog</span>` : "";
                const suggVideo = tech.suggVideo ? `<span class="suggestSection sugg-video">Sugg video</span>` : "";
                const hotText = tech.hotSearch ? `<span class="suggestSection hot-text">Hot Search</span>` : "";

                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>${tech.title}</td>
                    <td>${tech.mediaType.name}</td>
                    <td>${suggVideo} ${suggBlog}  ${hotText}</td>
                    <td>
                        <p class="delete-btn fa fa-trash" onclick="deleteSuggVideo(${tech.id})"></p>
                    </td>

               
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error fetching data:", error));
});

//delete
async function deleteSuggVideo(id) {
    const formData = new FormData();
    formData.append("suggVideo", 0);
    try {
        const response = await fetch(`${url}/medialist/${id}`, {
            method: 'PUT',
            body: formData
        });

        if (response.ok) {
            alert('Information saved successfully!');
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

//////////////// GET API HOT SEARCH ///////////////////////
//Get infomartion
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/medialist/lang/${langSelected}`)
        .then(response => response.json())
        .then(data => {
            const tableBody = document.getElementById("hotSearch-list");
            tableBody.innerHTML = "";
            const filteredData = data.filter(tech => tech.hotSearch === true);

            filteredData.forEach((tech, index) => {
                const suggBlog = tech.suggBlog ? `<span class="suggestSection sugg-blog">Sugg blog</span>` : "";
                const suggVideo = tech.suggVideo ? `<span class="suggestSection sugg-video">Sugg video</span>` : "";
                const hotText = tech.hotSearch ? `<span class="suggestSection hot-text">Hot Search</span>` : "";

                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>${tech.title}</td>
                    <td>${tech.mediaType.name}</td>
                    <td>${hotText} ${suggVideo} ${suggBlog}  </td>
                    <td>
                        <p class="delete-btn fa fa-trash" onclick="deleteHotSearch(${tech.id})"></p>
                    </td>

               
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error fetching data:", error));
});

//delete
async function deleteHotSearch(id) {
    const formData = new FormData();
    formData.append("hotSearch", 0);
    try {
        const response = await fetch(`${url}/medialist/${id}`, {
            method: 'PUT',
            body: formData
        });

        if (response.ok) {
            alert('Information saved successfully!');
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

//////////////// GET API DROPDOWN ///////////////////////
//Get infomartion
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/medialist/lang/${langSelected}`)
        .then(response => response.json())
        .then(data => {
            const tableBody = document.getElementById("dropDown-list");
            tableBody.innerHTML = "";
            const filteredData = data.filter(tech => tech.dropDownMenu != null);
            filteredData.forEach((tech, index) => {
                const product = tech.dropDownMenu === "product" ? `<span class="suggestSection sugg-blog">R&D Product</span>` : "";
                const service = tech.dropDownMenu === "service" ? `<span class="suggestSection sugg-video">Solution & Service</span>` : "";
                const news = tech.dropDownMenu === "news" ? `<span class="suggestSection hot-text">News</span>` : "";

                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>${tech.title}</td>
                    <td>${tech.mediaType.name}</td>
                    <td>${product} ${service} ${news}  </td>
                    <td>
                        <p class="delete-btn fa fa-trash" onclick="deleteDropdown(${tech.id})"></p>
                    </td>

               
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error fetching data:", error));
});
//delete
async function deleteDropdown(id) {
    const formData = new FormData();
    formData.append("dropDownMenu", "");
    try {
        const response = await fetch(`${url}/medialist/${id}`, {
            method: 'PUT',
            body: formData
        });

        if (response.ok) {
            alert('Information saved successfully!');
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



var acc = document.getElementsByClassName("accordion");
var i;

for (i = 0; i < acc.length; i++) {
    acc[i].addEventListener("click", function () {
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



