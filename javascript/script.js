document.addEventListener('DOMContentLoaded', function() {
    const pagination = document.querySelector('.swiper-pagination');
    if (!pagination) return;

    const bullets = pagination.querySelectorAll('.swiper-pagination-bullet');
    let currentIndex = 0; // شروع از دایره اول

    function activateNextBullet() {
        // حذف کلاس active از دایره فعلی
        bullets.forEach(b => b.classList.remove('swiper-pagination-bullet-active'));

        // فعال کردن دایره بعدی
        bullets[currentIndex].classList.add('swiper-pagination-bullet-active');

        console.log("Active bullet index:", currentIndex);

        // **مهم:** اینجا باید کد Swiper برای آپدیت اسلاید رو قرار بدید
        // mySwiper.slideTo(currentIndex);

        // رفتن به دایره بعدی
        currentIndex = (currentIndex + 1) % bullets.length; // چرخش به اول بعد از رسیدن به آخر
    }

    // اجرای تابع activateNextBullet هر 3 ثانیه (3000 میلی ثانیه)
    setInterval(activateNextBullet, 3000);
});




/*کد /*کدهای جاوا اسکریپت زیر برای کلیک روی دایره و سفید شدن انها هستند نه بصورت خودکار بصورت دستی



document.addEventListener('DOMContentLoaded', function() {
  const pagination = document.querySelector('.swiper-pagination'); // پیدا کردن کانتینر pagination
  if (!pagination) return; // اگر pagination وجود نداشت، از تابع خارج شو

  const bullets = pagination.querySelectorAll('.swiper-pagination-bullet');

  bullets.forEach(bullet => {
    bullet.addEventListener('click', function() {
      // حذف کلاس active از تمام bullet ها در این pagination
      bullets.forEach(b => b.classList.remove('swiper-pagination-bullet-active'));

      // اضافه کردن کلاس active به bullet ای که کلیک شده
      this.classList.add('swiper-pagination-bullet-active');

      // (اختیاری) اگر نیاز دارید شماره اسلاید رو هم آپدیت کنید:
      const index = Array.from(bullets).indexOf(this);
      // ایندکس اسلاید انتخاب شده.  باید این مقدار رو به Swiper تون پاس بدید
      // تا اسلاید مربوطه نمایش داده بشه.

      console.log("Slide index:", index); // نمایش ایندکس در کنسول (برای تست)
      // **مهم:** اینجا باید کد مربوط به Swiper رو اضافه کنید تا به اسلاید
      // متناظر با ایندکس `index` بره.
    });
  });
});