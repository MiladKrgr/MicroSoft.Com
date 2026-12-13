const openBtn = document.querySelector('.mobileSection');
const closeBtn = document.querySelector('.close-btn');
const mobileMenu = document.querySelector('.container-mobile');


openBtn.addEventListener('click', () => {
    mobileMenu.classList.add('active');
})

closeBtn.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
})

console.log('کلیک شد');
