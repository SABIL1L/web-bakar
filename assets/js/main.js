/* ==========================================================
   HEADER SCROLL
========================================================== */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});


/* ==========================================================
   GALLERY
========================================================== */

const mainImage = document.querySelector("#main-image");

const thumbnails = document.querySelectorAll(".gallery-thumbnail img");

if(thumbnails.length){

    thumbnails[0].classList.add("active");

}

thumbnails.forEach((thumb) => {

    thumb.addEventListener("click", () => {

        mainImage.style.opacity = 0;

        setTimeout(()=>{

            mainImage.src = thumb.src;

            mainImage.alt = thumb.alt;

            mainImage.style.opacity = 1;

        },150);

        thumbnails.forEach((img)=>{

            img.style.opacity=".55";

        });

        thumbnails.forEach((img)=>{

            img.classList.remove("active");

        });

        thumb.classList.add("active");

    });

});


/* ==========================================================
   FAQ
========================================================== */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item)=>{

    const question = item.querySelector(".faq-question");

    const answer = item.querySelector(".faq-answer");

    question.addEventListener("click",()=>{

        const active = document.querySelector(".faq-item.active");

        if(active && active !== item){

            active.classList.remove("active");

            active.querySelector(".faq-answer").style.maxHeight = null;

        }

        item.classList.toggle("active");

        if(item.classList.contains("active")){

            answer.style.maxHeight = answer.scrollHeight + "px";

        }else{

            answer.style.maxHeight = null;

        }

    });

});


/* ==========================================================
   ACTIVE NAV
========================================================== */

const sections = document.querySelectorAll("section[id]");

const navLinks = document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const top = section.offsetTop-120;

        const height = section.offsetHeight;

        if(scrollY >= top){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});

/* ==========================================================
   MOBILE MENU
========================================================== */

const menuToggle = document.querySelector(".menu-toggle");

const navMenu = document.querySelector(".nav-menu");

menuToggle.addEventListener("click",()=>{

    navMenu.classList.toggle("active");

});

document.querySelectorAll(".nav-menu a").forEach(link=>{

    link.addEventListener("click",()=>{

        navMenu.classList.remove("active");

    });

});

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

backToTop.onclick = function () {
    console.log("clicked");
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};