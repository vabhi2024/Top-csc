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

// Login UI update karne ka function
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

// Logout UI update karne ka function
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

// Login check function (page load hote hi aur refresh par chalega)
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

// Turant check karein
checkAdminSession();

// Aur safe side ke liye page load hone ke baad bhi check karein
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
