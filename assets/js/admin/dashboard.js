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

        // Events

        //EDIT SEO
        $('.admin-seo-setting-content-button').on("click", function () {
            let rendered = temp.render("edit-seo-content", "");
            addDialog("EDIT INFORMATION", rendered);
        })

        //ADD BANNER
        $('.admin-banner-add-content-button').on("click", function () {
            let rendered = temp.render("add-new-banner", "");
            addDialog("ADD BANNER", rendered);
        })

        //EDIT TECHNOLOGY
        $('.admin-technology-edit-content-button').on("click", function () {
            let rendered = temp.render("edit-technology", "");
            addDialog("EDIT INFORMATION", rendered);
        })

        //ADD TECHNOLOGY
        $('.admin-technology-add-content-button').on("click", function () {
            // let rendered = temp.render("add-technology", "");
            // addDialog("ADD INFORMATION", rendered);
            self.loadTechnology();
        })
        this.loadTechnology = function () {
            this.ajaxUtil.reset()
                .setUrl(`${url}/techlisting/lang/${langSelected}`)
                .setMethod('get')
                .setContentType('application/json')
                .setError(function () {
                    addDialog('An error has occurred!', 'Please try again later.');
                })
                .setSuccess(function (result) {
                    let rendered = temp.render("add-technology", "");
                    addDialog("ADD INFORMATION", rendered);
                    let container = $(".form-container");

                    $.each(result, function (idx, item) {
                        let imageSrc = base64ToImgTag(item?.thumbnail);

                        let brandHtml = `
                            <div class="option-list">
                                <div class="option-image">
                                    <img src="${imageSrc}" alt="">
                                </div>
                                <div class="option-item">
                                    <p class="client-name">${item?.technologyName}</p>
                                    <span class="clients-type">${item.metaDescription}</span>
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
                                    sendTechnology(technologyId, $(this));
                                }
                            }
                        });
                    });
                })
                .ajaxCall();
        };
        function sendTechnology(technologyId) {
            let data = {
                "techListing": { "id": technologyId },
            };

            $.ajax({
                url: `${url}/hometechnology/${section_technology}`,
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

        //EDIT SERVICE
        $('.admin-service-edit-content-button').on("click", function () {
            let rendered = temp.render("edit-service", "");
            addDialog("EDIT INFORMATION", rendered);
        })

        //ADD SERVICE
        $('.admin-service-add-content-button').on("click", function () {
            self.loadService()
        })
        this.loadService = function () {
            this.ajaxUtil.reset()
                .setUrl(`${url}/servicelisting/lang/${langSelected}`)
                .setMethod('get')
                .setContentType('application/json')
                .setError(function () {
                    addDialog('An error has occurred!', 'Please try again later.');
                })
                .setSuccess(function (result) {
                    let rendered = temp.render("add-service", "");
                    addDialog("ADD INFORMATION", rendered);
                    let container = $(".form-container");

                    $.each(result, function (idx, item) {
                        let imageSrc = base64ToImgTag(item?.thumbnail);

                        let brandHtml = `
                            <div class="option-list">
                                <div class="option-image">
                                    <img src="${imageSrc}" alt="">
                                </div>
                                <div class="option-item">
                                    <p class="client-name">${item?.name}</p>
                                    <span class="clients-type">${item.description}</span>
                                </div>
                                <div class="option-checkbox">
                                    <input type="checkbox" data-id="${item?.id}">
                                </div>
                            </div>
                                       

                        `;
                        container.append(brandHtml);

                        $(".option-checkbox input").on("change", function () {
                            let serviceId = $(this).data("id");

                            if ($(this).is(":checked")) {
                                if (!$(this).data("submitted")) {
                                    $(this).data("submitted", true);
                                    sendService(serviceId, $(this));
                                }
                            }
                        });
                    });
                })
                .ajaxCall();
        };
        function sendService(serviceId) {
            let data = {
                "serviceListing": { "id": serviceId },
            };

            $.ajax({
                url: `${url}/homelistservice/${section_service}`,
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

        //EDIT CLIENTS
        $('.admin-client-edit-content-button').on("click", function () {
            let rendered = temp.render("edit-client", "");
            addDialog("EDIT INFORMATION", rendered);
        })

        //ADD CLIENTS
        $('.admin-client-add-content-button').on("click", function () {
            self.loadClient();
        })
        this.loadClient = function () {
            this.ajaxUtil.reset()
                .setUrl(`${url}/clientbrandlist`)
                .setMethod('get')
                .setContentType('application/json')
                .setError(function () {
                    addDialog('An error has occurred!', 'Please try again later.');
                })
                .setSuccess(function (result) {
                    let rendered = temp.render("add-client", "");
                    addDialog("ADD INFORMATION", rendered);
                    let container = $(".form-container");

                    $.each(result, function (idx, item) {
                        let imageSrc = base64ToImgTag(item?.image);

                        let brandHtml = `
                            <div class="option-list">
                                <div class="option-image">
                                    <img src="${imageSrc}" alt="">
                                </div>
                                <div class="option-item">
                                    <p class="client-name">${item?.name}</p>
                                    <span class="clients-type">${item.clientBrandType.name}</span>
                                </div>
                                <div class="option-checkbox">
                                    <input type="checkbox" data-id="${item?.id}">
                                </div>
                            </div>
                                       

                        `;
                        container.append(brandHtml);

                        $(".option-checkbox input").on("change", function () {
                            let clientId = $(this).data("id");

                            if ($(this).is(":checked")) {
                                if (!$(this).data("submitted")) {
                                    $(this).data("submitted", true);
                                    sendClient(clientId, $(this));
                                }
                            }
                        });
                    });
                })
                .ajaxCall();
        };
        function sendClient(clientId) {
            let data = {
                "clientBrandList": { "id": clientId },
            };

            $.ajax({
                url: `${url}/homelistclient/${section_client}`,
                method: "POST",
                contentType: "application/json",
                data: JSON.stringify(data),
                success: function (response) {
                    console.log(" added:", response);
                },
                error: function () {
                    addDialog('Error', 'Failed to add .');
                }
            });
        }

        //EDIT ABOUT LIVI
        $('.admin-about-edit-content-button').on("click", function () {
            let rendered = temp.render("edit-about", "");
            addDialog("EDIT INFORMATION", rendered);
        })

        //ADD ABOUT LIVI
        $('.admin-about-add-content-button').on("click", function () {
            let rendered = temp.render("add-about", "");
            addDialog("ADD INFORMATION", rendered);
        })

        //EDIT CTA BANNER
        $('.admin-cta-edit-content-button').on("click", function () {
            let rendered = temp.render("edit-cta", "");
            addDialog("EDIT INFORMATION", rendered);
        })

        //EDIT RELATED NEW
        $('.admin-relatednew-edit-content-button').on("click", function () {
            let rendered = temp.render("edit-relatednew", "");
            addDialog("EDIT INFORMATION", rendered);

        })
        //ADD RELATED NEW
        $('.admin-relatednew-add-content-button').on("click", function () {
            self.loadMeida()
        })
        this.loadMeida = function () {
            this.ajaxUtil.reset()
                .setUrl(`${url}/medialist/lang/${langSelected}`)
                .setMethod('get')
                .setContentType('application/json')
                .setError(function () {
                    addDialog('An error has occurred!', 'Please try again later.');
                })
                .setSuccess(function (result) {
                    let rendered = temp.render("add-relatednew", "");
                    addDialog("ADD INFORMATION", rendered);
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
                                    <span class="clients-type">${item.mediaType.name}</span>
                                </div>
                                <div class="option-checkbox">
                                    <input type="checkbox" data-id="${item?.id}">
                                </div>
                            </div>
                                       

                        `;
                        container.append(brandHtml);

                        $(".option-checkbox input").on("change", function () {
                            let mediaId = $(this).data("id");

                            if ($(this).is(":checked")) {
                                if (!$(this).data("submitted")) {
                                    $(this).data("submitted", true);
                                    sentMedia(mediaId, $(this));
                                }
                            }
                        });
                    });
                })
                .ajaxCall();
        };
        function sentMedia(mediaId) {
            let data = {
                "mediaList": { "id": mediaId },
            };

            $.ajax({
                url: `${url}/homerelatednew`,
                method: "POST",
                contentType: "application/json",
                data: JSON.stringify(data),
                success: function (response) {
                    console.log(" added:", response);
                },
                error: function () {
                    addDialog('Error', 'Failed to add .');
                }
            });
        }



    };
    $(document).ready(function () {
        new dashboard();
    });
})($);

