let dark = false;

const themeToggle = document.getElementById('themeToggle');
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

// تغییر تم
themeToggle.addEventListener("click", () => {
    dark = !dark;
    
    if (dark) {
        document.documentElement.style.setProperty("--bg", "#0f172a");
        document.documentElement.style.setProperty("--text", "#f8fafc");
        document.documentElement.style.setProperty("--card", "#1e293b");
        themeToggle.textContent = "☀️"; // آیکون خورشید برای حالت روشن
    } else {
        document.documentElement.style.setProperty("--bg", "#ffffff");
        document.documentElement.style.setProperty("--text", "#111");
        document.documentElement.style.setProperty("--card", "#f1f1f1");
        themeToggle.textContent = "🌙"; // آیکون ماه برای حالت تاریک
    }
});

// منوی همبرگری
menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
});

// بستن منو با کلیک روی لینک‌ها
nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth < 768) {
            nav.classList.remove('active');
        }
    });
});