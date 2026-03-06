// smooth scroll

document.querySelectorAll('.nav-links a').forEach(link => {

link.addEventListener('click', e => {

e.preventDefault();

document.querySelector(link.getAttribute('href'))
.scrollIntoView({behavior:'smooth'});

});

});


// navbar shadow

window.addEventListener("scroll", () => {

const nav=document.querySelector(".navbar");

nav.classList.toggle("nav-shadow",window.scrollY>50);

});


// typing animation

const text="Java Backend Developer | Spring Boot | REST APIs";

let i=0;

function typing(){

if(i<text.length){

document.getElementById("typing").innerHTML+=text.charAt(i);

i++;

setTimeout(typing,60);

}

}

typing();


// contact form alert

document.querySelector(".contact-form")
.addEventListener("submit",function(e){

e.preventDefault();

alert("Thank you! Your message has been sent.");

});