///////GET API HERO BANNER///////////////
var section_heroBanner = 42
//Get 
var page_Id = 1;
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/banner/search?pageId=${page_Id}&lang=${langSelected}`)
        .then(response => response.json())
        .then(data => {
            const tableBody = document.getElementById("hero-banner-list");
            tableBody.innerHTML = "";
            // const filteredData = data.filter(item => item.session && item.session?.id === section_heroBanner);
            const filteredData = data.filter(item => item.session != null);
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
    const headline = document.getElementById('headlineBanner').value.trim();
    const subHeadline = document.getElementById('subheadlineBanner').value.trim();
    const buttonText = document.getElementById('buttonBanner').value.trim();
    const Link = document.getElementById('linkBanner').value.trim();
    const fileInput = document.getElementById('imageBanner');
    const lang = langSelected;
    // const Technology_ID = technologyNameId;
    // const ServiceListing_ID = "";


    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadline", subHeadline);
    formData.append("buttonText", buttonText);
    formData.append("Lang", lang);
    formData.append("Link", Link);
    // formData.append("Technology_ID", Technology_ID);
    // formData.append("ServiceListing_ID", ServiceListing_ID);


    if (fileInput.files.length > 0) {
        formData.append("image", fileInput.files[0]);
    }

    try {
        const response = await fetch(`${url}/banner/${section_heroBanner}`, {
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

//////////////// TECHNOLOGY ///////////////////////
var section_technology = 1;
var section_technologyId = null;
//Get infomartion
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/section/search?pageId=${page_Id}&lang=${langSelected}`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.name == "Technology");
                if (found) {
                    document.querySelector(".headline .technology").textContent = found.headLine || "N/A";
                    document.querySelector(".sub .technology").textContent = found.subHeadline || "N/A";
                    document.querySelector(".content-info-description .technology").textContent = found.description || "N/A";
                    
                    section_technologyId = found.id;
                    document.dispatchEvent(new CustomEvent("technologyIDUpdated", { detail: section_technologyId }));
                }
            }
        })
        .catch(error => console.error("Error fetching technology info:", error));

    //get data in form
    const editBtn = document.getElementById("edit-tech");
    if (editBtn) {
        editBtn.addEventListener("click", function () {
            fetch(`${url}/section/search?pageId=${page_Id}&lang=${langSelected}`)
            .then(response => response.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        const found = data.find(item => item.name == "Technology");
                        if (found) {
                            document.getElementById("headlineEditTech").value = found.headLine || "";
                            document.getElementById("subheadlineEditTech").value = found.subHeadline || "";
                            document.getElementById("descriptionEditTech").value = found.description || "";
                        }
                    }
                })
                .catch(error => console.error("Error fetching technology info for form:", error));
        });
    }
});
//Get id
document.addEventListener("technologyIDUpdated", (event) => {
    section_technologyId = event.detail;
});

