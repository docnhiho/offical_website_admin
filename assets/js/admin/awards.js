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
        //ADD NEW
        $('.admin-client-add-content-button').on("click", function () {
            let rendered = temp.render("add-client", "");
            addDialog("ADD NEW", rendered);
        })
     
    };
    $(document).ready(function () {
        new dashboard();
    });
})($);

//Get data table
document.addEventListener("DOMContentLoaded", function () {
    fetch(`${url}/aboutawardrecognition/lang/${langSelected}`)
        .then(response => response.json())
        .then(data => {
            const tableBody = document.getElementById("client-list");
            tableBody.innerHTML = "";

            data.forEach((tech, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${index + 1}.</td>
                    <td>awards${index + 1}.png</td>
                    <td>${tech.name}</td>
                    <td>${tech.description}</td>

                    <td>
                        <p class="delete-btn fa fa-trash" onclick="deleteAward(${tech.id})"></p>
                    </td>

               
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error fetching data:", error));
});
function deleteAward(id) {
    if (confirm("Are you sure you want to delete this awrad?")) {
        fetch(`${url}/aboutawardrecognition/${id}`, { method: "DELETE" })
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
//ADD NEW
async function submitForm() {
    const name = document.getElementById('name').value.trim() || '';
    const description = document.getElementById('description').value.trim();
    const link = document.getElementById('link').value.trim();
    const image = document.getElementById('image');
 


    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("link", link);
    formData.append("lang", langSelected);



    if (image.files.length > 0) {
        formData.append("file", image.files[0]);
    }

    try {
        const response = await fetch(`${url}/aboutawardrecognition/32`, {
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











