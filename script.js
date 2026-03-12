
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".card");
const hearts = document.querySelectorAll(".heart");

filters.forEach(button => {
    button.addEventListener("click", () => {

        filters.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const value = button.dataset.filter;

        cards.forEach(card => {
            if (value === "all" || card.dataset.type === value) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });

    });
});

// Сердечки
hearts.forEach(heart => {
    heart.addEventListener("click", () => {
        heart.classList.toggle("active");
        heart.textContent = heart.classList.contains("active") ? "❤" : "♡";
    });
});


const scrollTopBtn = document.getElementById("scrollTopBtn");

// Показываем кнопку при прокрутке вниз
window.onscroll = function () {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        scrollTopBtn.style.display = "block";
    } else {
        scrollTopBtn.style.display = "none";
    }
};

// Плавная прокрутка вверх при нажатии
scrollTopBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}); 