//Edit information
async function submitFormEditTech() {
    const headline = document.getElementById('headlineEditTech').value.trim() || '';
    const description = document.getElementById('descriptionEditTech').value.trim();
    const subheadline = document.getElementById('subheadlineEditTech').value.trim();

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadline", subheadline);
    formData.append("description", description);
    // if (icon_display.files.length > 0) {
    //     formData.append("icon_display", icon_display.files[0]); 
    // }
    try {
        const response = await fetch(`${url}/section/${section_technologyId}`, {
            method: 'PUT',
            body: formData
        });

        if (response.ok) {
            alert('Technolgy information saved successfully!');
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
//Get data table
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/hometechnology/lang/${langSelected}`)
        .then(response => response.json())
        .then(data => {
            const tableBody = document.getElementById("tech-list");
            tableBody.innerHTML = "";

            data.forEach((tech, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>${tech.techListing.technologyName}</td>
                    <td>${tech.techListing.metaDescription}</td>
                    <td>
                        <p class="delete-btn fa fa-trash" onclick="deleteTech(${tech.id})"></p>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error fetching data:", error));
});
//delete
function deleteTech(id) {
    if (confirm("Are you sure you want to delete this technology?")) {
        fetch(`${url}/hometechnology/${id}`, { method: "DELETE" })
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

//////////////// SERVICE ///////////////////////
var section_service = 4;
var section_serviceId = null;
//Get infomartion
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/section/search?pageId=${page_Id}&lang=${langSelected}`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.name === "Service");
                if (found) {
                    document.querySelector(".headline .service").textContent = found.headLine || "N/A";
                    document.querySelector(".sub .service").textContent = found.subHeadline || "N/A";
                    section_serviceId = found.id;
                    document.dispatchEvent(new CustomEvent("ServiceIDUpdated", { detail: section_serviceId }));
                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));

    //get data in form
    const editBtn = document.getElementById("editBtn-service");
    if (editBtn) {
        editBtn.addEventListener("click", function () {
            fetch(`${url}/section/search?pageId=${page_Id}&lang=${langSelected}`)
            .then(response => response.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        const found = data.find(item => item.name === "Service");
                        if (found) {
                            // Đổ dữ liệu vào form khi nhấn nút
                            document.getElementById("headlineEditSerivce").value = found.headLine || "";
                            document.getElementById("subheadlineEditSerivce").value = found.subHeadline || "";
                        }
                    }
                })
                .catch(error => console.error("Error fetching technology info for form:", error));
        });
    }
});

