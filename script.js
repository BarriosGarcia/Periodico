function toggleMenu(){
document.getElementById("menu").classList.toggle("active");
}

function cerrarMenu(){
document.getElementById("menu").classList.remove("active");
}

function modoOscuro(){
document.body.classList.toggle("dark");
}

const cards=document.querySelectorAll(".card");

window.addEventListener("scroll",()=>{
cards.forEach(c=>{
if(c.getBoundingClientRect().top<500){
c.classList.add("show");
}
});
});

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{
topBtn.style.display=window.scrollY>300?"block":"none";
});

function subir(){
window.scrollTo({top:0,behavior:"smooth"});
}

const informes=document.querySelectorAll(".informes");

window.addEventListener("scroll",()=>{
informes.forEach(i=>{
if(i.getBoundingClientRect().top<500){
i.style.opacity="1";
}
});
});