// script/script.js
document.addEventListener('DOMContentLoaded', function () {
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
  
    if (!mobileMenu || !navLinks) {
      // pokud prvek neexistuje, nic neděláme (neházet chybu)
      console.warn('Mobile menu nebo nav-links nebyly nalezeny.');
      return;
    }
  
    mobileMenu.addEventListener('click', function () {
      navLinks.classList.toggle('active');     // otevře/uzavře menu
      mobileMenu.classList.toggle('open');     // přepne animaci hamburgeru
    });
  });
  