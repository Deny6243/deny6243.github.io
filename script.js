// Плавная анимация подсветки логотипа
const logo = document.querySelector('.logo');
setInterval(() => {
  logo.style.textShadow =
    `0 0 10px #00f5ff, 0 0 20px #00f5ff, 0 0 30px #ff00ff`;
  setTimeout(() => {
    logo.style.textShadow = "0 0 10px #00f5ff";
  }, 500);
}, 2000);
