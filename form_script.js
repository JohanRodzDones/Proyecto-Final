const form = document.getElementById("form");
const entry1 = document.getElementById("name");
const error1 = document.getElementById("error1");
const entry2 = document.getElementById("email");
const error2 = document.getElementById("error2");
const entry3 = document.getElementById("phone");
const error3 = document.getElementById("error3");
const errorselect = document.getElementById("errorselect");
const sent = document.getElementById("sent");

// Always stops the page from refreshing
form.addEventListener("submit", function (event) {
    event.preventDefault(); 

    const name = entry1.value.trim();
    const email = entry2.value.trim();
    const phone = entry3.value.trim();
    const reason = document.querySelector('input[name="choice"]:checked');

    let isValid = true;

    if (name === "") {
        error1.textContent = "*Write your name";
        isValid = false;
    } else {
        error1.textContent = "";
    }

    if (email === "" || !entry2.checkValidity()) {
        error2.textContent = "*Write your email";
        isValid = false;
    } else {
        error2.textContent = "";
    }

    if (phone === "") {
        error3.textContent = "*Write your phone number";
        isValid = false;
    } else {
        error3.textContent = "";
    }

    if (!reason) {
        errorselect.textContent = "*Select a reason";
        isValid = false;
    } else {
        errorselect.textContent = "";
    }

    if (isValid) {
        const confirmed = confirm("Verified that you have filled everything? Would you still submit?");
        if (confirmed) {
            sent.textContent = "¡Register Complete!";
        } else {
            sent.textContent = "";
        }
    } else {
        sent.textContent = "";
    }
});

function confirmReset() {
    const confirmreset = confirm("Warning: Upon pressing this button, it will reset everything entered in the form. Continue?");
    if (confirmreset) {
        error1.textContent = "";
        error2.textContent = "";
        error3.textContent = "";
        errorselect.textContent = "";
        sent.textContent = "";
    }
    return confirmreset;
}
