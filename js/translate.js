function googleTranslateElementInit() {
    new google.translate.TranslateElement({
        pageLanguage: 'hi',
        autoDisplay: false
    }, 'google_translate_element');
}

(function () {
    let script = document.createElement("script");
    script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    document.body.appendChild(script);
})();

function changeLang(lang) {
    // Agar user wapas Default (Hindi) select kare to translation cookie clear karke reload karein
    if (lang === 'hi') {
        document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=" + location.hostname;
        location.reload();
        return;
    }

    let interval = setInterval(() => {
        let combo = document.querySelector(".goog-te-combo");

        if (combo) {
            combo.value = lang;
            combo.dispatchEvent(new Event("change"));
            clearInterval(interval);
        }
    }, 300);

    setTimeout(() => clearInterval(interval), 5000);
}

document.getElementById("langSelect").addEventListener("change", function () {
    changeLang(this.value);
});

// Page load hone par agar pehle se koi language selected hai to dropdown ko sync rakhein
window.addEventListener("load", function () {
    let match = document.cookie.match(/googtrans=\/hi\/([^;]+)/);
    if (match && match[1]) {
        let select = document.getElementById("langSelect");
        if (select) {
            select.value = match[1];
        }
    }
});
