// Hiệu ứng thay đổi màu nền Header khi cuộn trang
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.padding = '10px 0';
        header.style.background = '#fff';
    } else {
        header.style.padding = '20px 0';
    }
});

// Smooth Scroll cho các liên kết
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Bạn có thể thêm tính năng Mobile Menu (Burger) tại đây nếu cần
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');

if (burger) {
    burger.addEventListener('click', () => {
        // Logics hiển thị menu cho mobile có thể tùy biến thêm tại đây
        alert('Tính năng Menu đang được cập nhật!');
    });
}