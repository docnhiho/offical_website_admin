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



        /////////////////////////////////////////////
        // Events

        //EDIT SEO
        $('.admin-seo-setting-content-button').on("click", function () {
            let rendered = temp.render("edit-seo-content", "");
            addDialog("EDIT INFORMATION", rendered);
        })

        //ADD CONTACT
        $('.admin-contact-add-content-button').on("click", function () {
            let rendered = temp.render("add-new-contact", "");
            addDialog("ADD CONTACT", rendered);
        })

        //EDIT CONTACT
        $('.admin-contact-edit-content-button').on("click", function () {
            let rendered = temp.render("edit-new-contact", "");
            addDialog("EDIT CONTACT", rendered);
        })


    };
    $(document).ready(function () {
        new dashboard();
    });
})($);

var section_id = 31;
var seo_id = 5;

//////////////// GET API SEO///////////////////////

//get SEO
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/ceosetting/${seo_id}`)
        .then(response => response.json())
        .then(data => {
            if (data) {
                // Kiểm tra nếu API trả về giá trị hợp lệ thì cập nhật UI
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
    const saveBtn = document.getElementById("save-seo");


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
var sectionId = null;
//Get infomartion
var page_Id = 7
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/section/search?pageId=${page_Id}&lang=${langSelected}`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.name === "Contact");
                if (found) {
                    document.querySelector(".headline .contact").textContent = found.headLine || "N/A";
                    document.querySelector(".sub .contact").textContent = found.subHeadline || "N/A";
                    // document.querySelector(".content-info-description .technology").textContent = found.description || "N/A";
                    sectionId = found.id;
                    document.dispatchEvent(new CustomEvent("IDUpdated", { detail: sectionId }));        
                    console.log("id: ", sectionId)
                }
            }
        })
});
//Get Id
document.addEventListener("IDUpdated", (event) => {
    sectionId = event.detail;
});

//Edit information
async function submitFormEditContact() {
    console.log("id in form : ", sectionId)

    const headline = document.getElementById('headlineEditLivi').value.trim() || '';
    const subheadline = document.getElementById('subheadlineEditLivi').value.trim();

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadline", subheadline);
    // if (icon_display.files.length > 0) {
    //     formData.append("icon_display", icon_display.files[0]); 
    // }
    try {
        const response = await fetch(`${url}/section/${sectionId}`, {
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

//Get table
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/contact/lang/${langSelected}`)
        .then(response => response.json()) // Chuyển dữ liệu API thành JSON
        .then(data => {
            const tableBody = document.getElementById("contact-list");
            tableBody.innerHTML = "";
            const filteredData = data.filter(item => item.session && item.session.id === section_id);

            filteredData.forEach((contact, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>${contact.office}</td>
                    <td>${contact.phoneNumber}</td>
                    <td>${contact.address}</td>

                    <td>
                        <p class="delete-btn fa fa-trash" onclick="deleteContact(${contact.id})"></p>
                    </td>

               
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error fetching data:", error));
});

// "Delete"
function deleteContact(id) {
    if (confirm("Are you sure you want to delete this Contact?")) {
        fetch(`${url}/contact/${id}`, { method: "DELETE" })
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

//ADD NEW CONTACT
async function submitFormContact() {
    const name = document.getElementById('name').value.trim() || '';
    const office = document.getElementById('office').value.trim();
    const phoneNumber = document.getElementById('phoneNumber').value.trim();
    const address = document.getElementById('address').value.trim();
    const link = document.getElementById('link').value.trim();

    const requestData = {
        name: name,
        office: office,
        phoneNumber: phoneNumber,
        address: address,
        mapLink: link,
        lang: langSelected
    };

    try {
        const response = await fetch(`${url}/contact/${section_id}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestData)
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









