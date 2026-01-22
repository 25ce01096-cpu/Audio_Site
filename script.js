const themeBtn = document.getElementById('theme-btn');
const body = document.body;

if (document.cookie.includes("theme=dark")) {
    body.classList.add('dark-mode');
    themeBtn.innerText = "Light Mode";
}

themeBtn.onclick = () => {
    body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {
        document.cookie = "theme=dark; max-age=10000; path=/";
        themeBtn.innerText = "Light Mode";
    }
    else {
        document.cookie = "theme=light; max-age=10000; path=/";
        themeBtn.innerText = "Dark Mode";
    }
};

function swap(src) {
    document.getElementById('main-img').src = src;
}