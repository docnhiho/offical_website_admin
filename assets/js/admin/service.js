var url = "http://localhost:8080";
let langSelected = $('#pageSetting').data('lang');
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
            addDialog("ADD KEY FEATURE", rendered);
        })

        //ADD BRAND
        $('.admin-brand-add-content-button').on("click", function () {
            // let rendered = temp.render("add-brand", "");
            // addDialog("ADD BRAND ", rendered);
            self.loadClientBrands();
        })
        this.loadClientBrands = function () {
            this.ajaxUtil.reset()
                .setUrl(`${url}/clientbrandlist`)
                .setMethod('get')
                .setContentType('application/json')
                .setError(function () {
                    addDialog('An error has occurred!', 'Please try again later.');
                })
                .setSuccess(function (result) {
                    // console.log(result)
                    let rendered = temp.render("add-brand", "");
                    addDialog("ADD BRAND ", rendered);
                    let container = $(".form-container");
                    // container.empty();


                    $.each(result, function (idx, item) {
                        let imageSrc = base64ToImgTag(item?.image);
                        let brandHtml = `
                            <div class="option-list">
                                <div class="option-image">
                                    <img src="${imageSrc}" alt=""></img>                                 </div>
                                <div class="option-item">
                                    <p class="client-name">${item?.name}</p>
                                    <span class="clients-type">${item.clientBrandType?.name}</span>
                                </div>
                                <div class="option-checkbox">
                                    <input type="checkbox" data-id="${item?.id}">
                                </div>
                            </div>
                                       

                        `;
                        container.append(brandHtml);

                        $(".option-checkbox input").on("change", function () {
                            let clientBrandId = $(this).data("id");

                            if ($(this).is(":checked")) {
                                if (!$(this).data("submitted")) {
                                    $(this).data("submitted", true);
                                    sendTechBrand(clientBrandId, $(this));
                                }
                            }
                        });
                    });
                })
                .ajaxCall();
        };
        function sendTechBrand(clientBrandId) {
            let data = {
                "serviceListing": { "id": serviceNameId },
                "clientBrandList": { "id": clientBrandId }
            };

            $.ajax({
                url: `${url}/servicebrand`,
                method: "POST",
                contentType: "application/json",
                data: JSON.stringify(data),
                success: function (response) {
                    console.log("ServiceBrand added:", response);
                },
                error: function () {
                    addDialog('Error', 'Failed to add TechBrand.');
                }
            });
        }


        //ADD RELATED NEW
        $('.admin-relatenew-add-content-button').on("click", function () {
            // let rendered = temp.render("add-relate-new", "");
            // addDialog("ADD RELATED NEW", rendered);
            self.loadMedialist();
        })
        this.loadMedialist = function () {
            this.ajaxUtil.reset()
                .setUrl(`${url}/medialist/lang/${langSelected}`)
                .setMethod('get')
                .setContentType('application/json')
                .setError(function () {
                    addDialog('An error has occurred!', 'Please try again later.');
                })
                .setSuccess(function (result) {
                    console.log(result)
                    let rendered = temp.render("add-relate-new", "");
                    addDialog("ADD RELATED NEW", rendered);
                    let container = $(".form-container");
                    container.empty();

                    $.each(result, function (idx, item) {
                        let imageSrc = base64ToImgTag(item.image);
                        let brandHtml = `
                            <div class="option-list">
                                <div class="option-image">
                                    <img src="${imageSrc}" alt="">
                                </div>
                                <div class="option-item">
                                    <p class="client-name">${item?.title}</p>
                                    <span class="clients-type">${item.mediaType?.name}</span>
                                </div>
                                <div class="checkbox-media">
                                    <input type="checkbox" data-id="${item?.id}">
                                </div>
                            </div>
                        `;
                        container.append(brandHtml);

                        $(".checkbox-media input").on("change", function () {
                            let mediaId = $(this).data("id");

                            if ($(this).is(":checked")) {
                                if (!$(this).data("submitted")) {
                                    $(this).data("submitted", true);
                                    sendMedia(mediaId, $(this));
                                }
                            }
                        });
                    });
                })
                .ajaxCall();
        };
        function sendMedia(mediaId) {
            let data = {
                "serviceListing": { "id": serviceNameId },
                "mediaList": { "id": mediaId }
            };

            $.ajax({
                url: `${url}/servicerelatednew`,
                method: "POST",
                contentType: "application/json",
                data: JSON.stringify(data),
                success: function (response) {
                    console.log("Media added:", response);
                },
                error: function () {
                    addDialog('Error', 'Failed to add related new.');
                }
            });
        }


        //EDIT DROPDOWN MENU
        $('.admin-menu-add-content-button').on("click", function () {
            // let rendered = temp.render("edit-menu", "");
            // addDialog("EDIT INFORMATION", rendered);
            self.loadCategory()
        })
        this.loadCategory = function () {
            this.ajaxUtil.reset()
                .setUrl(`${url}/servicecategory/lang/${langSelected}`)
                .setMethod('get')
                .setContentType('application/json')
                .setError(function () {
                    addDialog('An error has occurred!', 'Please try again later.');
                })
                .setSuccess(function (result) {
                    let rendered = temp.render("edit-menu", "");
                    addDialog("EDIT INFORMATION", rendered);
                    console.log(result)
                    $.each(result, function (idx, item) {
                        $("#serviceForm #categoryMenu").append('<option value="' + item.id + '">' + item.name + '</option>');
                    })
                })
                .ajaxCall();
        };

        //EDIT INTRODUCTION
        $('.admin-introduction-edit-content-button').on ("click", function () {
            let rendered = temp.render("edit-introduction", "");
            addDialog("EDIT INTRODUCTION", rendered);
        })

        //EDIT DOCUMENT BANNER
        $('.admin-documentbanner-edit-content-button').on("click", function () {
            let rendered = temp.render("edit-documentbanner", "");
            addDialog("EDIT DOCUMENT BANNER", rendered);
        })

        //EDIT KEY FEATURE
        $('.admin-feauture-edit-content-button').on("click", function () {
            let rendered = temp.render("edit-feauture", "");
            addDialog("EDIT KEY FEATURE", rendered);
        })

        //EDIT BRAND
        $('.admin-brand-edit-content-button').on("click", function () {
            let rendered = temp.render("edit-brand", "");
            addDialog("EDIT BRAND", rendered);
        })

        //EDIT CTA BANNER
        $('.admin-ctabanner-edit-content-button').on("click", function () {
            let rendered = temp.render("edit-ctabanner", "");
            addDialog("EDIT CTA BANNER", rendered);
        })

        //EDIT RELATED NEW
        $('.admin-relatednew-edit-content-button').on("click", function () {
            let rendered = temp.render("edit-relatednew", "");
            addDialog("EDIT RELATED NEW", rendered);
        })

    };
    $(document).ready(function () {
        new dashboard();
    });
})($);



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
                // const found = data.find(item => item.serviceListing?.id === serviceNameId);
                const found = data.find(item => item.serviceListing?.id === 0);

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

