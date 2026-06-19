document.addEventListener("DOMContentLoaded", function () {

    // ----------------------------
    // LIGHTBOX (safe init)
    // ----------------------------
    if (typeof lightbox !== "undefined") {
        lightbox.option({
            resizeDuration: 200,
            wrapAround: true,
            fadeDuration: 300
        });
    }

    // ----------------------------
    // ENQUIRY FORM VALIDATION
    // ----------------------------
    let form = document.getElementById("enquiryForm");

    if (form) {
        form.addEventListener("submit", function (event) {

            let fullNameEl = document.querySelector('input[name="full_name"]');
            let surnameEl = document.querySelector('input[name="surname"]');
            let phoneEl = document.querySelector('input[name="phone"]');
            let enquiryEl = document.querySelector('textarea[name="inquiry"]');

            if (!fullNameEl || !surnameEl || !phoneEl || !enquiryEl) return;

            let fullName = fullNameEl.value.trim();
            let surname = surnameEl.value.trim();
            let phone = phoneEl.value.trim();
            let enquiry = enquiryEl.value.trim();

            // Empty check
            if (fullName === "" || surname === "" || phone === "" || enquiry === "") {
                alert("Please fill in all fields.");
                event.preventDefault();
                return;
            }

            // Phone validation (10–15 digits)
            let phonePattern = /^[0-9]{10,15}$/;

            if (!phonePattern.test(phone)) {
                alert("Please enter a valid phone number (10-15 digits).");
                event.preventDefault();
                return;
            }

            alert("Enquiry submitted successfully!");
        });
    }

    // ----------------------------
    // SHOW INFO
    // ----------------------------
    window.showInfo = function () {
        let el = document.getElementById("extraInfo");
        if (el) {
            el.style.display = "block";
        }
    };

    // ----------------------------
    // DARK MODE TOGGLE
    // ----------------------------
    window.toggleTheme = function () {
        document.body.classList.toggle("dark-mode");
    };

    // ----------------------------
    // SEARCH FILTER (SERVICES)
    // ----------------------------
    window.searchServices = function () {
        let inputEl = document.getElementById("search");
        let items = document.querySelectorAll("#servicesList li");

        if (!inputEl || !items) return;

        let input = inputEl.value.toLowerCase();

        items.forEach(item => {
            item.style.display = item.textContent.toLowerCase().includes(input)
                ? ""
                : "none";
        });
    };

});
document.addEventListener("DOMContentLoaded", function () {

    let form = document.getElementById("contactForm");
    let result = document.getElementById("result");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            let name = document.getElementById("name").value.trim();
            let email = document.getElementById("email").value.trim();
            let phone = document.getElementById("phone").value.trim();
            let message = document.getElementById("message").value.trim();

            // ---------------------------
            // EMPTY FIELD CHECK
            // ---------------------------
            if (name === "" || email === "" || phone === "" || message === "") {
                result.style.color = "red";
                result.textContent = "Please fill in all fields.";
                return;
            }

            // ---------------------------
            // EMAIL VALIDATION
            // ---------------------------
            let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                result.style.color = "red";
                result.textContent = "Please enter a valid email address.";
                return;
            }

            // ---------------------------
            // PHONE VALIDATION (10–15 digits)
            // ---------------------------
            let phonePattern = /^[0-9]{10,15}$/;

            if (!phonePattern.test(phone)) {
                result.style.color = "red";
                result.textContent = "Please enter a valid phone number (10–15 digits).";
                return;
            }

            // ---------------------------
            // SUCCESS MESSAGE
            // ---------------------------
            result.style.color = "green";
            result.textContent = "Thank you! Your message has been sent.";

            // Reset form
            form.reset();
        });
    }

});
document.addEventListener("DOMContentLoaded", function () {

    // -----------------------------
    // STATUS MESSAGE
    // -----------------------------
    const status = document.getElementById("status");
    if (status) {
        status.textContent = "Welcome to Bakers Bin Services!";
    }

    // -----------------------------
    // DARK MODE (with saving)
    // -----------------------------
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    window.toggleTheme = function () {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
        } else {
            localStorage.setItem("theme", "light");
        }
    };

    // -----------------------------
    // SEARCH + HIGHLIGHT
    // -----------------------------
    window.searchServices = function () {

        const input = document.getElementById("search").value.toLowerCase();
        const items = document.querySelectorAll(".card ul li");

        items.forEach(item => {

            let text = item.textContent.toLowerCase();

            if (text.includes(input)) {
                item.style.display = "";
                item.style.background = input ? "yellow" : "transparent";
            } else {
                item.style.display = "none";
            }
        });
    };

    // -----------------------------
    // FILTER BUTTONS (category system)
    // -----------------------------
    window.filterServices = function (type) {

        const items = document.querySelectorAll(".card ul li");

        items.forEach(item => {

            const text = item.textContent.toLowerCase();

            if (type === "all") {
                item.style.display = "";
            }
            else if (type === "core" && text.includes("custom") || text.includes("delivery") || text.includes("workshop")) {
                item.style.display = "";
            }
            else if (type === "shop" && text.includes("bulk") || text.includes("gift") || text.includes("sunday")) {
                item.style.display = "";
            }
            else {
                item.style.display = "none";
            }
        });
    };

    // -----------------------------
    // CLICK TO TOGGLE DETAILS
    // -----------------------------
    const items = document.querySelectorAll(".card ul li");

    items.forEach(item => {
        item.style.cursor = "pointer";

        item.addEventListener("click", function () {
            this.classList.toggle("active-item");
        });
    });

});
document.addEventListener("DOMContentLoaded", function () {

    // -----------------------------
    // CHANGE TITLE DYNAMICALLY
    // -----------------------------
    const title = document.querySelector("h1");

    if (title) {
        title.textContent = " Bakers Bin 🧁";
    }

    // -----------------------------
    // FADE-IN PAGE ANIMATION
    // -----------------------------
    const container = document.querySelector(".container");

    if (container) {
        container.style.opacity = "0";
        container.style.transform = "translateY(20px)";
        container.style.transition = "all 1s ease";

        setTimeout(() => {
            container.style.opacity = "1";
            container.style.transform = "translateY(0)";
        }, 200);
    }

    // -----------------------------
    // CLICK HIGHLIGHT FOR LIST ITEMS
    // -----------------------------
    const listItems = document.querySelectorAll(".container ul li");

    listItems.forEach(item => {
        item.style.cursor = "pointer";

        item.addEventListener("click", function () {

            // toggle highlight
            this.classList.toggle("active-item");
        });
    });

});
document.getElementById("bookingForm").addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("bookingMessage").innerHTML =
        "Thank you! Your booking request has been submitted.";
});