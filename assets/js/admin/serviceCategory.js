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

 

        // Events

        // <!-- ADD NEW TECHNOLOGY PAGE -->

        $('.technology-listing--content-button').on("click", function () {
            let rendered = temp.render("add-new-technology", "");
            addDialog("EDIT INFORMATION", rendered);
        })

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


var section_id = 23;
//get data
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/servicecategory/lang/${langSelected}`)
        .then(response => response.json()) 
        .then(data => {
            const tableBody = document.getElementById("tech-category");
            tableBody.innerHTML = ""; 

            data.forEach((tech, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>${tech.name}</td>
                    <td>${tech.note}</td>
                    <td> - </td>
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

function saveServiceName(event) {
    event.preventDefault();
    const serviceName = event.target.getAttribute("data-name");
    const serviceID = event.target.getAttribute("data-id");

    localStorage.setItem("selectedService", serviceName);
    localStorage.setItem("selectedServiceId", serviceID);

    window.location.href = "admin/service";
}

function viewTech(id) {
    alert("View technology with ID: " + id);
}

// Hàm xử lý khi nhấn vào "Delete"
function deleteTech(id) {
    if (confirm("Are you sure you want to delete this technology?")) {
        fetch(`http://localhost:8080/servicecategory/${id}`, { method: "DELETE" })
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

window.onload = function() {
    const createdDate = document.getElementById('createdDate');
    const today = new Date().toISOString().split('T')[0];  
    createdDate.value = today;
};

// //Add new
async function submitForm() {
    // Lấy dữ liệu từ form
    const name = document.getElementById('name').value;
    const note = document.getElementById('note').value ;
    // const createBy = "Chi Pham"
    const createDate = new Date().toISOString().split('T')[0];  

    const data = {
        name: name,
        note: note,
        createBy: "Dr. James",
        createDate: createDate,
        lang : langSelected
    };

    try {
        // Gửi yêu cầu POST đến API
        const response = await fetch('http://localhost:8080/servicecategory', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (response.ok) {
            alert('Service information saved successfully!');
            location.reload();
        } else {
            const errorData = await response.json();
            console.error('Error data:', errorData);
            alert(`Failed to save the information. Server returned: ${response.status} - ${response.statusText}`);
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