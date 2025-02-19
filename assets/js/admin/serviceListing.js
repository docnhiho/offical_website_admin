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

        // <!-- ADD NEW TECHNOLOGY PAGE -->

        $('.technology-listing--content-button').on("click", function () {
            // let rendered = temp.render("add-new-technology", "");
            // addDialog("ADD INFORMATION", rendered);
            self.loadCategory()
        })
        this.loadCategory = function () {
            this.ajaxUtil.reset()
                .setUrl(`${url}/servicecategory`)
                .setMethod('get')
                .setContentType('application/json')
                .setError(function () {
                    addDialog('An error has occurred!', 'Please try again later.');
                })
                .setSuccess(function (result) {
                    let rendered = temp.render("add-new-technology", "");
                    addDialog("ADD INFORMATION", rendered);
                    console.log(result)
                    $.each(result, function (idx, item) {
                        $("#techForm #category").append('<option value="' + item.id + '">' + item.name + '</option>');
                    })
                })
                .ajaxCall();
        };


        //ADD BANNER
        $('.admin-banner-add-content-button').on("click", function () {
            let rendered = temp.render("add-new-banner", "");
            addDialog("EDIT BANNER", rendered);
        })

    };
    $(document).ready(function () {
        new dashboard();
    });
})($);


var url = "http://localhost:8080";
var section_id = 23;

//Get data


// document.addEventListener("DOMContentLoaded", function () {
//     fetch(`${url}/servicelisting`)
//         .then(response => response.json()) // Chuyển dữ liệu API thành JSON
//         .then(data => {
//             const service = data.filter(item => item?.id === serviceNameId);

//             if (service) {
//                 // Lấy phần tử category, name, thumbnail, menu
//                 const categoryElement = document.querySelector(".headline .content-text");
//                 const nameElement = document.querySelector(".sub .content-text");
//                 const thumbnailElement = document.querySelectorAll(".content-info-description .content-text")[0];
//                 const menuElement = document.querySelectorAll(".content-info-description .content-text")[1];

//                 // Cập nhật nội dung
//                 categoryElement.textContent = service.serviceCategory?.name || "N/A";
//                 nameElement.textContent = service.name || "N/A";
//                 thumbnailElement.textContent = serviceName + "-thumbnail.png";
//                 menuElement.textContent = service.menu || "N/A";
//             } else {
//                 console.error("Không tìm thấy serviceListing có id = 1");
//             }
//         })
//         .catch(error => console.error("Lỗi khi gọi API serviceListing:", error));
// });


//get data
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/servicelisting`)
        .then(response => response.json()) // Chuyển dữ liệu API thành JSON
        .then(data => {
            const tableBody = document.getElementById("tech-list");
            tableBody.innerHTML = ""; // Xóa nội dung cũ

            data.forEach((tech, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>
                         <a href="admin/service" 
                         data-name ="${tech.name}" 
                         data-id=${tech.id}
                         data-serviceCategory="${tech.serviceCategory.name}"
                         onclick="saveServiceName(event)">
                            ${tech.name}
                         </a>
                    </td>
                    <td>${tech.serviceCategory.name}</td>
                    <td>${tech.description}</td>
                    <td>${tech.createBy}</td>
                    <td>${tech.createDate}</td>
                    <td class="module-action">
                        <img class="table-img" src="../../../../assets/img/system/MoreVertical.png" alt="">
                        <div class="module-content">
                            <p class="view-btn" onclick="viewTech(${tech.id})">View</p>
                            <p class="delete-btn" onclick="deleteTech(${tech.id})">Delete</p>
                        </div>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error fetching data:", error));
});


function viewTech(id) {
    alert("View technology with ID: " + id);
}


//"Delete"
function deleteTech(id) {
    if (confirm("Are you sure you want to delete this service?")) {
        fetch(`http://localhost:8080/servicelisting/${id}`, { method: "DELETE" })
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

window.onload = function () {
    const createdDate = document.getElementById('createdDate');
    const today = new Date().toISOString().split('T')[0];
    createdDate.value = today;
};

// //Add new
async function submitForm() {
    const fileInput = document.getElementById('thumbnail');
    const name = document.getElementById('name').value;
    // const category = document.getElementById('category').value; 
    // const description = document.getElementById('description').value;
    const description = "";
    // const createBy = document.getElementById('createBy').value;
    const createBy = "Chi Pham";
    const createDate = new Date().toISOString().split('T')[0];
    const menu = document.getElementById('menu').value;
    // const menu = "";
    // const link = document.getElementById('link').value;
    const link = "solutionService";

    const ServiceCategory_ID = document.getElementById('category').value;
    const lang = "en";

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", menu);
    formData.append("lang", lang);
    formData.append("ServiceCategory_ID", ServiceCategory_ID);
    formData.append("createBy", createBy);
    formData.append("createDate", createDate);
    formData.append("menu", menu);
    formData.append("link", link);

    formData.append("ServiceCategory_ID", ServiceCategory_ID);
    if (fileInput.files.length > 0) {
        formData.append("thumbnail", fileInput.files[0]);
    }

    // try {
    //     const response = await fetch(`${url}/servicelisting`, {
    //         method: 'POST',
    //         body: formData
    //     });

    //     if (response.ok) {
    //         alert('Service listing saved successfully!');
    //         location.reload();
    //     } else {
    //         let errorData;
    //         try {
    //             errorData = await response.json();
    //             console.error('Error data:', errorData);
    //             alert(`Failed to save. Server error: ${response.status} - ${errorData.message || response.statusText}`);
    //         } catch (err) {
    //             alert(`Failed to save. Server returned: ${response.status} - ${response.statusText}`);
    //         }
    //     }
    // } catch (error) {
    //     console.error('Error:', error);
    //     alert('There was an error with the request.');
    // }

    try {
        // servicelisting
        const response = await fetch(`${url}/servicelisting`, {
            method: 'POST',
            body: formData
        });

        if (response.ok) {
            const responseData = await response.json();
            console.log(responseData);
            const newId = responseData.id;

            if (!newId) {
                throw new Error("Không tìm thấy ID trong phản hồi.");
            }

            alert(`Service listing saved successfully!`);

            await callServiceInfo(newId, "Introduction");
            await callServiceInfo(newId, "CTA Banner");
            await callServiceInfo(newId, "Key features");
            await callServiceInfo(newId, "Brand");
            await callServiceInfo(newId, "New");
            await callServiceInfo(newId, "Document Banner");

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

async function callServiceInfo(id, name) {
    const formData = new FormData();
    formData.append("ServiceListing_ID", id);


    const emptyFile = new Blob([], { type: "application/octet-stream" });
    formData.append("image", emptyFile, "empty.jpg");

    formData.append("name", name);

    try {
        const response = await fetch(`${url}/serviceinfo`, {
            method: 'POST',
            body: formData
        });

        if (response.ok) {
            console.log(`API serviceinfo call successful for ServiceListing_ID: ${id}, Name: ${name}`);
        } else {
            console.error(`API serviceinfo failed for Name: ${name}. Status: ${response.status}`);
        }
    } catch (error) {
        console.error(`Error calling techinfo API for Name: ${name}:`, error);
    }
}


function saveServiceName(event) {
    event.preventDefault();
    const serviceName = event.target.getAttribute("data-name");
    const serviceID = event.target.getAttribute("data-id");
    const serviceCategory = event.target.getAttribute("data-serviceCategory");

    localStorage.setItem("selectedService", serviceName);
    localStorage.setItem("selectedServiceId", serviceID);
    localStorage.setItem("selectedServiceCategory", serviceCategory);


    window.location.href = "admin/service";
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