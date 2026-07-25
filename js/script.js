// ==============================
// HAMBURGER MENU
// ==============================

const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {

    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");

});

document.querySelectorAll(".nav-menu a").forEach(link => {

    link.addEventListener("click", () => {

        hamburger.classList.remove("active");
        navMenu.classList.remove("active");

    });

});

// ==============================
// HEADER SCROLL
// ==============================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});

// ==============================
// ACTIVE NAV LINK
// ==============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ==============================
// SCROLL REVEAL
// ==============================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.15

});

document.querySelectorAll(

".section-title,.about-card,.info-card,.passion-card,.skill-category,.project-card,.contact-card"

).forEach(el => {

    el.classList.add("hidden");

    observer.observe(el);

});



// ===============================
// BACKGROUND GLOW PARALLAX
// ===============================

const glow1 = document.querySelector(".glow-1");
const glow2 = document.querySelector(".glow-2");
const glow3 = document.querySelector(".glow-3");

document.addEventListener("mousemove",(e)=>{

const x=e.clientX/window.innerWidth;
const y=e.clientY/window.innerHeight;

glow1.style.transform=
`translate(${x*40}px,${y*40}px)`;

glow2.style.transform=
`translate(${-x*50}px,${-y*40}px)`;

glow3.style.transform=
`translate(${x*20}px,${-y*20}px)`;

});

// ======================
// TYPING EFFECT
// ======================

const words = [

"Fresh Graduate in Informatics Engineering",

"UI/UX Designer",

"Machine Learning Enthusiast",

"Web Developer"

];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function type(){

const currentWord = words[wordIndex];

if(!deleting){

typing.textContent = currentWord.substring(0,charIndex++);

if(charIndex > currentWord.length){

deleting = true;

setTimeout(type,1500);

return;

}

}else{

typing.textContent = currentWord.substring(0,charIndex--);

if(charIndex < 0){

deleting = false;

wordIndex++;

if(wordIndex >= words.length){

wordIndex = 0;

}

}

}

setTimeout(type,deleting ? 45 : 90);

}

type();

/* ==========================
   PROJECT IMAGE LIGHTBOX
========================== */

const projectImages = document.querySelectorAll(".project-preview");

const imageLightbox = document.getElementById("imageLightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxClose = document.getElementById("lightboxClose");


projectImages.forEach(function(image) {

    image.addEventListener("click", function() {

        lightboxImage.src = image.src;

        lightboxImage.alt = image.alt;

        imageLightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


/* CLOSE BUTTON */

lightboxClose.addEventListener("click", function() {

    closeLightbox();

});


/* CLICK OUTSIDE IMAGE */

imageLightbox.addEventListener("click", function(event) {

    if (event.target === imageLightbox) {

        closeLightbox();

    }

});


/* ESC KEY */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeLightbox();

    }

});


/* CLOSE FUNCTION */

function closeLightbox() {

    imageLightbox.classList.remove("active");

    document.body.style.overflow = "";

}