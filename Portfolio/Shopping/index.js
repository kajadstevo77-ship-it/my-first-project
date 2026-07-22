// =========================
// HERO CAROUSEL
// =========================

const slides = document.querySelector(".slides");

const slideCount = document.querySelectorAll(".slide").length;


let index = 0;



function showSlide(){

slides.style.transform =
`translateX(-${index * 100}%)`;

}



// Next button

document.querySelector(".next")
.addEventListener("click",()=>{

index++;

if(index >= slideCount){

index = 0;

}

showSlide();

});



// Previous button

document.querySelector(".prev")
.addEventListener("click",()=>{

index--;

if(index < 0){

index = slideCount - 1;

}

showSlide();

});



// Automatic movement

setInterval(()=>{

index++;

if(index >= slideCount){

index = 0;

}

showSlide();


},5000);