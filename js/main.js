const Menu = document.querySelector('.menu');

const NavMenu = document.querySelector('.nav-menu');

Menu.addEventListener('click',()=>{

    Menu.classList.toggle('ativo');

    NavMenu.classList.toggle('ativo');


})
