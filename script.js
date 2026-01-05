const menuBtn = document.querySelector(".menu-btn")
const menuBtnImg = document.querySelector(".menu-btn img")
const nav = document.querySelector("nav")

menuBtn.addEventListener("click",()=>{
    if(nav.classList.contains("nav--open")){
    menuBtnImg.setAttribute("src","./assets/icon-hamburger.svg")
    nav.classList.remove("nav--open")
    }else{
    nav.classList.add("nav--open")
    menuBtnImg.setAttribute("src","./assets/icon-close.svg")
}
})