// for navbar
document.addEventListener("DOMContentLoaded",()=>{
const menu = 
document.querySelector("nav ul");
const menuIcon=document.querySelector(".menu-icon");

menuIcon.addEventListener("click",()=>{
  menu.classList.toggle("active");
});
});
