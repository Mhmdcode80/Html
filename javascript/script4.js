const contentElement = document.querySelector('.content'); // انتخاب عنصر .content

const appearOptions = {
    threshold: 0.5 // وقتی 50% از عنصر وارد صفحه شد
};

const appearOnScroll = new IntersectionObserver(function(
    entries,
    appearOnScroll
) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('active');
            appearOnScroll.unobserve(entry.target); // بعد از فعال شدن، دیگر نیازی به مشاهده نیست
        }
    });
}, appearOptions);

appearOnScroll.observe(contentElement); // مشاهده عنصر .content