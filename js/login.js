// Get modal elements
const modal = document.getElementById("loginModal");
const loginBtn = document.getElementById("loginBtn");
const closeBtn = document.querySelector(".close");

// Open the modal when clicking login button
if (loginBtn) {
    loginBtn.onclick = function () {
        modal.style.display = "block";
    };
}

// Close the modal when clicking the close button
if (closeBtn) {
    closeBtn.onclick = function () {
        modal.style.display = "none";
    };
}

// Close modal if user clicks outside the modal
window.onclick = function (event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
};
