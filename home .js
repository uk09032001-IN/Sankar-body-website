 const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');

  if(navLinks.classList.contains('active')){
    menuBtn.innerHTML = '<i class="fas fa-times"></i>';
  } else {
    menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
  }
});

window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');

  if(window.scrollY > 50){
    navbar.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
  } else {
    navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.08)';
  }
});