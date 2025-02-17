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

        // Events
        //////////////////////////////////////////////////////////////
        //ADD BANNER
        $('.admin-banner-add-content-button').on("click", function () {

            let rendered = temp.render("add-new-banner", "");
            addDialog("EDIT BANNER", rendered);

        })

        // <!-- ADD NEW TECHNOLOGY PAGE -->
        $('.technology-listing--content-button').on("click", function () {
            // let rendered = temp.render("add-new-technology", "");
            // addDialog("EDIT INFORMATION", rendered);
            self.loadCategory();
        })

        // $("#addTechnologyForm .btn-save").on("click",function(){
        //     console.log(1);
        //     self.addTechListing();
        // })

        this.loadCategory = function () {
            this.ajaxUtil.reset()
                .setUrl(`${url}/technologycategory`)
                .setMethod('get')
                .setContentType('application/json')
                .setError(function () {
                    addDialog('An error has occurred!', 'Please try again later.');
                })
                .setSuccess(function (result) {
                    let rendered = self.temp.render("add-new-technology", "");
                    addDialog("EDIT INFORMATION", rendered);
                    console.log(result)
                    $.each(result, function (idx, item) {
                        let optionRendered = self.temp.render("optionCategory-template", {
                            optionCategoryId: item.id,
                            optionCategoryName: item.name
                        });
                        $("#category-name").append(optionRendered);
                    })

                })
                .ajaxCall();
        };

        // this.addTechListing = function () {
        //     const technologyName = document.getElementById('technologyName').value;
        //     const category = document.getElementById('category-name').value || null;
        //     const metaDescription = document.getElementById('metaDescription').value;
        //     const createdBy = "Chi Pham";
        //     const link = " ";
        //     const createdDate = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
        //     // const fileInput = document.getElementById('thumbnail');
        //     const fileInput = " ";


        //     const formData = new FormData();
        //     formData.append("name", technologyName);
        //     formData.append("description", metaDescription);
        //     formData.append("link", link);
        //     formData.append("TechCategory_ID", category);
        //     formData.append("createBy", createdBy);
        //     formData.append("createDate", createdDate);
        //     formData.append("menu", metaDescription);
        //     // formData.append("thumbnail", fileInput);

        //     if (fileInput.files.length > 0) {
        //         formData.append("thumbnail", fileInput.files[0]);
        //     }

        //     this.ajaxUtil.reset()
        //         .setUrl(`${url}/techlisting`)
        //         .setMethod('post')

        //         .setData(formData)
        //         .setError(function () {
        //             addDialog('An error has occurred!', 'Please try again later.');
        //         })
        //         .setSuccess(function (result) {
        //             console.log(result);
        //             closeDialog();
        //         })
        //         .ajaxCall();
        // }


    };
    $(document).ready(function () {
        new dashboard();
    });
})($);

