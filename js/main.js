//HAMBURGER MENÜ
let buton = document.querySelector(".hamburger");
let menu = document.querySelector("header nav");

buton.addEventListener("click", function () {
    menu.classList.toggle("acik");
});

