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


const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
    e.preventDefault(); // to make form not reload after submitting

    // getting the values
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === "") {
        alert("Name cannot be empty!");
        return;
    }

    if (email === "") {
        alert("Enter a valid email address!");
        return;
    }

    if (message === "") {
        alert("Message cannot be empty!");
        return;
    }

    alert("Form submitted successfully!");
});