//Get Id
document.addEventListener("ServiceIDUpdated", (event) => {
    section_serviceId = event.detail;
});

//Edit information
async function submitFormEditService() {
    const headline = document.getElementById('headlineEditSerivce').value.trim() || '';
    const subheadline = document.getElementById('subheadlineEditSerivce').value.trim();

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadline", subheadline);
    // if (icon_display.files.length > 0) {
    //     formData.append("icon_display", icon_display.files[0]); 
    // }
    try {
        const response = await fetch(`${url}/section/${section_serviceId}`, {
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
//Get data table
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/homelistservice/lang/${langSelected}`)
        .then(response => response.json())
        .then(data => {
            const tableBody = document.getElementById("list-service");
            tableBody.innerHTML = "";

            data.forEach((tech, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>${tech.serviceListing.name}</td>
                    <td>${tech.serviceListing.description}</td>
                    <td>
                        <p class="delete-btn fa fa-trash" onclick="deleteService(${tech.id})"></p>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error fetching data:", error));
});
//delete
function deleteService(id) {
    if (confirm("Are you sure you want to delete this service?")) {
        fetch(`${url}/homelistservice/${id}`, { method: "DELETE" })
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

//////////////// CLIENT ///////////////////////
var section_client = 5;
var section_clientId = null;
//Get infomartion
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/section/search?pageId=${page_Id}&lang=${langSelected}`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.name === "Clients");
                if (found) {
                    document.querySelector(".headline .client").textContent = found.headLine || "N/A";
                    document.querySelector(".sub .client").textContent = found.subHeadline || "N/A";
                    
                    section_clientId = found.id;
                    document.dispatchEvent(new CustomEvent("ClientIDUpdated", { detail: section_clientId }));
                }
            }
        })
        .catch(error => console.error("Error fetching client info:", error));
    //get data in form
    const editBtn = document.getElementById("editBtn-client");
    if (editBtn) {
        editBtn.addEventListener("click", function () {
            fetch(`${url}/section/search?pageId=${page_Id}&lang=${langSelected}`)
            .then(response => response.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        const found = data.find(item => item.name === "Clients");
                        if (found) {
                            // Đổ dữ liệu vào form khi nhấn nút
                            document.getElementById("headlineEditClient").value = found.headLine || "";
                            document.getElementById("subheadlineEditClient").value = found.subHeadline || "";
                        }
                    }
                })
                .catch(error => console.error("Error fetching technology info for form:", error));
        });
    }
});

//Get Id
document.addEventListener("ClientIDUpdated", (event) => {
    section_clientId = event.detail;
});

