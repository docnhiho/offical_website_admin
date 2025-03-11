let langSelected = $('#pageSetting').data('lang');
var url = "http://localhost:8080";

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

        //ADD HISTORY
        $('.admin-history-add-content-button').on("click", function () {
            let rendered = temp.render("add-new-history", "");
            addDialog("ADD HISTORY", rendered);
        })

        //ADD AWARD
        $('.admin-award-add-content-button').on("click", function () {
            // let rendered = temp.render("add-award", "");
            // addDialog("ADD AWARDS & RECOGNITION", rendered);
            self.loadAward();
        })
        this.loadAward = function () {
            this.ajaxUtil.reset()
                .setUrl(`${url}/aboutawardrecognition/lang/${langSelected}`)
                .setMethod('get')
                .setContentType('application/json')
                .setError(function () {
                    addDialog('An error has occurred!', 'Please try again later.');
                })
                .setSuccess(function (result) {
                    let rendered = temp.render("add-award", "");
                    addDialog("ADD AWARDS & RECOGNITION", rendered);
                    let container = $(".form-container");
                    container.empty();

                    $.each(result, function (idx, item) {
                        let imageSrc = base64ToImgTag(item.thumbnail);
                        let brandHtml = `
                            <div class="option-list">
                                <div class="option-image">
                                    <img src="${imageSrc}" alt="">
                                </div>
                                <div class="option-item">
                                    <p class="client-name">${item?.name}</p>
                                    <span class="clients-type">${item.description}</span>
                                </div>
                                <div class="checkbox-media">
                                    <input type="checkbox" data-id="${item?.id}">
                                </div>
                            </div>
                        `;
                        container.append(brandHtml);

                        $(".checkbox-media input").on("change", function () {
                            let awardId = $(this).data("id");

                            if ($(this).is(":checked")) {
                                if (!$(this).data("submitted")) {
                                    $(this).data("submitted", true);
                                    sendAward(awardId, $(this));
                                }
                            }
                        });
                    });
                })
                .ajaxCall();
        };
        function sendAward(awardId) {
            let data = {
                "aboutAwardRecognition": { "id": awardId }
            };

            $.ajax({
                url: `${url}/aboutawardlist`,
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

        //ADD CTA BANNER
        $('.admin-ctabanner-add-content-button').on("click", function () {
            let rendered = temp.render("add-ctabanner", "");
            addDialog("ADD CTA BANNER", rendered);
        })


        //ADD LIVI LIFE
        $('.admin-livilife-add-content-button').on("click", function () {
            let rendered = temp.render("add-livilife", "");
            addDialog("ADD LIVI LIFE", rendered);
        })

        //EDIT INTRODUCTION
        $('.admin-introduction-edit-content-button').on("click", function () {
            let rendered = temp.render("edit-introduction", "");
            addDialog("EDIT INTRODUCTION", rendered);
        })

        //EDIT HISTORY
        $('.admin-history-edit-content-button').on("click", function () {
            let rendered = temp.render("edit-history", "");
            addDialog("EDIT HISTORY", rendered);
        })

        //EDIT AWARD
        $('.admin-award-edit-content-button').on("click", function () {
            let rendered = temp.render("edit-award", "");
            addDialog("EDIT AWARDS & RECOGNITION", rendered);
        })

        //EDIT CTA BANNER
        $('.admin-ctabanner-edit-content-button').on("click", function () {
            let rendered = temp.render("edit-ctabanner", "");
            addDialog("EDIT CTA BANNER", rendered);
        })

        //EDIT livilife
        $('.admin-livilife-edit-content-button').on("click", function () {
            let rendered = temp.render("edit-livilife", "");
            addDialog("EDIT LIVI LIFE", rendered);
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

var section_id = 32;
var seo_id = 4;

//////////////// GET API SEO///////////////////////

//get SEO
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/ceosetting/${seo_id}`)
        .then(response => response.json())
        .then(data => {
            if (data) {
                if (data.image) {
                    document.querySelector(".admin-seo-setting-image img").src = data.image;
                }
                if (data.titleTag) {
                    document.querySelector(".titleTag").innerText = data.titleTag;
                }
                if (data.slug) {
                    document.querySelector(".slug").innerText = data.slug;
                }
                if (data.description) {
                    document.querySelector(".description").innerText = data.description;
                }
            }
        })
        .catch(error => console.error("Lỗi khi gọi API:", error));
});

//get SEO data in form
document.addEventListener("DOMContentLoaded", function () {
    const addBtn = document.getElementById("add-btn-seo");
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
var page_Id = 6;
///////GET API HERO BANNER
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/banner/search?pageId=${page_Id}&lang=${langSelected}`)
        .then(response => response.json()) // Chuyển dữ liệu API thành JSON
        .then(data => {
            const tableBody = document.getElementById("hero-banner-list");
            tableBody.innerHTML = "";
            const filteredData = data.filter(item => item.session && item.session.id === section_id);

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
    const buttonText = null;
    const Link = null;

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadline", subHeadline);
    formData.append("buttonText", buttonText);
    formData.append("Lang", langSelected);
    formData.append("Link", Link);


    if (fileInput.files.length > 0) {
        formData.append("image", fileInput.files[0]);
    }

    try {
        const response = await fetch(`${url}/banner/${section_id}`, {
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


//////////////////////INTRODUCTION//////////////////////////
var section_introductionId = null;
//get data
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/aboutintroduction/lang/${langSelected}`)
        .then(response => response.json()) // Chuyển dữ liệu API thành JSON
        .then(data => {
            const tableBody = document.getElementById("introduction-list");
            tableBody.innerHTML = ""; // Xóa nội dung cũ

            data.forEach((intro, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>${intro.headline}</td>
                    <td>${intro.description}</td>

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
        fetch(`${url}/aboutintroduction/${id}`, { method: "DELETE" })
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
async function submitForm() {
    const headline = document.getElementById('headline').value.trim() || '';
    const description = document.getElementById('description').value.trim();
    const subHeadline = document.getElementById('subHeadline').value.trim();

    const requestData = {
        headline: headline,
        description: description,
        subHeadline: subHeadline,
        lang: langSelected
    };

    try {
        const response = await fetch(`${url}/aboutintroduction/${section_id}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestData)
        });

        if (response.ok) {
            alert('Introduction information saved successfully!');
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
//Get infomartion
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/section/search?pageId=${page_Id}&lang=${langSelected}`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.name === "Introduction");
                if (found) {
                    document.querySelector(".headline .introduction").textContent = found.headLine || "N/A";
                    document.querySelector(".sub .introduction").textContent = found.subHeadline || "N/A";
                    document.querySelector(".content-info-description .introduction").textContent = found.description || "N/A";
                    
                    section_introductionId = found.id;
                    document.dispatchEvent(new CustomEvent("introductionIDUpdated", { detail: section_introductionId }));
                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
            //get data in form
    const editBtn = document.getElementById("editBtn-introduction");
    if (editBtn) {
        editBtn.addEventListener("click", function () {
            fetch(`${url}/section/search?pageId=${page_Id}&lang=${langSelected}`)
            .then(response => response.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        const found = data.find(item => item.name === "Introduction");
                        if (found) {
                            document.getElementById("headlineEditIntro").value = found.headLine || "";
                            document.getElementById("subheadlineEditIntro").value = found.subHeadline || "";
                            document.getElementById("descriptionEditIntro").value = found.description || "";
                        }
                    }
                })
                .catch(error => console.error("Error fetching related new info for form:", error));
        });
    }
});

//Get Id
document.addEventListener("introductionIDUpdated", (event) => {
    section_introductionId = event.detail;
});

//EDIT INFO INTRODUCTION
async function submitFormIntroEdit() {
    const headline = document.getElementById('headlineEditIntro').value.trim() || '';
    const subheadline = document.getElementById('subheadlineEditIntro').value.trim() || '';
    const description = document.getElementById('descriptionEditIntro').value.trim();

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadline", subheadline);
    formData.append("description", description);

    try {
        const response = await fetch(`${url}/section/${section_introductionId}`, {
            method: 'PUT',
            body: formData
        });

        if (response.ok) {
            alert('Introduction information saved successfully!');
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

//////////////////////HISTORY//////////////////////////
var section_historyId = null;
//Get data table
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/abouthistory/lang/${langSelected}`)
        .then(response => response.json()) // Chuyển dữ liệu API thành JSON
        .then(data => {
            const tableBody = document.getElementById("history-list");
            tableBody.innerHTML = "";

            data.forEach((history, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>${history.year}</td>
                    <td>${history.month}</td>
                    <td>${history.description}</td>
                    <td>
                        <p class="delete-btn fa fa-trash" onclick="deleteHistory(${history.id})"></p>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error fetching data:", error));
});
// "Delete"
function deleteHistory(id) {
    if (confirm("Are you sure you want to delete this history envent?")) {
        fetch(`${url}/abouthistory/${id}`, { method: "DELETE" })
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
//ADD NEW HISTORY
async function submitFormHistory() {
    const year = document.getElementById('year').value.trim() || '';
    const month = document.getElementById('month').value.trim();
    const descriptionHistory = document.getElementById('descriptionHistory').value.trim();

    const data = {
        year: year,
        month: month,
        description: descriptionHistory,
        lang: langSelected
    };

    try {
        const response = await fetch(`${url}/abouthistory/${section_history}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            alert('History data saved successfully!');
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
//Get infomartion
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/section/search?pageId=${page_Id}&lang=${langSelected}`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.name === "History");
                if (found) {
                    document.querySelector(".headline .history").textContent = found.headLine || "N/A";
                    document.querySelector(".sub .history").textContent = found.subHeadline || "N/A";
                    
                    section_historyId = found.id;
                    document.dispatchEvent(new CustomEvent("historyIDUpdated", { detail: section_historyId }));
                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
    //get data in form
    const editBtn = document.getElementById("editBtn-history");
    if (editBtn) {
        editBtn.addEventListener("click", function () {
            fetch(`${url}/section/search?pageId=${page_Id}&lang=${langSelected}`)
            .then(response => response.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        const found = data.find(item => item.name === "History");
                        if (found) {
                            // get data in form when press button
                            document.getElementById("headlineEditHistory").value = found.headLine || "";
                            document.getElementById("descriptionEditHistory").value = found.subHeadline || "";
                        }
                    }
                })
                .catch(error => console.error("Error fetching related new info for form:", error));
        });
    }
});

//Get Id
document.addEventListener("historyIDUpdated", (event) => {
    section_historyId = event.detail;
});

//EDIT INFO HISTORY
async function submitFormEditHistory() {
    const headline = document.getElementById('headlineEditHistory').value.trim() || '';
    const description = document.getElementById('descriptionEditHistory').value.trim();

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadline", description);

    try {
        const response = await fetch(`${url}/section/${section_historyId}`, {
            method: 'PUT',
            body: formData
        });

        if (response.ok) {
            alert('History information saved successfully!');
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
//////////////////////Awards & Recognition//////////////////////////
var section_awardId = null;
//Get table
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/aboutawardlist`)
        .then(response => response.json())
        .then(data => {
            const tableBody = document.getElementById("award-list");
            tableBody.innerHTML = "";
            const filteredData = data.filter(tech => tech.aboutAwardRecognition.lang == langSelected);
            filteredData.forEach((award, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>${award.aboutAwardRecognition.name}</td>
                    <td>${award.aboutAwardRecognition.description}</td>
                    
                    <td>
                        <p class="delete-btn fa fa-trash" onclick="deleteAward(${award.id})"></p>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error fetching data:", error));
});
// "Delete"
function deleteAward(id) {
    if (confirm("Are you sure you want to delete this award?")) {
        fetch(`${url}/aboutawardlist/${id}`, { method: "DELETE" })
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
    fetch(`${url}/section/search?pageId=${page_Id}&lang=${langSelected}`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.name === "Awards & Recognition");
                if (found) {
                    document.querySelector(".headline .award").textContent = found.headLine || "N/A";
                    document.querySelector(".sub .award").textContent = found.subHeadline || "N/A";
                    document.querySelector(".content-info-description .award").textContent = found.description || "N/A";
                    
                    section_awardId = found.id;
                    document.dispatchEvent(new CustomEvent("awardIDUpdated", { detail: section_awardId }));
                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
    //get data in form
    const editBtn = document.getElementById("editBtn-award");
    if (editBtn) {
        editBtn.addEventListener("click", function () {
            fetch(`${url}/section/search?pageId=${page_Id}&lang=${langSelected}`)
            .then(response => response.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        const found = data.find(item => item.name === "Awards & Recognition");
                        if (found) {
                            // get data in form when press button
                            document.getElementById("headlineEditAward").value = found.headLine || "";
                            document.getElementById("subheadlineEditAward").value = found.subHeadline || "";
                            document.getElementById("descriptionEditAward").value = found.description || "";
                        }
                    }
                })
                .catch(error => console.error("Error fetching related new info for form:", error));
        });
    }
});

//Get Id
document.addEventListener("awardIDUpdated", (event) => {
    section_awardId = event.detail;
});

//EDIT AWARD
async function submitFormEditAward() {
    const headline = document.getElementById('headlineEditAward').value.trim() || '';
    const description = document.getElementById('descriptionEditAward').value.trim();
    const subheadline = document.getElementById('subheadlineEditAward').value.trim();

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadline", subheadline);
    formData.append("description", description);


    try {
        const response = await fetch(`${url}/section/${section_awardId}`, {
            method: 'PUT',
            body: formData
        });

        if (response.ok) {
            alert('Award information saved successfully!');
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
var section_CTABannerId = null;
//Get infomartion
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/section/search?pageId=${page_Id}&lang=${langSelected}`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.name === "CTA Banner");
                if (found) {
                    document.querySelector(".headline .ctabanner").textContent = found.headLine || "N/A";
                    document.querySelector(".sub .ctabanner").textContent = found.subHeadline || "N/A";
                    document.querySelector(".content-info-description .ctabanner").textContent = found.description || "N/A";
                    
                    section_CTABannerId = found.id;
                    document.dispatchEvent(new CustomEvent("CtaBannerIDUpdated", { detail: section_CTABannerId }));
                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
    //get data in form
    const editBtn = document.getElementById("editBtn-ctaBanner");
    if (editBtn) {
        editBtn.addEventListener("click", function () {
            fetch(`${url}/section/search?pageId=${page_Id}&lang=${langSelected}`)
            .then(response => response.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        const found = data.find(item => item.name === "CTA Banner");
                        if (found) {
                            // get data in form when press button
                            document.getElementById("headlineEditCTA").value = found.headLine || "";
                            document.getElementById("subheadlineEditCTA").value = found.subHeadline || "";
                            document.getElementById("descriptionEditCTA").value = found.description || "";
                        }
                    }
                })
                .catch(error => console.error("Error fetching related new info for form:", error));
        });
    }
});

//Get Id
document.addEventListener("CtaBannerIDUpdated", (event) => {
    section_CTABannerId = event.detail;
});

//EDIT CTA BANNER
async function submitFormCTA() {
    const headline = document.getElementById('headlineEditCTA').value.trim() || '';
    const description = document.getElementById('descriptionEditCTA').value.trim();
    const subheadline = document.getElementById('subheadlineEditCTA').value.trim();
    const image = document.getElementById('imageCTA');

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadline", subheadline);
    formData.append("description", description);
    if (image.files.length > 0) {
        formData.append("Cover_Banner", image.files[0]);
    }

    try {
        const response = await fetch(`${url}/section/${section_CTABannerId}`, {
            method: 'PUT',
            body: formData
        });

        if (response.ok) {
            alert('CTA banner information saved successfully!');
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

//////////////////////LIVI LIFE//////////////////////////
var section_liviLifeId = null;
//get
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/aboutlivilife`)
        .then(response => response.json()) // Chuyển dữ liệu API thành JSON
        .then(data => {
            const tableBody = document.getElementById("life-list");
            tableBody.innerHTML = "";

            data.forEach((life, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>exhibition${index + 1}.png</td>
                    <td>${life.description}</td>
                    <td>${life.link}</td>
                    <td>
                        <p class="delete-btn fa fa-trash" onclick="deleteLife(${life.id})"></p>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error fetching data:", error));
});
// "Delete"
function deleteLife(id) {
    if (confirm("Are you sure you want to delete this livi media?")) {
        fetch(`${url}/aboutlivilife/${id}`, { method: "DELETE" })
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
//ADD NEW LIVI LIFE
async function submitFormLiviLife() {
    const headline = document.getElementById('headlineLife').value.trim() || '';
    const description = document.getElementById('descriptionLiviLife').value.trim();
    const fileInput = document.getElementById('imageLife');
    const link = document.getElementById('linkLiviLife').value.trim();


    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("description", description);
    formData.append("lang", langSelected);
    formData.append("link", link);


    if (fileInput.files.length > 0) {
        formData.append("image", fileInput.files[0]);
    }

    try {
        const response = await fetch(`${url}/aboutlivilife/35`, {
            method: 'POST',
            body: formData
        });

        if (response.ok) {
            alert('Livi life information saved successfully!');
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
//Get infomartion
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/section/search?pageId=${page_Id}&lang=${langSelected}`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.name === "Livi Life");
                if (found) {
                    document.querySelector(".headline .livi").textContent = found.headLine || "N/A";
                    document.querySelector(".sub .livi").textContent = found.subHeadline || "N/A";
                    
                    section_liviLifeId = found.id;
                    document.dispatchEvent(new CustomEvent("liviLifeIDUpdated", { detail: section_liviLifeId }));
                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
    //get data in form
    const editBtn = document.getElementById("editBtn-liviLife");
    if (editBtn) {
        editBtn.addEventListener("click", function () {
            fetch(`${url}/section/search?pageId=${page_Id}&lang=${langSelected}`)
            .then(response => response.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        const found = data.find(item => item.name === "Livi Life");
                        if (found) {
                            // get data in form when press button
                            document.getElementById("headlineEditLivi").value = found.headLine || "";
                            document.getElementById("subheadlineEditLivi").value = found.subHeadline || "";
                        }
                    }
                })
                .catch(error => console.error("Error fetching related new info for form:", error));
        });
    }
});

//Get Id
document.addEventListener("liviLifeIDUpdated", (event) => {
    section_liviLifeId = event.detail;
});

//EDIT LIVI LIFE
async function submitFormEditLiviLife() {
    const headline = document.getElementById('headlineEditLivi').value.trim() || '';
    const subheadline = document.getElementById('subheadlineEditLivi').value.trim();


    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadline", subheadline);


    try {
        const response = await fetch(`${url}/section/${section_liviLifeId}`, {
            method: 'PUT',
            body: formData
        });

        if (response.ok) {
            alert('Livi life information saved successfully!');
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


