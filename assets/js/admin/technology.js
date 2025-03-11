var url = "http://localhost:8080";
let langSelected = $('#pageSetting').data('lang');
(function ($) {
    var dashboard = function () {
        var self = this;
        this.temp = new templateUtil();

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

        //EDIT DROPDOWN MENU
        $('.admin-dropdown-setting-content-button').on("click", function () {
            //  let rendered = temp.render("edit-dropdown-content", "");
            //     addDialog("EDIT DROPDOW MENU", rendered);
            self.loadCategory();
        })

        this.loadCategory = function () {
            this.ajaxUtil.reset()
                .setUrl(`${url}/technologycategory`)
                .setMethod('get')
                .setContentType('application/json')
                .setError(function () {
                    addDialog('An error has occurred!', 'Please try again later.');
                })
                .setSuccess(function (result) {
                    let rendered = self.temp.render("edit-dropdown-content", "");
                    addDialog("EDIT DROPDOWN MENU", rendered);
                    console.log(result)
                    $.each(result, function (idx, item) {
                        $("#techForm #category-name").append('<option value="' + item.id + '">' + item.name + '</option>');
                    })
                })
                .ajaxCall();
        };

        //EDIT SEO
        $('.admin-seo-setting-content-button').on("click", function () {
            let rendered = temp.render("edit-seo-content", "");
            addDialog("EDIT INFORMATION", rendered);
        })

        //ADD BANNER
        $('.admin-banner-add-content-button').on("click", function () {
            let rendered = self.temp.render("add-new-banner", "");
            addDialog("EDIT BANNER", rendered);
        })

        //ADD DOCUMENT BANNER
        $('.admin-documentbanner-add-content-button').on("click", function () {
            let rendered = temp.render("add-new-documentbanner", "");
            addDialog("ADD DOCUMENT BANNER", rendered);
        })

        //ADD INTRODUCTION
        $('.admin-introduction-add-content-button').on("click", function () {
            let rendered = self.temp.render("add-new-introduction", "");
            addDialog("ADD INTRODUCTION", rendered);
        })

        //EDIT INTRODUCTION
        $('.admin-introduction-edit-content-button').on("click", function () {
            let rendered = self.temp.render("edit-introduction", "");
            addDialog("EDIT INTRODUCTION", rendered);
        })


        //ADD KEY FEATURE
        $('.admin-keyfeature-add-content-button').on("click", function () {
            let rendered = self.temp.render("add-new-keyfeature", "");
            addDialog("EDIT KEY FEATURE", rendered);
        })

        //EDIT KEY FEATURE
        $('.admin-keyfeature-edit-content-button').on("click", function () {
            let rendered = self.temp.render("edit-keyfeature", "");
            addDialog("ADD KEY FEATURE", rendered);
        })

        //EDIT BRAND
        $('.admin-brand-edit-content-button').on("click", function () {
            let rendered = self.temp.render("edit-brand", "");
            addDialog("ADD BRAND", rendered);
            // self.loadClientBrands();
        })

        //ADD BRAND
        $('.admin-brand-add-content-button').on("click", function () {
            // let rendered = self.temp.render("add-brand", "");
            // addDialog("ADD BRAND", rendered);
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
                    let rendered = self.temp.render("add-brand", "");
                    addDialog("ADD BRAND", rendered);
                    let container = $(".form-container");
                    // container.empty(); 

                    $.each(result, function (idx, item) {
                        let imageSrc = base64ToImgTag(item?.image);

                        let brandHtml = `
                            <div class="option-list">
                                <div class="option-image">
                                    <img src="${imageSrc}" alt="">
                                </div>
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
                "techListing": { "id": technologyNameId },
                "clientBrandList": { "id": clientBrandId }
            };

            $.ajax({
                url: `${url}/techbrand`,
                method: "POST",
                contentType: "application/json",
                data: JSON.stringify(data),
                success: function (response) {
                    console.log("TechBrand added:", response);
                },
                error: function () {
                    addDialog('Error', 'Failed to add TechBrand.');
                }
            });
        }

        //EDIT CTA BANNER
        $('.admin-ctabanner-edit-content-button').on("click", function () {
            let rendered = self.temp.render("edit-ctabanner", "");
            addDialog("ADD CTA BANNER", rendered);
        })

        //EDIT RELATED NEW
        $('.admin-relatednew-edit-content-button').on("click", function () {
            let rendered = self.temp.render("edit-relatednew", "");
            addDialog("EDIT RELATED NEWS", rendered);
        })

        //ADD RELATED NEW
        $('.admin-relatednew-add-content-button').on("click", function () {
            // let rendered = self.temp.render("add-relatednew", "");
            // addDialog("EDIT RELATE NEW", rendered);
            self.loadMedialist();
        })
        this.loadMedialist = function () {
            this.ajaxUtil.reset()
                .setUrl(`${url}/medialist`)
                .setMethod('get')
                .setContentType('application/json')
                .setError(function () {
                    addDialog('An error has occurred!', 'Please try again later.');
                })
                .setSuccess(function (result) {
                    console.log(result)
                    let rendered = self.temp.render("add-relatednew", "");
                    addDialog("ADD MEDIA", rendered);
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
                "techListing": { "id": technologyNameId },
                "mediaList": { "id": mediaId }
            };

            $.ajax({
                url: `${url}/techrelatenew`,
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

// DATASET
const technologyName = localStorage.getItem("selectedTech");
const technologyNameId = Number(localStorage.getItem("selectedTechId"));
const technologyCategory = localStorage.getItem("selectedTechCategory");
if (technologyName) {
    document.getElementById("tech-title-name-tech").textContent = technologyName;
}
if (technologyCategory) {
    document.getElementById("tech-title-name-tech-category").textContent = technologyCategory;
}
var section_id = 9;

//////////////// GET API ///////////////////////
//////////////// GET API SEO///////////////////////
//get SEO
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/ceosetting`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.techListing?.id === technologyNameId);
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
//////////////////////DROPDOWN MENU DISPLAY//////////////////////////
var dropdownmenu_Id = null; 
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/techlisting`)
        .then(response => response.json())
        .then(data => {
            const technology = data.find(item => item.id === technologyNameId);

            if (technology) {
                const categoryElement = document.querySelector(".headline .content-text");
                const nameElement = document.querySelector(".sub .content-text");
                const thumbnailElement = document.querySelector(".content-info-description .coverimage");
                const menuElement = document.querySelector(".content-info-description .descriptionmenu");

                categoryElement.textContent = technology.technologyCategory?.name || "N/A";
                nameElement.textContent = technology.technologyName || "N/A";
                thumbnailElement.textContent = technologyName + "-thumbnail.png";
                menuElement.textContent = technology.menu || "N/A";

                dropdownmenu_Id = technology.id;
                document.dispatchEvent(new CustomEvent("dropdownIDUpdated", { detail: dropdownmenu_Id }));

                localStorage.setItem("dropdownmenuId", technology.id);

            } else {
                console.error("Not found ");
            }
        })
        .catch(error => console.error("Error API serviceListing:", error));
});
const dropdownmenuId = localStorage.getItem("dropdownmenuId");
//Get Id
document.addEventListener("dropdownIDUpdated", (event) => {
    dropdownmenu_Id = event.detail;
});
console.log("ID dropdown menu:", dropdownmenuId);
//EDIT DROPDOWN MENU
async function submitFormEditDropdown() {
    console.log(dropdownmenu_Id)

    const name = document.getElementById('nameDropdownEdit').value.trim() || '';
    const description = document.getElementById('descriptionDropdownEdit').value.trim();
    const category = document.getElementById('category-name').value || null;
    const fileInput = document.getElementById('imageDropdown');

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("menu", description);
    formData.append("TechCategory_ID", category);


    if (fileInput.files.length > 0) {
        formData.append("thumbnail", fileInput.files[0]);
    }
    try {
        const response = await fetch(`${url}/techlisting/${dropdownmenu_Id}`, {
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

//////////////// INTRODUCTION ///////////////////////
var introduction_Id = null;
//Get infomartion
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/techinfo`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.techListing?.id === technologyNameId && item.name === "Introduction");
                if (found) {
                    document.querySelector(".headline .introduction").textContent = found.headline || "N/A";
                    document.querySelector(".sub .introduction").textContent = found.subheadline || "N/A";
                    document.querySelector(".content-info-description .introduction").textContent = found.description || "N/A";
                    localStorage.setItem("introductionId", found.id);

                    introduction_Id = found.id;
                    document.dispatchEvent(new CustomEvent("introductionIDUpdated", { detail: introduction_Id }));
                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
    //get data in form
    const editBtn = document.getElementById("editBtn-introduction");
    if (editBtn) {
        editBtn.addEventListener("click", function () {
            fetch(`${url}/techinfo`)
                .then(response => response.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        const found = data.find(item => item.techListing?.id === technologyNameId && item.name === "Introduction");
                        if (found) {
                            // get data in form when press button
                            document.getElementById("headlineIntroEdti").value = found.headline || "";
                            document.getElementById("subheadlineIntroEdit").value = found.subheadline || "";
                            document.getElementById("descriptionIntroEdit").value = found.description || "";

                        }
                    }
                })
                .catch(error => console.error("Error fetching introduction info for form:", error));
        });
    }
});

const introductionId = localStorage.getItem("introductionId");
console.log("ID introduction:", introductionId);

//Get Id
document.addEventListener("introductionIDUpdated", (event) => {
    introduction_Id = event.detail;
});

//EDIT INTRODUCTION
async function submitFormEditIntro() {
    const headline = document.getElementById('headlineIntroEdti').value.trim() || '';
    const description = document.getElementById('descriptionIntroEdit').value.trim();
    const subheadline = document.getElementById('subheadlineIntroEdit').value.trim();

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadline", subheadline);
    formData.append("description", description);
    // if (icon_display.files.length > 0) {
    //     formData.append("icon_display", icon_display.files[0]); 
    // }
    try {
        const response = await fetch(`${url}/techinfo/${introduction_Id}`, {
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
    fetch(`${url}/techintroduction`)
        .then(response => response.json())
        .then(data => {
            const tableBody = document.getElementById("tech-list");
            tableBody.innerHTML = "";
            const filteredData = data.filter(item => item.techListing?.id === technologyNameId);

            filteredData.forEach((tech, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>${tech.headline}</td>
                    <td>${tech.description}</td>
                    <td>
                        <p class="delete-btn fa fa-trash" onclick="deleteTech(${tech.id})"></p>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error fetching data:", error));
});


// "Delete"
function deleteTech(id) {
    if (confirm("Are you sure you want to delete this technology?")) {
        fetch(`${url}/techintroduction/${id}`, { method: "DELETE" })
            .then(response => {
                if (response.ok) {
                    alert("Deleted successfully!");
                    location.reload(); // Reload lại trang để cập nhật bảng
                } else {
                    alert("Failed to delete.");
                }
            })
            .catch(error => console.error("Error deleting data:", error));
    }
}


//ADD NEW
async function submitForm() {
    const headline = document.getElementById('headline').value.trim() || '';
    const description = document.getElementById('description').value.trim();
    const icon_display = document.getElementById('icon_display');
    const lang = langSelected;
    const Technology_ID = technologyNameId;

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("description", description);
    formData.append("lang", lang);
    formData.append("technology_id", Technology_ID);


    if (icon_display.files.length > 0) {
        formData.append("icon_display", icon_display.files[0]);
    }

    try {
        const response = await fetch(`${url}/techintroduction/${section_id}`, {
            method: 'POST',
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


///////GET API HERO BANNER///////////////
//get information
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/banner`)
        .then(response => response.json())
        .then(data => {
            const tableBody = document.getElementById("hero-banner-listt");
            tableBody.innerHTML = "";
            const filteredData = data.filter(item => item.session && item.session?.id === 37 && item.techListing?.id === technologyNameId);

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
    const headline = document.getElementById('headLinebanner').value.trim();
    const subHeadline = document.getElementById('subHeadline').value.trim();
    const buttonText = document.getElementById('buttonBanner').value.trim();
    const Link = document.getElementById('linkBanner').value.trim();
    const fileInput = document.getElementById('fileInput');
    const lang = langSelected;
    const Technology_ID = technologyNameId;
    const ServiceListing_ID = "";


    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadline", subHeadline);
    formData.append("buttonText", buttonText);
    formData.append("Lang", lang);
    formData.append("Link", Link);
    formData.append("Technology_ID", Technology_ID);
    formData.append("ServiceListing_ID", ServiceListing_ID);


    if (fileInput.files.length > 0) {
        formData.append("image", fileInput.files[0]);
    }

    try {
        const response = await fetch(`${url}/banner/37`, {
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
    fetch(`${url}/techinfo`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.techListing?.id === technologyNameId && item.name === "Key");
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
    const editBtn = document.getElementById("editBtn-keyFeature");
    if (editBtn) {
        editBtn.addEventListener("click", function () {
            fetch(`${url}/techinfo`)
                .then(response => response.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        const found = data.find(item => item.techListing?.id === technologyNameId && item.name === "Introduction");
                        if (found) {
                            // get data in form when press button
                            document.getElementById("headlineKeyEdit").value = found.headline || "";
                            document.getElementById("subheadlineKeyEdit").value = found.subheadline || "";
                        }
                    }
                })
                .catch(error => console.error("Error fetching introduction info for form:", error));
        });
    }
});

const keyId = localStorage.getItem("keyId");
console.log("ID key feature:", keyId);
//Get Id
document.addEventListener("keyIDUpdated", (event) => {
    key_Id = event.detail;
});
//EDIT KEY FEATURE
async function submitFormEditKey() {
    const headline = document.getElementById('headlineKeyEdit').value.trim() || '';
    const subheadline = document.getElementById('subheadlineKeyEdit').value.trim();

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadline", subheadline);
    // if (icon_display.files.length > 0) {
    //     formData.append("icon_display", icon_display.files[0]); 
    // }
    try {
        const response = await fetch(`${url}/techinfo/${key_Id}`, {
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
    fetch(`${url}/techkeycapability`)
        .then(response => response.json())
        .then(data => {
            const tableBody = document.getElementById("key-feature-list");
            tableBody.innerHTML = "";
            const filteredData = data.filter(item => item.session && item.session?.id === 11 && item.techListing?.id === technologyNameId);
            // const filteredData = data.filter(item => item.session && item.session?.id === 11);

            filteredData.forEach((tech, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>Feature ${index + 1}.png</td>
                    <td>${tech.headline}</td>
                    <td>${tech.link}</td>
                    <td>
                        <p class="delete-btn fa fa-trash" onclick="deleteKeyFeature(${tech.id})"></p>
                    </td>
               
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error fetching data:", error));
});
//delete
function deleteKeyFeature(id) {
    if (confirm("Are you sure you want to delete this key feature?")) {
        fetch(`${url}/techkeycapability/${id}`, { method: "DELETE" })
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
    const link = document.getElementById('linkkey').value.trim();
    const btnText = document.getElementById('btntextkey').value.trim();
    const lang = langSelected;
    const Technology_ID = technologyNameId;

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("description", description);
    formData.append("lang", lang);
    formData.append("link", link);
    formData.append("Button_Text", btnText);
    formData.append("Technology_ID", Technology_ID);

    if (fileInput.files.length > 0) {
        formData.append("thumbnail", fileInput.files[0]);
    }
    try {
        const response = await fetch(`${url}/techkeycapability/11`, {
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
var brand_Id = null;
//Get data table
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/techbrand`)
        .then(response => response.json())
        .then(data => {
            const tableBody = document.getElementById("brand-list");
            tableBody.innerHTML = "";
            const filteredData = data.filter(item => item.techListing.id === technologyNameId);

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
        fetch(`${url}/techbrand/${id}`, { method: "DELETE" })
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
    fetch(`${url}/techinfo`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.techListing?.id === technologyNameId && item.name === "Brand");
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
            fetch(`${url}/techinfo`)
                .then(response => response.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        const found = data.find(item => item.techListing?.id === technologyNameId && item.name === "Brand");
                        if (found) {
                            // get data in form when press button
                            document.getElementById("headlineBrandEdit").value = found.headline || "";
                            document.getElementById("subheadlineBrandEdit").value = found.subheadline || "";
                        }
                    }
                })
                .catch(error => console.error("Error fetching introduction info for form:", error));
        });
    }
});
const brandId = localStorage.getItem("brandId");
console.log("ID brand:", brandId);
//Get Id
document.addEventListener("brandIDUpdated", (event) => {
    brand_Id = event.detail;
});
//EDIT BRAND
async function submitFormEditBrand() {
    console.log("ID brand:", brand_Id);

    const headline = document.getElementById('headlineBrandEdit').value.trim() || '';
    const subheadline = document.getElementById('subheadlineBrandEdit').value.trim();

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadline", subheadline);
    // if (icon_display.files.length > 0) {
    //     formData.append("icon_display", icon_display.files[0]); 
    // }
    try {
        const response = await fetch(`${url}/techinfo/${brand_Id}`, {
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


//////////////////////CTA BANNER//////////////////////////
var keyCTABanner_Id = null
//Get infomartion
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/techinfo`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.techListing?.id === technologyNameId && item.name === "CTA Banner");
                if (found) {
                    document.querySelector(".headline .ctabanner").textContent = found.headline || "N/A";
                    document.querySelector(".sub .ctabanner").textContent = found.subheadline || "N/A";
                    document.querySelector(".content-info-description .ctabanner").textContent = found.description || "N/A";
                    document.querySelector(".content-info-img .ctabannerimage").textContent = found.description + ".png" || "N/A";

                    localStorage.setItem("keyCTABanner", found.id);
                    keyCTABanner_Id = found.id;
                    document.dispatchEvent(new CustomEvent("CtaBannerIDUpdated", { detail: keyCTABanner_Id }));

                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
    //get data in form
    const editBtn = document.getElementById("editBtn-cta");
    if (editBtn) {
        editBtn.addEventListener("click", function () {
            fetch(`${url}/techinfo`)
                .then(response => response.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        const found = data.find(item => item.techListing?.id === technologyNameId && item.name === "CTA Banner");
                        if (found) {
                            // get data in form when press button
                            document.getElementById("headlineCtaEdit").value = found.headline || "";
                            document.getElementById("subheadlineCtaEdit").value = found.subheadline || "";
                            document.getElementById("descriptionCtaEdit").value = found.description || "";

                        }
                    }
                })
                .catch(error => console.error("Error fetching introduction info for form:", error));
        });
    }
});

const keyCTABanner = localStorage.getItem("keyCTABanner");
console.log("ID CTA Banner:", keyCTABanner);

//Get Id
document.addEventListener("CtaBannerIDUpdated", (event) => {
    keyCTABanner_Id = event.detail;
});
//EDIT CTA BANNER
async function submitFormEditCta() {
    const headline = document.getElementById('headlineCtaEdit').value.trim() || '';
    const subheadline = document.getElementById('subheadlineCtaEdit').value.trim();
    const description = document.getElementById('descriptionCtaEdit').value.trim();
    const image = document.getElementById('imageCTA');

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadline", subheadline);
    formData.append("description", description);


    if (image.files.length > 0) {
        formData.append("image", image.files[0]);
    }
    try {
        const response = await fetch(`${url}/techinfo/${keyCTABanner_Id}`, {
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

//////////////////////RELATED NEW//////////////////////////
var news_Id = null;
//Get data table
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/techrelatenew`)
        .then(response => response.json())
        .then(data => {
            console.log(data)
            const tableBody = document.getElementById("media-list");
            tableBody.innerHTML = "";
            const filteredData = data.filter(item => item.techListing.id === technologyNameId);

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
        fetch(`${url}/techrelatenew/${id}`, { method: "DELETE" })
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
    fetch(`${url}/techinfo`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.techListing?.id === technologyNameId && item.name === "Related new");
                if (found) {
                    document.querySelector(".headline .news").textContent = found.headline || "N/A";
                    document.querySelector(".sub .news").textContent = found.subheadline || "N/A";
                    localStorage.setItem("newsId", found.id);
                    news_Id = found.id;
                    document.dispatchEvent(new CustomEvent("newsIDUpdated", { detail: news_Id }));

                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
    //get data in form
    const editBtn = document.getElementById("editBtn-relatednew");
    if (editBtn) {
        editBtn.addEventListener("click", function () {
            fetch(`${url}/techinfo`)
                .then(response => response.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        const found = data.find(item => item.techListing?.id === technologyNameId && item.name === "Related new");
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
console.log("ID Relatenew:", newsId);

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
    formData.append("subheadline", subheadline);

    try {
        const response = await fetch(`${url}/techinfo/${news_Id}`, {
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


/////////////////////////////////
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


