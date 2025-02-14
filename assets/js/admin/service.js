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

        //EDIT SEO
        $('.admin-seo-setting-content-button').on("click", function () {
            let rendered = temp.render("edit-seo-content", "");
            addDialog("EDIT INFORMATION", rendered);
        })

        //ADD BANNER
        $('.admin-banner-add-content-button').on("click", function () {
            let rendered = temp.render("add-new-banner", "");
            addDialog("EDIT BANNER", rendered);
        })

        //ADD INTRODUCTION
        $('.admin-introduction-add-content-button').on("click", function () {
            let rendered = temp.render("add-new-introduction", "");
            addDialog("ADD INTRODUCTION", rendered);
        })

        //ADD DOCUMENT BANNER
        $('.admin-documentbanner-add-content-button').on("click", function () {
            let rendered = temp.render("add-new-documentbanner", "");
            addDialog("ADD DOCUMENT BANNER", rendered);
        })

        //ADD KEY FEATURE
        $('.admin-feauture-add-content-button').on("click", function () {
            let rendered = temp.render("add-feauture", "");
            addDialog("ADD HISTORY", rendered);
        })

        //ADD HISTORY
        $('.admin-history-add-content-button').on("click", function () {
            let rendered = temp.render("add-new-history", "");
            addDialog("ADD HISTORY", rendered);
        })

        //ADD LIVI LIFE
        $('.admin-life-add-content-button').on("click", function () {
            let rendered = temp.render("add-new-life", "");
            addDialog("ADD HISTORY", rendered);
        })

    };
    $(document).ready(function () {
        new dashboard();
    });
})($);





document.addEventListener("DOMContentLoaded", function () {
    const fileInput = document.getElementById("icon_display");
    const fileNameSpan = document.getElementById("fileName");
    const uploadBox = document.querySelector(".upload-box");

    uploadBox.addEventListener("click", function () {
        fileInput.click();
    });

    fileInput.addEventListener("change", function () {
        if (fileInput.files.length > 0) {
            fileNameSpan.textContent = fileInput.files[0].name;
        } else {
            fileNameSpan.textContent = "";
        }
    });
});

var url = "http://localhost:8080";
var section_id = 36;
var seo_id = 4;

//DATASET//
const serviceName = localStorage.getItem("selectedService");
const serviceNameId = Number(localStorage.getItem("selectedServiceId"));
const serviceCategory = localStorage.getItem("selectedServiceCategory");

if (serviceName) {
    document.getElementById("service-title-name1").textContent = serviceName;
}

if (serviceCategory) {
    document.getElementById("service-title-category").textContent = serviceCategory;
    // localStorage.removeItem("selectedService");
}

