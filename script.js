*// Smooth Active Navigation

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (scrollY >= sectionTop) {
            current = section.id;
        }

    });

    navLinks.forEach(link => {

        link.style.color = "#c9d1d9";

        if(link.getAttribute("href") === "#" + current){

            link.style.color = "#58a6ff";

        }

    });

});*