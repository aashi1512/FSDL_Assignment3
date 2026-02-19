console.log("JS connected");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passInput = document.getElementById("pass");
const mobInput = document.getElementById("mob");
const submitBtn = document.getElementById("submitBtn");

const popup = document.getElementById("popup");
const popupMessage = document.getElementById("popupMessage");

submitBtn.addEventListener("click", function () {

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passInput.value.trim();
    const mobile = mobInput.value.trim();

    if (name === "" || email === "" || password === "" || mobile === "") {
        showPopup("All fields are required");
        return;
    }

    if (password.length < 6) {
        showPopup("Password must be at least 6 characters");
        return;
    }

    if (mobile.length !== 10 || isNaN(mobile)) {
        showPopup("Enter valid 10-digit mobile number");
        return;
    }

    showPopup("Form submitted successfully!");
});

function showPopup(message) {
    popupMessage.textContent = message;
    popup.classList.remove("hidden");
}

function closePopup() {
    popup.classList.add("hidden");
}
