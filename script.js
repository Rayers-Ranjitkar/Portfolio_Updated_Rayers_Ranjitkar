const menuBars = document.getElementById('menuBars');
const closeMenu = document.getElementById('closeMenu');
const navLinks = document.getElementById('navLinks');

menuBars.onclick = () => {
    navLinks.classList.add('show');
    closeMenu.classList.add('show'); //showing the sideMenu bar
    menuBars.style.display = 'none'; //hiding the menu bar onclick
};

closeMenu.onclick = () => {
    navLinks.classList.remove('show');
    closeMenu.classList.remove('show');
    menuBars.style.display = 'block';
};