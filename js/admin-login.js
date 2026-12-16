const modal = document.getElementById("loginModal");
const loginBtn = document.getElementById("loginBtn");
const closeBtn = document.querySelector(".close");

// Popup open/close
if (loginBtn) {
    loginBtn.onclick = function () {
        modal.style.display = "block";
    };
}

if (closeBtn) {
    closeBtn.onclick = function () {
        modal.style.display = "none";
    };
}

window.onclick = function (event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
};

// Login UI update
function setLoggedInUI() {
    const logoImg = document.getElementById("headerLogoImg");
    const adminText = document.getElementById("adminHeaderText");
    const loginSec = document.getElementById("loginSection");
    const logoutSec = document.getElementById("logoutSection");

    if (logoImg) logoImg.style.display = "none";
    if (adminText) adminText.style.display = "inline-block";
    if (loginSec) loginSec.style.display = "none";
    if (logoutSec) logoutSec.style.display = "block";
}

// Logout UI update
function setLoggedOutUI() {
    const logoImg = document.getElementById("headerLogoImg");
    const adminText = document.getElementById("adminHeaderText");
    const loginSec = document.getElementById("loginSection");
    const logoutSec = document.getElementById("logoutSection");

    if (logoImg) logoImg.style.display = "inline-block";
    if (adminText) adminText.style.display = "none";
    if (loginSec) loginSec.style.display = "block";
    if (logoutSec) logoutSec.style.display = "none";
}

// Check session on load / refresh
function checkAdminSession() {
    try {
        if (localStorage.getItem("isAdminLoggedIn") === "true") {
            setLoggedInUI();
        } else {
            setLoggedOutUI();
        }
    } catch (e) {
        console.log("LocalStorage error:", e);
    }
}

checkAdminSession();
window.addEventListener("load", checkAdminSession);

// Admin Login Function
function handleAdminLogin() {
    const user = document.getElementById("adminUser").value.trim();
    const pass = document.getElementById("adminPass").value.trim();
    const errorMsg = document.getElementById("loginError");

    if (user === "7054033320" && pass === "Abhi#2027") {
        localStorage.setItem("isAdminLoggedIn", "true");
        if (errorMsg) errorMsg.style.display = "none";
        document.getElementById("adminUser").value = "";
        document.getElementById("adminPass").value = "";
        setLoggedInUI();
        if (modal) modal.style.display = "none";
    } else {
        if (errorMsg) errorMsg.style.display = "block";
    }
}

// Admin Logout Function
function handleAdminLogout() {
    localStorage.removeItem("isAdminLoggedIn");
    setLoggedOutUI();
    if (modal) modal.style.display = "none";
}

// Password Show/Hide Toggle Function
function togglePasswordVisibility() {
    const passInput = document.getElementById("adminPass");
    const eyeOpen = document.getElementById("eyeOpenIcon");
    const eyeClose = document.getElementById("eyeCloseIcon");

    if (passInput.type === "password") {
        passInput.type = "text";
        eyeOpen.style.display = "block";
        eyeClose.style.display = "none";
    } else {
        passInput.type = "password";
        eyeOpen.style.display = "none";
        eyeClose.style.display = "block";
    }
}
