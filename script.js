const hamburger= document.querySelector(".button");
const menu= document.querySelector(".menu");

hamburger.addEventListener("click",()=>{
   menu.classList.toggle("active");
});