//////////////////////////////////////////////////////////////////////////////////////
var url = "http://localhost:8080";
var section_id = 24;
//get data
document.addEventListener("DOMContentLoaded", function () {

    fetch(`${url}/techlisting`)
        .then(response => response.json())
        .then(data => {
            const tableBody = document.getElementById("tech-list");
            tableBody.innerHTML = "";

            data.forEach((tech, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>
                         <a href="admin/service" 
                            data-techname ="${tech.technologyName}" 
                            data-techid=${tech.id} 
                            data-techcategory="${tech.technologyCategory.name}"
                            onclick="saveTechnologyName(event)">
                                ${tech.technologyName}
                         </a>
                    </td>
                    <td>${tech.technologyCategory.name}</td>
                    <td>${tech.metaDescription}</td>
                    <td>${tech.createdBy}</td>
                    <td>${tech.createdDate}</td>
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

// "Delete"
function deleteTech(id) {
    if (confirm("Are you sure you want to delete this technology?")) {
        fetch(`${url}/techlisting/${id}`, { method: "DELETE" })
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





// function loadCategory() {
//      console.log("nut12"+ document.querySelector(".category-name"));

//     let rendered = temp.render("add-new-technology", "");
//     addDialog("ADD INFORMATION", rendered);

//     fetch(`${url}/technologycategory`)
//         .then(response => response.json()) 
//         .then(data => {

//             const categorySelect = document.querySelector(".category-name"); // Lấy phần tử đầu tiên
//             categorySelect.innerHTML = ""; 

//             data.forEach(category => {
//                 const option = document.createElement("option");
//                 option.value = category.id; 
//                 option.textContent = category.name;
//                 categorySelect.appendChild(option);
//             });
//         })
//         .catch(error => console.error("Error fetching categories:", error));
// };


// //Add new
// async function submitForm() {
//     const technologyName = document.getElementById('technologyName').value;
//     const category = document.getElementById('category-name').value || null;
//     const metaDescription = document.getElementById('metaDescription').value;
//     const createdBy = "Chi Pham";
//     const link = " ";
//     const createdDate = new Date().toISOString().split('T')[0]  // Định dạng ngày theo YYYY-MM-DD
//     const fileInput = document.getElementById('thumbnail');

//     const formData = new FormData();
//     formData.append("name", technologyName);
//     formData.append("description", metaDescription);
//     formData.append("link", link);
//     formData.append("TechCategory_ID", category);
//     formData.append("createBy", createdBy);
//     formData.append("createDate", createdDate);
//     formData.append("menu", metaDescription);

//     if (fileInput.files.length > 0) {
//         formData.append("thumbnail", fileInput.files[0]);
//     }
//     try {
//         const response = await fetch(`${url}/techlisting`, {
//             method: 'POST',
//             body: formData
//         });

//         if (response.ok) {
//             alert('Service listing saved successfully!');
//             location.reload();
//         } else {
//             let errorData;
//             try {
//                 errorData = await response.json();
//                 console.error('Error data:', errorData);
//                 alert(`Failed to save. Server error: ${response.status} - ${errorData.message || response.statusText}`);
//             } catch (err) {
//                 alert(`Failed to save. Server returned: ${response.status} - ${response.statusText}`);
//             }
//         }
//     } catch (error) {
//         console.error('Error:', error);
//         alert('There was an error with the request.');
//     }
// }

async function submitForm() {
    const technologyName = document.getElementById('technologyName').value;
    const category = document.getElementById('category-name').value || null;
    const metaDescription = document.getElementById('metaDescription').value;
    const createdBy = "Chi Pham";
    const link = " ";
    const createdDate = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    const fileInput = document.getElementById('thumbnail');

    const formData = new FormData();
    formData.append("name", technologyName);
    formData.append("description", metaDescription);
    formData.append("link", link);
    formData.append("TechCategory_ID", category);
    formData.append("createBy", createdBy);
    formData.append("createDate", createdDate);
    formData.append("menu", metaDescription);

    if (fileInput.files.length > 0) {
        formData.append("thumbnail", fileInput.files[0]);
    }

    try {
        // 🟢 Gọi API đầu tiên (techlisting)
        const response = await fetch(`${url}/techlisting`, {
            method: 'POST',
            body: formData
        });

        if (response.ok) {
            const responseData = await response.json();
            console.log(responseData);
            const newId = responseData.id;  // Lấy ID tự động tăng từ phản hồi

            if (!newId) {
                throw new Error("Không tìm thấy ID trong phản hồi.");
            }

            alert(`Service listing saved successfully!`);

            await callTechInfoAPI(newId, "Introduction");
            await callTechInfoAPI(newId, "CTA Banner");
            await callTechInfoAPI(newId, "Key");
            await callTechInfoAPI(newId, "Brand");
            await callTechInfoAPI(newId, "Related new");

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

// ✅ Hàm gọi API thứ hai (techinfo) với FormData
async function callTechInfoAPI(id, name) {
    const formData = new FormData();
    formData.append("Technology_ID", id);  // ID từ API đầu tiên

    // 🟢 Tạo file rỗng (Blob)
    const emptyFile = new Blob([], { type: "application/octet-stream" });
    formData.append("image", emptyFile, "empty.jpg"); // Gửi file rỗng với tên 'empty.jpg'

    formData.append("name", name);  // Truyền tên động

    try {
        const response = await fetch(`${url}/techinfo`, {
            method: 'POST',
            body: formData
        });

        if (response.ok) {
            console.log(`API techinfo call successful for Technology_ID: ${id}, Name: ${name}`);
        } else {
            console.error(`API techinfo failed for Name: ${name}. Status: ${response.status}`);
        }
    } catch (error) {
        console.error(`Error calling techinfo API for Name: ${name}:`, error);
    }
}
function saveTechnologyName(event) {
    event.preventDefault();
    const techName = event.target.getAttribute("data-techname");
    const techId = event.target.getAttribute("data-techid");
    const techCategory = event.target.getAttribute("data-techcategory");

    localStorage.setItem("selectedTech", techName);
    localStorage.setItem("selectedTechId", techId);
    localStorage.setItem("selectedTechCategory", techCategory);

    window.location.href = "admin/technology";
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