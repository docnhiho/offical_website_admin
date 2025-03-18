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

        this.loadClientList = function () {
            fetch(`${url}/ctaform`)
                .then(response => response.json())
                .then(data => {
                    const tableBody = document.getElementById("client-list");
                    tableBody.innerHTML = "";

                    data.forEach((tech, index) => {
                        const row = document.createElement("tr");
                        row.innerHTML = `
                            <td>${index + 1}.</td>
                            <td>${tech.name}</td>
                            <td>${tech.email}</td>
                            <td>${tech.phone}</td>
                            <td>${tech.country}</td>
                            <td>${tech.service}</td>
                            <td>${tech.message}</td>
                            <td>
                                <a class="open-popup-btn fa fa-list" data-idx="${tech.id}"></a>
                            </td>                    
                            <td>
                                <p class="delete-btn fa fa-trash" data-id="${tech.id}"></p>
                            </td>
                        `;
                        tableBody.appendChild(row);
                    });
                })
                .catch(error => console.error("Error fetching data:", error));
        };
        this.deleteMedia = function (id) {
            if (confirm("Are you sure you want to delete this information?")) {
                fetch(`${url}/ctaform/${id}`, { method: "DELETE" })
                    .then(response => {
                        if (response.ok) {
                            // alert("Deleted successfully!");
                            self.loadClientList(); 
                        } else {
                            alert("Failed to delete.");
                        }
                    })
                    .catch(error => console.error("Error deleting data:", error));
            }
        };

        $(document).on("click", ".open-popup-btn", function () {
            var idx = $(this).data("idx");

            fetch(`${url}/ctaform/${idx}`)
                .then(response => response.json())
                .then(tech => {
                    let rendered = temp.render("add-client", "");
                    addDialog("Edit Client", rendered);

                    document.getElementById("productName").innerHTML = `<strong>Tên:</strong> ${tech.name}`;
                    document.getElementById("productEmail").innerHTML = `<strong>Email:</strong> ${tech.email}`;
                    document.getElementById("productPhone").innerHTML = `<strong>Điện thoại:</strong> ${tech.phone}`;
                    document.getElementById("productCountry").innerHTML = `<strong>Quốc gia:</strong> ${tech.country}`;
                    document.getElementById("productService").innerHTML = `<strong>Dịch vụ:</strong> ${tech.service}`;
                    document.getElementById("productMessage").innerHTML = `<strong>Ghi chú:</strong> ${tech.message}`;
                })
                .catch(error => console.error("Error fetching client data:", error));
        });


        $(document).on("click", ".delete-btn.fa-trash", function () {
            var id = $(this).data("id");
            self.deleteMedia(id);
        });
        this.loadClientList();




    };
    $(document).ready(function () {
        new dashboard();
    });
})($);