//Edit information
async function submitFormEditClient() {
    const headline = document.getElementById('headlineEditClient').value.trim() || '';
    const subheadline = document.getElementById('subheadlineEditClient').value.trim();

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadline", subheadline);
    // if (icon_display.files.length > 0) {
    //     formData.append("icon_display", icon_display.files[0]); 
    // }
    try {
        const response = await fetch(`${url}/section/${section_clientId}`, {
            method: 'PUT',
            body: formData
        });

        if (response.ok) {
            alert('Client information saved successfully!');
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
//Get data table
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/homelistclient`)
        .then(response => response.json())
        .then(data => {
            const tableBody = document.getElementById("client-list");
            tableBody.innerHTML = "";
            const filteredData = data.filter(tech => tech.clientBrandList.id != null);

            filteredData.forEach((tech, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>${tech.clientBrandList.name}.png</td>
                    <td>${tech.clientBrandList.name}</td>
                    <td>${tech.clientBrandList.link}</td>

                    <td>
                        <p class="delete-btn fa fa-trash" onclick="deleteClient(${tech.id})"></p>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error fetching data:", error));
});
//delete
function deleteClient(id) {
    if (confirm("Are you sure you want to delete this client?")) {
        fetch(`${url}/homelistclient/${id}`, { method: "DELETE" })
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

//////////////// ABOUT LIVI ///////////////////////
var section_aboutLivi = 6;
var section_aboutLiviId = null;
//Get infomartion
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/section/search?pageId=${page_Id}&lang=${langSelected}`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.name === "About Livi");
                if (found) {
                    document.querySelector(".headline .aboutLivi").textContent = found.headLine || "N/A";
                    document.querySelector(".sub .aboutLivi").textContent = found.subHeadline || "N/A";
                    document.querySelector(".content-info-description .aboutLivi").textContent = found.description || "N/A";

                    section_aboutLiviId = found.id;
                    document.dispatchEvent(new CustomEvent("abouLiviIDUpdated", { detail: section_aboutLiviId }));
                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
    //get data in form
    const editBtn = document.getElementById("editBtn-aboutLivi");
    if (editBtn) {
        editBtn.addEventListener("click", function () {
            fetch(`${url}/section/search?pageId=${page_Id}&lang=${langSelected}`)
            .then(response => response.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        const found = data.find(item => item.name === "About Livi");
                        if (found) {
                            document.getElementById("headlineAboutLivi").value = found.headLine || "";
                            document.getElementById("subheadlineAboutLivi").value = found.subHeadline || "";
                            document.getElementById("descriptionAboutLivi").value = found.description || "";
                            document.getElementById("buttonAboutLivi").value = found.buttonText || "";
                            document.getElementById("linkAboutLivi").value = found.link || "";

                        }
                    }
                })
                .catch(error => console.error("Error fetching about livi info for form:", error));
        });
    }
});

//Get Id
document.addEventListener("abouLiviIDUpdated", (event) => {
    section_aboutLiviId = event.detail;
});

//Edit information
async function submitFormEditAboutLivi() {
    const headline = document.getElementById('headlineAboutLivi').value.trim() || '';
    const subheadline = document.getElementById('subheadlineAboutLivi').value.trim();
    const description = document.getElementById('descriptionAboutLivi').value.trim();
    const buttonText = document.getElementById('buttonAboutLivi').value.trim() || '';
    const buttonLink = document.getElementById('linkAboutLivi').value.trim();
    const image = document.getElementById('imageAboutLivi');

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadline", subheadline);
    formData.append("description", description);
    formData.append("ButtonText", buttonText);
    formData.append("link", buttonLink);

    if (image.files.length > 0) {
        formData.append("Cover_Banner", image.files[0]);
    }
    try {
        const response = await fetch(`${url}/section/${section_aboutLiviId}`, {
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
//Get data table
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/homeaboutus/lang/${langSelected}`)
        .then(response => response.json())
        .then(data => {
            const tableBody = document.getElementById("aboutlivi-list");
            tableBody.innerHTML = "";
            data.forEach((tech, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>${tech.headline}.png</td>
                    <td>${tech.headline}</td>
                    <td>${tech.subHeadline}</td>
                    <td>
                        <p class="delete-btn fa fa-trash" onclick="deleteAboutlivi(${tech.id})"></p>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error fetching data:", error));
});
//delete
function deleteAboutlivi(id) {
    if (confirm("Are you sure you want to delete this?")) {
        fetch(`${url}/homeaboutus/${id}`, { method: "DELETE" })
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
//add new
async function submitFormAddAbout() {
    const headline = document.getElementById('headlineAbout').value.trim() || '';
    const subheadline = document.getElementById('subheadlineAbout').value.trim();
    const fileInput = document.getElementById('imageAbout');


    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadline", subheadline);
    formData.append("ButtonLink", "");
    formData.append("Link", "");
    formData.append("Lang", langSelected);



    if (fileInput.files.length > 0) {
        formData.append("image", fileInput.files[0]);
    }

    try {
        const response = await fetch(`${url}/homeaboutus/${section_aboutLivi}`, {
            method: 'POST',
            body: formData
        });

        if (response.ok) {
            alert('About livi information saved successfully!');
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



//////////////// CTA BANNER ///////////////////////
var section_ctaId = null;
//Get infomartion
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/section/search?pageId=${page_Id}&lang=${langSelected}`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.name === "CTA Banner");
                if (found) {
                    document.querySelector(".headline .cta").textContent = found.headLine || "N/A";
                    document.querySelector(".sub .cta").textContent = found.subHeadline || "N/A";
                    document.querySelector(".content-info-description .cta").textContent = found.description || "N/A";
                    
                    section_ctaId = found.id;
                    document.dispatchEvent(new CustomEvent("CtaBannerIDUpdated", { detail: section_ctaId }));
                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
    //get data in form
    const editBtn = document.getElementById("editBtn-cta");
    if (editBtn) {
        editBtn.addEventListener("click", function () {
            fetch(`${url}/section/search?pageId=${page_Id}&lang=${langSelected}`)
            .then(response => response.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        const found = data.find(item => item.name === "CTA Banner");
                        if (found) {
                            // get data in form when press button
                            document.getElementById("headlineEditCta").value = found.headLine || "";
                            document.getElementById("subheadlineEditCta").value = found.subHeadline || "";
                            document.getElementById("descriptionEditCta").value = found.description || "";


                        }
                    }
                })
                .catch(error => console.error("Error fetching cta info for form:", error));
        });
    }
});

