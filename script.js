const savedTheme = localStorage.getItem("theme");

if (savedTheme === "true") {
    document.body.classList.add("light-theme");
}
document.addEventListener("DOMContentLoaded", function () {

const togglePassword = document.getElementById("togglePassword");
const passwordField = document.getElementById("passwordField");

window.toggleTheme = function() {
    document.body.classList.toggle("light-theme");

    const icon = document.getElementById("themeIcon");

    if (document.body.classList.contains("light-theme")) {
        icon.classList.remove("ri-sun-line");
        icon.classList.add("ri-moon-line");
    } else {
        icon.classList.remove("ri-moon-line");
        icon.classList.add("ri-sun-line");
    }localStorage.setItem("theme", document.body.classList.contains("light-theme"));
}

const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");
const signupFields = document.getElementById("signupFields");
const phoneField = document.getElementById("phoneField");
const submitBtn = document.getElementById("submitBtn");

let isSignup = false;

loginTab.onclick = function () {
    loginTab.classList.add("active");
    signupTab.classList.remove("active");

    signupFields.classList.add("hidden");
    phoneField.classList.add("hidden");

    submitBtn.textContent = "LOGIN";
    isSignup = false;
};

signupTab.onclick = function () {
    signupTab.classList.add("active");
    loginTab.classList.remove("active");

    signupFields.classList.remove("hidden");
    phoneField.classList.remove("hidden");

    submitBtn.textContent = "REGISTER";
    isSignup = true;
};

const form = document.querySelector(".form");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.querySelector("input[type='email']").value;
    const password = passwordField.value;

    if (!email || !password) {
        alert("Fill all data");
        return;
    }

    if (isSignup) {
        const firstName = document.getElementById("firstName").value;
        const lastName = document.getElementById("lastName").value;
        const phone = document.getElementById("phone").value;
        const title = document.getElementById("title").value;

        if (!firstName || !lastName || !phone) {
            alert("Fill all data");
            return;
        }

        localStorage.setItem(email, password);
        localStorage.setItem("currentUser", email);
        localStorage.setItem(email + "_name", firstName + " " + lastName);
        localStorage.setItem(email + "_phone", phone);
        localStorage.setItem(email + "_title", title);

        alert("Account created");
        showUser();

    } else {
        const saved = localStorage.getItem(email);

        if (!saved) {
            alert("Account not found");
        } else if (saved !== password) {
            alert("Wrong password");
        } else {
            localStorage.setItem("currentUser", email);
            alert("Login successful");
            showUser();
        }
    }
});

function showUser() {
    const user = localStorage.getItem("currentUser");
}

window.openAccount = function () {
    const user = localStorage.getItem("currentUser");
    if (!user) {
        alert("You are not logged in");
        return;
    }

    document.getElementById("accountBox").classList.remove("hidden");

    document.getElementById("accEmail").textContent = "Email: " + user;

    const name = localStorage.getItem(user + "_name") || "---";
    const phone = localStorage.getItem(user + "_phone") || "---";
    const title = localStorage.getItem(user + "_title") || "---";

    document.getElementById("accName").textContent = "Name: " + name;
    document.getElementById("accPhone").textContent = "Phone: " + phone;
    document.getElementById("accTitle").textContent = "Title: " + title;
};

window.closeAccount = function () {
    document.getElementById("accountBox").classList.add("hidden");
};

});