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
        $('.admin-banner-edit-content-button').on("click", function () {
            let rendered = temp.render("edit-infomation", "");
            addDialog("ADD NEW", rendered);
        })
     
    };
    $(document).ready(function () {
        new dashboard();
    });
})($);
var section_Cta = 44;
//Get infomartion
var CtaID = null; 
document.addEventListener("DOMContentLoaded", function () {
    
    fetch(`${url}/section/search?pageId=5&lang=${langSelected}`)
        .then(response => response.json())
        .then(data => {
            if (Array.isArray(data)) {
                const found = data.find(item => item.id != null);
                if (found) {
                    document.querySelector(".headline .headline").textContent = found.headLine || "N/A";
                    document.querySelector(".sub .subheadline").textContent = found.subHeadline || "N/A";
                    document.querySelector(".content-info-description .descriptionmenu").textContent = found.description || "N/A";
                   
                    CtaID = found.id;
                    document.dispatchEvent(new CustomEvent("CtaIDUpdated", { detail: CtaID }));
                }
            }
        })
        .catch(error => console.error("Error fetching service info:", error));
});

//Get Id
document.addEventListener("CtaIDUpdated", (event) => {
    CtaID = event.detail;
});
//EDIT CTA BANNER
async function submitForm() {
    console.log(CtaID)
    const headline = document.getElementById('headlineCta').value.trim() ;
    const subheadline = document.getElementById('subheadlineCta').value.trim();
    const description = document.getElementById('descriptionCta').value.trim();
    const image = document.getElementById('imageCover');

    const formData = new FormData();
    formData.append("headline", headline);
    formData.append("subheadline", subheadline);
    formData.append("description", description);


    if (image.files.length > 0) {
        formData.append("image", image.files[0]);
    }
    try {
        const response = await fetch(`${url}/section/${CtaID}`, {
            method: 'PUT',
            body: formData
        });

        if (response.ok) {
            alert('Cta banner information saved successfully!');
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