//Get Id
document.addEventListener("CtaBannerIDUpdated", (event) => {
    section_ctaId = event.detail;
});

//Edit information
async function submitFormEditCta() {
    const headline = document.getElementById('headlineEditCta').value.trim() || '';
    const subheadline = document.getElementById('subheadlineEditCta').value.trim();
    const description = document.getElementById('descriptionEditCta').value.trim();
    const image = document.getElementById('imageCta');

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadline", subheadline);
    formData.append("description", description);

    if (image.files.length > 0) {
        formData.append("Cover_Banner", image.files[0]);
    }
    try {
        const response = await fetch(`${url}/section/${section_ctaId}`, {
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




//////////////// RELATED NEW ///////////////////////
var section_newId = null;
//Get infomartion
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/section/search?pageId=${page_Id}&lang=${langSelected}`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.name === "Related News");
                if (found) {
                    document.querySelector(".headline .relatednew").textContent = found.headLine || "N/A";
                    document.querySelector(".sub .relatednew").textContent = found.subHeadline || "N/A";
                    section_newId = found.id;
                    document.dispatchEvent(new CustomEvent("newsIDUpdated", { detail: section_newId }));        

                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
    //get data in form
    const editBtn = document.getElementById("editBtn-relatedNew");
    if (editBtn) {
        editBtn.addEventListener("click", function () {
            fetch(`${url}/section/search?pageId=${page_Id}&lang=${langSelected}`)
            .then(response => response.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        const found = data.find(item => item.name === "Related News");
                        if (found) {
                            // get data in form when press button
                            document.getElementById("headlineEditNew").value = found.headLine || "";
                            document.getElementById("subheadlineEditNew").value = found.subHeadline || "";
                        }
                    }
                })
                .catch(error => console.error("Error fetching related new info for form:", error));
        });
    }
});

//Get Id
document.addEventListener("newsIDUpdated", (event) => {
    section_newId = event.detail;
});

//Edit information
async function submitFormEditNew() {
    const headline = document.getElementById('headlineEditNew').value.trim() || '';
    const subheadline = document.getElementById('subheadlineEditNew').value.trim();

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadline", subheadline);
    // if (icon_display.files.length > 0) {
    //     formData.append("icon_display", icon_display.files[0]); 
    // }
    try {
        const response = await fetch(`${url}/section/${section_newId}`, {
            method: 'PUT',
            body: formData
        });

        if (response.ok) {
            alert('Related news information saved successfully!');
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
//Get data table
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/homerelatednew/lang/${langSelected}`)
        .then(response => response.json())
        .then(data => {
            const tableBody = document.getElementById("list-related-new");
            tableBody.innerHTML = "";
            data.forEach((tech, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>${tech.mediaList.title}</td>
                    <td>${tech.mediaList.mediaType.name}</td>
                    <td>${tech.mediaList.link}</td>
                    <td>
                        <p class="delete-btn fa fa-trash" onclick="deleteRelatedNew(${tech.id})"></p>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error fetching data:", error));
});
//delete
function deleteRelatedNew(id) {
    if (confirm("Are you sure you want to delete this media?")) {
        fetch(`${url}/homerelatednew/${id}`, { method: "DELETE" })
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