//////////////// GET API SEO///////////////////////
//get SEO
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/ceosetting`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.serviceListing?.id === serviceNameId);
                if (found) {
                    document.querySelector(".SEOSettingTitle").textContent = found.titleTag || "N/A";
                    document.querySelector(".SEOSettingSlug").textContent = found.slug || "N/A";
                    document.querySelector(".SEOSettingDescription").textContent = found.description || "N/A";
                    document.querySelector(".seoimg img").src = `../../../../assets/img/page/home/${found.image}`;
                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
});
// document.addEventListener("DOMContentLoaded", function () {
//     fetch(`${url}/ceosetting/`)
//         .then(response => response.json())
//         .then(data => {
//             if (data) {
//                 if (data.image) {
//                     document.querySelector(".admin-seo-setting-image img").src = data.image;
//                 }
//                 if (data.titleTag) {
//                     document.querySelector(".titleTag").innerText = data.titleTag;
//                 }
//                 if (data.slug) {
//                     document.querySelector(".slug").innerText = data.slug;
//                 }
//                 if (data.description) {
//                     document.querySelector(".description").innerText = data.description;
//                 }
//             }
//         })
//         .catch(error => console.error("Lỗi khi gọi API:", error));
// });

//get SEO data in form
document.addEventListener("DOMContentLoaded", function () {
    const addBtn = document.getElementById("add-btn-seo");

    // Call API when press "Update SEO"
    addBtn.addEventListener("click", function () {
        fetch(`${url}/ceosetting/${seo_id}`)
            .then(response => response.json())
            .then(data => {
                if (data) {
                    document.getElementById("slug").value = data.slug || "";
                    document.getElementById("titleTag").value = data.titleTag || "";
                    document.getElementById("description").value = data.description || "";
                }
            })
            .catch(error => console.error("Lỗi khi gọi API GET:", error));
    });
});





//////////////// GET API ///////////////////////

///////GET API HERO BANNER
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/banner`)
        .then(response => response.json()) // Chuyển dữ liệu API thành JSON
        .then(data => {
            const tableBody = document.getElementById("hero-banner-list");
            tableBody.innerHTML = "";
            const filteredData = data.filter(item => item.session && item.session.id === 36 && item.serviceListing.id === serviceNameId);

            filteredData.forEach((tech, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>Banner ${index + 1}</td>
                    <td>${tech.headLine}</td>
                    <td>${tech.subHeadline}</td>
                    <td>
                        <p class="delete-btn fa fa-trash" onclick="deleteBanner(${tech.id})"></p>
                    </td>

               
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error fetching data:", error));
});

// "Delete"
function deleteBanner(id) {
    if (confirm("Are you sure you want to delete this Banner?")) {
        fetch(`${url}/banner/${id}`, { method: "DELETE" })
            .then(response => {
                if (response.ok) {
                    alert("Deleted successfully!");
                    location.reload();
                } else {
                    alert("Failed to delete.");
                }
            })
            .catch(error => console.error("Error deleting data:", error));
    }
}

//ADD NEW BANNER
async function submitFormBanner() {
    const headline = document.getElementById('headLinebanner').value.trim() || '';
    const subHeadline = document.getElementById('subHeadline').value.trim();
    const fileInput = document.getElementById('fileInput');
    const lang = "en";
    const buttonText = null;
    const Link = null;
    const ServiceListing_ID = serviceNameId;
    const Technology_ID = " ";



    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadline", subHeadline);
    formData.append("buttonText", buttonText);
    formData.append("Lang", lang);
    formData.append("Link", Link);
    formData.append("ServiceListing_ID", ServiceListing_ID);
    formData.append("Technology_ID", Technology_ID);



    if (fileInput.files.length > 0) {
        formData.append("image", fileInput.files[0]);
    }

    try {
        const response = await fetch(`${url}/banner/36`, {
            method: 'POST',
            body: formData
        });

        if (response.ok) {
            alert('Banner information saved successfully!');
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


//////////////////////DROPDOWN MENU DISPLAY//////////////////////////
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/servicelisting`)
        .then(response => response.json()) // Chuyển dữ liệu API thành JSON
        .then(data => {
            const service = data.find(item => item.id === serviceNameId);

            if (service) {
                // Lấy phần tử category, name, thumbnail, menu
                const categoryElement = document.querySelector(".headline .content-text");
                const nameElement = document.querySelector(".sub .content-text");
                const thumbnailElement = document.querySelectorAll(".content-info-description .content-text")[0];
                const menuElement = document.querySelectorAll(".content-info-description .content-text")[1];

                // Cập nhật nội dung
                categoryElement.textContent = service.serviceCategory?.name || "N/A";
                nameElement.textContent = service.name || "N/A";
                thumbnailElement.textContent = serviceName + "-thumbnail.png";
                menuElement.textContent = service.menu || "N/A";
            } else {
                console.error("Không tìm thấy serviceListing có id = 1");
            }
        })
        .catch(error => console.error("Lỗi khi gọi API serviceListing:", error));
});

//////////////////////INTRODUCTION//////////////////////////
//Get infomartion
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/serviceinfo`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.serviceListing?.id === serviceNameId && item.name === "Introduction");
                if (found) {
                    document.querySelector(".headline .introduction").textContent = found.headline || "N/A";
                    document.querySelector(".sub .introduction").textContent = found.subheadline || "N/A";
                    document.querySelector(".content-info-description .introduction").textContent = found.description || "N/A";
                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
});

//get data
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/serviceintroduction`)
        .then(response => response.json())
        .then(data => {
            const tableBody = document.getElementById("introduction-list");
            tableBody.innerHTML = "";
            const filteredData = data.filter(item => item.serviceListing.id === serviceNameId);

            filteredData.forEach((intro, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>location${index + 1}.png</td>
                    <td>${intro.headline}</td>
                    <td>
                        <p class="delete-btn fa fa-trash" onclick="deleteIntro(${intro.id})"></p>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error fetching data:", error));
});


// "Delete"
function deleteIntro(id) {
    if (confirm("Are you sure you want to delete this technology?")) {
        fetch(`${url}/serviceintroduction/${id}`, { method: "DELETE" })
            .then(response => {
                if (response.ok) {
                    alert("Deleted successfully!");
                    location.reload();
                } else {
                    alert("Failed to delete.");
                }
            })
            .catch(error => console.error("Error deleting data:", error));
    }
}


//ADD NEW INTRODUCTION
async function submitFormIntroduction() {
    const headline = document.getElementById('headlineIntro').value.trim();
    const description = document.getElementById('descriptionIntro').value.trim();
    const fileInput = document.getElementById('imageIntro');
    const lang = "en";
    const ServiceListing_ID = serviceNameId;


    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("description", description);
    formData.append("lang", lang);
    formData.append("ServiceListing_ID", ServiceListing_ID);

    if (fileInput.files.length > 0) {
        formData.append("icon_display", fileInput.files[0]);
    }
    try {
        const response = await fetch(`${url}/serviceintroduction/16`, {
            method: 'POST',
            body: formData
        });

        if (response.ok) {
            alert('Banner information saved successfully!');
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

//////////////////////DOCUMENT BANNER//////////////////////////
//Get infomartion
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/serviceinfo`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.serviceListing?.id === serviceNameId && item.name === "Document Banner");
                if (found) {
                    document.querySelector(".headline .bannerdoc").textContent = found.headline || "N/A";
                    document.querySelector(".sub .bannerdoc").textContent = found.subheadline || "N/A";
                    document.querySelector(".content-info-description .bannerdoc1").textContent = found.image || "N/A";
                    document.querySelector(".content-info-description .bannerdoc").textContent = found.description || "N/A";
                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
});

//Get data
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/documentbanner`)
        .then(response => response.json()) // Chuyển dữ liệu API thành JSON
        .then(data => {
            const tableBody = document.getElementById("document-list");
            tableBody.innerHTML = "";
            const filteredData = data.filter(item => item.session && item.session.id === 17 && item.serviceListing.id === serviceNameId);

            filteredData.forEach((documentBanner, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>${documentBanner.language}</td>
                    <td>${documentBanner.attachement}</td>
                    <td>
                        <p class="delete-btn fa fa-trash" onclick="deleteDocument(${document.id})"></p>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error fetching data:", error));
});
// "Delete"
function deleteDocument(id) {
    if (confirm("Are you sure you want to delete this history envent?")) {
        fetch(`${url}/documentbanner/${id}`, { method: "DELETE" })
            .then(response => {
                if (response.ok) {
                    alert("Deleted successfully!");
                    location.reload();
                } else {
                    alert("Failed to delete.");
                }
            })
            .catch(error => console.error("Error deleting data:", error));
    }
}
//ADD NEW DOCUMENT
async function submitFormAttachement() {
    const language = document.getElementById('langDoc').value.trim();
    const fileInput = document.getElementById('fileDoc');
    const ServiceListing_ID = serviceNameId;


    const formData = new FormData();
    formData.append("language", language);
    formData.append("ServiceListing_ID", ServiceListing_ID);

    if (fileInput.files.length > 0) {
        formData.append("file", fileInput.files[0]);
    }
    try {
        const response = await fetch(`${url}/documentbanner/17`, {
            method: 'POST',
            body: formData
        });

        if (response.ok) {
            alert('Banner information saved successfully!');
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

//////////////////////KEY FEATURE//////////////////////////
//Get infomartion
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/serviceinfo`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.serviceListing?.id === serviceNameId && item.name === "Key features");
                if (found) {
                    document.querySelector(".headline .keyfeature").textContent = found.headline || "N/A";
                    document.querySelector(".sub .keyfeature").textContent = found.subheadline || "N/A";
                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
});
//Get data
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/servicekeyfeatures`)
        .then(response => response.json()) // Chuyển dữ liệu API thành JSON
        .then(data => {
            const tableBody = document.getElementById("feature-list");
            tableBody.innerHTML = "";
            const filteredData = data.filter(item => item.serviceListing?.id === serviceNameId);

            filteredData.forEach((keyFeature, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>key-feature${index + 1}.png</td>
                    <td>${keyFeature.name}</td>
                    <td><a href="${keyFeature.link}"></a>${keyFeature.link}</td>
                    <td>
                        <p class="delete-btn fa fa-trash" onclick="deleteKeyFeature(${keyFeature.id})"></p>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error fetching data:", error));
});
// "Delete"
function deleteKeyFeature(id) {
    if (confirm("Are you sure you want to delete this livi media?")) {
        fetch(`${url}/servicekeyfeatures/${id}`, { method: "DELETE" })
            .then(response => {
                if (response.ok) {
                    alert("Deleted successfully!");
                    location.reload();
                } else {
                    alert("Failed to delete.");
                }
            })
            .catch(error => console.error("Error deleting data:", error));
    }
}
//ADD NEW KEY FEATURE
async function submitFormKeyFeature() {
    const fileInput = document.getElementById('imageKeyFeature');
    const headline = document.getElementById('headlineKeyFeature').value.trim() || '';
    const description = document.getElementById('descriptionKeyFeature').value.trim();
    const link = document.getElementById('btnLink').value.trim();
    const btnText = document.getElementById('btnText').value.trim();
    const lang = "en";
    const ServiceListing_ID = serviceNameId;

    const formData = new FormData();
    formData.append("name", headline);
    formData.append("description", description);
    formData.append("lang", lang);
    formData.append("link", link);
    formData.append("ButtonText", btnText);
    formData.append("ServiceListing_ID", ServiceListing_ID);

    if (fileInput.files.length > 0) {
        formData.append("Thumbnail", fileInput.files[0]);
    }
    try {
        const response = await fetch(`${url}/servicekeyfeatures/19`, {
            method: 'POST',
            body: formData
        });

        if (response.ok) {
            alert('Banner information saved successfully!');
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

//////////////////////BRAND//////////////////////////
//Get infomartion
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/serviceinfo`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.serviceListing?.id === serviceNameId && item.name === "Brand");
                if (found) {
                    document.querySelector(".headline .brand").textContent = found.headline || "N/A";
                    document.querySelector(".sub .brand").textContent = found.subheadline || "N/A";
                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
});

//////////////////////CTA BANNER//////////////////////////
//Get infomartion
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/serviceinfo`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.serviceListing?.id === serviceNameId && item.name === "CTA Banner");
                if (found) {
                    document.querySelector(".headline .ctabanner").textContent = found.headline || "N/A";
                    document.querySelector(".sub .ctabanner").textContent = found.subheadline || "N/A";
                    document.querySelector(".content-info-description .ctabannerr1").textContent = found.image || "N/A";
                    document.querySelector(".content-info-description .ctabannerr").textContent = found.description || "N/A";
                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
});

//////////////////////RELATE NEW//////////////////////////
//Get infomartion
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/serviceinfo`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.serviceListing?.id === serviceNameId && item.name === "New");
                if (found) {
                    document.querySelector(".headline .relatenew").textContent = found.headline || "N/A";
                    document.querySelector(".sub .relatenew").textContent = found.subheadline || "N/A";
                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
});


//ACCORDION//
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