////////////////GET API HERO ///////////////////////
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
    const lang = langSelected;
    const buttonText = document.getElementById('buttonTextbanner').value.trim();
    const Link = document.getElementById('buttonLinkbanner').value.trim();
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
var dropdownmenu_Id = null; 
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/servicelisting`)
        .then(response => response.json()) // Chuyển dữ liệu API thành JSON
        .then(data => {
            const service = data.find(item => item.id === serviceNameId);

            if (service) {
                const categoryElement = document.querySelector(".headline .content-text");
                const nameElement = document.querySelector(".sub .content-text");
                const thumbnailElement = document.querySelectorAll(".content-info-description .content-text")[0];
                const menuElement = document.querySelectorAll(".content-info-description .content-text")[1];

                categoryElement.textContent = service.serviceCategory?.name || "N/A";
                nameElement.textContent = service.name || "N/A";
                thumbnailElement.textContent = serviceName + "-thumbnail.png";
                menuElement.textContent = service.menu || "N/A";
                localStorage.setItem("dropdownmenuId", service.id);
                dropdownmenu_Id = service.id;
                document.dispatchEvent(new CustomEvent("dropdownIDUpdated", { detail: dropdownmenu_Id }));


            } else {
                console.error("Not found serviceListing id = 1");
            }
        })
        .catch(error => console.error("Lỗi khi gọi API serviceListing:", error));

    //get data in form
    const editBtn = document.getElementById("editBtn-dropdown");
    if (editBtn) {
        editBtn.addEventListener("click", function () {
            fetch(`${url}/servicelisting`)
                .then(response => response.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        const found = data.find(item => item.id === serviceNameId);
                        if (found) {
                            // get data in form when press button
                            document.getElementById("nameMenu").value = found.name || "";
                            document.getElementById("descriptionMenu").value = found.menu || "";

                        }
                    }
                })
                .catch(error => console.error("Error fetching introduction info for form:", error));
        });
    }
});
const dropdownmenuId = localStorage.getItem("dropdownmenuId");
console.log("ID dropdown menu SERVICE:", dropdownmenuId);

//Get Id
document.addEventListener("dropdownIDUpdated", (event) => {
    dropdownmenu_Id = event.detail;
});
//EDIT DROPDOWN MENU
async function submitFormEditDropdown() {
    const name = document.getElementById('nameMenu').value.trim() || '';
    const description = document.getElementById('descriptionMenu').value.trim();
    const category = document.getElementById('categoryMenu').value || null;
    const fileInput = document.getElementById('thumbnailMenu');

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("menu", description);
    formData.append("ServiceCategory_ID", category);


    if (fileInput.files.length > 0) {
        formData.append("thumbnail", fileInput.files[0]);
    }
    try {
        const response = await fetch(`${url}/servicelisting/${dropdownmenu_Id}`, {
            method: 'PUT',
            body: formData
        });

        if (response.ok) {
            alert('Service information saved successfully!');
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

//////////////////////INTRODUCTION//////////////////////////
var introduction_Id = null;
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

                    localStorage.seCtaID = found.id;
                    introduction_Id = found.id
                    document.dispatchEvent(new CustomEvent("introductionIDUpdated", { detail: introduction_Id }));

                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
    //get data in form
    const editBtn = document.getElementById("editBtn-introduction");
    if (editBtn) {
        editBtn.addEventListener("click", function () {
            fetch(`${url}/serviceinfo`)
                .then(response => response.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        const found = data.find(item => item.serviceListing?.id === serviceNameId && item.name === "Introduction");
                        if (found) {
                            // get data in form when press button
                            document.getElementById("headlineIntroduction").value = found.headline || "";
                            document.getElementById("subheadlineIntroduction").value = found.subheadline || "";
                            document.getElementById("descriptionIntroduction").value = found.description || "";

                        }
                    }
                })
                .catch(error => console.error("Error fetching introduction info for form:", error));
        });
    }
});
const introductionId = localStorage.getItem("introductionId");
console.log("ID introduction SERIVCE:", introductionId);
//Get Id
document.addEventListener("introductionIDUpdated", (event) => {
    introduction_Id = event.detail;
});
//EDIT INTRODUCTION
async function submitFormIntroEdit() {
    const headline = document.getElementById('headlineIntroduction').value.trim() || '';
    const subheadline = document.getElementById('subheadlineIntroduction').value.trim();
    const description = document.getElementById('descriptionIntroduction').value.trim();

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadlne", subheadline);
    formData.append("description", description);
    formData.append("ServiceListing_ID", serviceNameId);

    // if (icon_display.files.length > 0) {
    //     formData.append("icon_display", icon_display.files[0]); 
    // }
    try {
        const response = await fetch(`${url}/serviceinfo/${introduction_Id}`, {
            method: 'PUT',
            body: formData
        });

        if (response.ok) {
            alert('Service information saved successfully!');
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
    if (confirm("Are you sure you want to delete this information?")) {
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
    const lang = langSelected;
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

//////////////////////DOCUMENT BANNER//////////////////////////
var documentBanner_Id = null;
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
                    document.querySelector(".content-info-description .bannerdoc1").textContent = found.headline + ".png" || "N/A";
                    document.querySelector(".content-info-description .bannerdoc").textContent = found.description || "N/A";

                    localStorage.setItem("documentBannerId", found.id);
                    documentBanner_Id = found.id;
                    document.dispatchEvent(new CustomEvent("documentIDUpdated", { detail: documentBanner_Id }));

                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
    //get data in form
    const editBtn = document.getElementById("editBtn-document");
    if (editBtn) { 
        editBtn.addEventListener("click", function () {
            fetch(`${url}/serviceinfo`)
            .then(response => response.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        const found = data.find(item => item.serviceListing?.id === serviceNameId && item.name === "Document Banner");
                        if (found) {
                            // get data in form when press button
                            document.getElementById("headlineDocument").value = found.headline || "";
                            document.getElementById("subheadlineDocument").value = found.subheadline || "";
                            document.getElementById("descriptionDocument").value = found.description || "";

                        }
                    }
                })
                .catch(error => console.error("Error fetching introduction info for form:", error));
        });
    }
});
const documentBannerId = localStorage.getItem("documentBannerId");
console.log("ID document banner SERVICE:", documentBannerId);
//Get Id
document.addEventListener("documentIDUpdated", (event) => {
    documentBanner_Id = event.detail;
});
//EDIT DOCUMENT BANNER
async function submitFormDocumentBanner() {
    const headline = document.getElementById('headlineDocument').value.trim() || '';
    const subheadline = document.getElementById('subheadlineDocument').value.trim();
    const description = document.getElementById('descriptionDocument').value.trim();
    const image = document.getElementById('imageDocument');

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadlne", subheadline);
    formData.append("description", description);
    formData.append("ServiceListing_ID", serviceNameId);
   
    if (image.files.length > 0) {
        formData.append("image", image.files[0]);
    }
    try {
        const response = await fetch(`${url}/serviceinfo/${documentBanner_Id}`, {
            method: 'PUT',
            body: formData
        });

        if (response.ok) {
            alert('Service information saved successfully!');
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
                        <p class="delete-btn fa fa-trash" onclick="deleteDocument(${documentBanner.id})"></p>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error fetching data:", error));
});
// "Delete"
function deleteDocument(id) {
    if (confirm("Are you sure you want to delete this document banner?")) {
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
var key_Id = null;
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
                    localStorage.setItem("keyId", found.id);
                    key_Id = found.id;
                    document.dispatchEvent(new CustomEvent("keyIDUpdated", { detail: key_Id }));

                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
    //get data in form
    const editBtn = document.getElementById("editBtn-key");
    if (editBtn) { 
        editBtn.addEventListener("click", function () {
            fetch(`${url}/serviceinfo`)
            .then(response => response.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        const found = data.find(item => item.serviceListing?.id === serviceNameId && item.name === "Key features");
                        if (found) {
                            // get data in form when press button
                            document.getElementById("headlineKeyFeature").value = found.headline || "";
                            document.getElementById("subheadlineKeyFeature").value = found.subheadline || "";

                        }
                    }
                })
                .catch(error => console.error("Error fetching introduction info for form:", error));
        });
    }
});
const keyId = localStorage.getItem("keyId");
console.log("ID key feature SERVICE :", keyId);
//Get Id
document.addEventListener("keyIDUpdated", (event) => {
    key_Id = event.detail;
});
//EDIT KEY FEATURE
async function submitFormKeyFeatureEdit() {
    const headline = document.getElementById('headlineKeyFeature').value.trim() || '';
    const subheadline = document.getElementById('subheadlineKeyFeature').value.trim();

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadlne", subheadline);
    formData.append("ServiceListing_ID", serviceNameId);

    // if (icon_display.files.length > 0) {
    //     formData.append("icon_display", icon_display.files[0]); 
    // }
    try {
        const response = await fetch(`${url}/serviceinfo/${key_Id}`, {
            method: 'PUT',
            body: formData
        });

        if (response.ok) {
            alert('Key feature information saved successfully!');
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
    if (confirm("Are you sure you want to delete this key feature?")) {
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
    const lang = langSelected;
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
            alert('Key feature information saved successfully!');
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
var brand_Id = null;
//Get data table
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/servicebrand`)
        .then(response => response.json())
        .then(data => {
            // console.log(data)
            const tableBody = document.getElementById("brand-list");
            tableBody.innerHTML = "";
            const filteredData = data.filter(item => item.serviceListing?.id === serviceNameId);

            filteredData.forEach((tech, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>${tech.clientBrandList.name}-logo.png</td>
                    <td>${tech.clientBrandList.name}</td>
                    <td>-</td>
                    <td>
                        <p class="delete-btn fa fa-trash" onclick="deleteBrand(${tech.id})"></p>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error fetching data:", error));
        
});
//delete
function deleteBrand(id) {
    if (confirm("Are you sure you want to delete this brand?")) {
        fetch(`${url}/servicebrand/${id}`, { method: "DELETE" })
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
                    localStorage.setItem("brandId", found.id);
                    brand_Id = found.id;
                    document.dispatchEvent(new CustomEvent("brandIDUpdated", { detail: brand_Id }));

                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
    //get data in form
    const editBtn = document.getElementById("editBtn-brand");
    if (editBtn) { 
        editBtn.addEventListener("click", function () {
            fetch(`${url}/serviceinfo`)
            .then(response => response.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        const found = data.find(item => item.serviceListing?.id === serviceNameId && item.name === "Brand");
                        if (found) {
                            // get data in form when press button
                            document.getElementById("headlineBrand").value = found.headline || "";
                            document.getElementById("subheadlineBrand").value = found.subheadline || "";

                        }
                    }
                })
                .catch(error => console.error("Error fetching introduction info for form:", error));
        });
    }
        
});
const brandId = localStorage.getItem("brandId");
console.log("ID brand SERVICE:", brandId);
//Get Id
document.addEventListener("brandIDUpdated", (event) => {
    brand_Id = event.detail;
});
//EDIT BRAND
async function submitFormEditBrand() {
    const headline = document.getElementById('headlineBrand').value.trim() || '';
    const subheadline = document.getElementById('subheadlineBrand').value.trim();

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadlne", subheadline);
    formData.append("ServiceListing_ID", serviceNameId);

    // if (icon_display.files.length > 0) {
    //     formData.append("icon_display", icon_display.files[0]); 
    // }
    try {
        const response = await fetch(`${url}/serviceinfo/${brand_Id}`, {
            method: 'PUT',
            body: formData
        });

        if (response.ok) {
            alert('Brand information saved successfully!');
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


//////////////////////CTA BANNER//////////////////////////
var CTABanner_Id = null;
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
                    document.querySelector(".content-info-description .ctabannerr1").textContent = found.headline + ".png" || "N/A";
                    document.querySelector(".content-info-description .ctabannerr").textContent = found.description || "N/A";
                    localStorage.setItem("keyCTABanner", found.id);

                    CTABanner_Id = found.id;
                    document.dispatchEvent(new CustomEvent("CtaIDUpdated", { detail: CTABanner_Id }));

                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
            //get data in form
    const editBtn = document.getElementById("editBtn-ctaBanner");
    if (editBtn) { 
        editBtn.addEventListener("click", function () {
            fetch(`${url}/serviceinfo`)
            .then(response => response.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        const found = data.find(item => item.serviceListing?.id === serviceNameId && item.name === "CTA Banner");
                        if (found) {
                            // get data in form when press button
                            document.getElementById("headlineCTAEdit").value = found.headline || "";
                            document.getElementById("subheadlineCTAEdit").value = found.subheadline || "";
                            document.getElementById("descriptionCTAEdit").value = found.description || "";

                        }
                    }
                })
                .catch(error => console.error("Error fetching introduction info for form:", error));
        });
    }
});
const keyCTABanner = localStorage.getItem("keyCTABanner");
console.log("ID CTA Banner SERVICE:", keyCTABanner);
//Get Id
document.addEventListener("CtaIDUpdated", (event) => {
    CTABanner_Id = event.detail;
});
//EDIT CTA BANNER
async function submitFormEditCta() {
    const headline = document.getElementById('headlineCTAEdit').value.trim() || '';
    const subheadline = document.getElementById('subheadlineCTAEdit').value.trim();
    const description = document.getElementById('descriptionCTAEdit').value.trim();
    const image = document.getElementById('imageCTA');

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadlne", subheadline);
    formData.append("description", description);
    formData.append("ServiceListing_ID", serviceNameId);


    if (image.files.length > 0) {
        formData.append("image", image.files[0]);
    }
    try {
        const response = await fetch(`${url}/serviceinfo/${CTABanner_Id}`, {
            method: 'PUT',
            body: formData
        });

        if (response.ok) {
            alert('Service information saved successfully!');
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

//////////////////////RELATE NEW//////////////////////////
var news_Id = null;
//Get data table
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/servicerelatednew`)
        .then(response => response.json())
        .then(data => {
            const tableBody = document.getElementById("media-list");
            tableBody.innerHTML = "";
            const filteredData = data.filter(item => item.serviceListing?.id === serviceNameId);

            filteredData.forEach((tech, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>${tech.mediaList.title}-logo.png</td>
                    <td>${tech.mediaList.mediaType.name}</td>
                    <td>${tech.mediaList.link}</td>

                    <td>
                        <p class="delete-btn fa fa-trash" onclick="deleteMedia(${tech.id})"></p>
                    </td>

               
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error fetching data:", error));
});
//delete
function deleteMedia(id) {
    if (confirm("Are you sure you want to delete this media?")) {
        fetch(`${url}/servicerelatednew/${id}`, { method: "DELETE" })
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
                    localStorage.setItem("newsId", found.id);
                    news_Id = found.id;
                    document.dispatchEvent(new CustomEvent("newsIDUpdated", { detail: news_Id }));

                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
    //get data in form
    const editBtn = document.getElementById("editBtn-news");
    if (editBtn) { 
        editBtn.addEventListener("click", function () {
            fetch(`${url}/serviceinfo`)
            .then(response => response.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        const found = data.find(item => item.serviceListing?.id === serviceNameId && item.name === "New");
                        if (found) {
                            // get data in form when press button
                            document.getElementById("headlineRelateNewEdit").value = found.headline || "";
                            document.getElementById("subheadlineRelateNewEdit").value = found.subheadline || "";

                        }
                    }
                })
                .catch(error => console.error("Error fetching introduction info for form:", error));
        });
    }
});
const newsId = localStorage.getItem("newsId");
console.log("ID Relatenew SERVICE:", newsId);
//Get Id
document.addEventListener("newsIDUpdated", (event) => {
    news_Id = event.detail;
});
//EDIT RELATE NEW
async function submitFormEditRelatenew() {
    const headline = document.getElementById('headlineRelateNewEdit').value.trim() || '';
    const subheadline = document.getElementById('subheadlineRelateNewEdit').value.trim();

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadlne", subheadline);
    formData.append("ServiceListing_ID", serviceNameId);

    try {
        const response = await fetch(`${url}/serviceinfo/${news_Id}`, {
            method: 'PUT',
            body: formData
        });

        if (response.ok) {
            alert('Service information saved successfully!');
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




