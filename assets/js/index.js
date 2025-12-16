document.getElementById("theme-toggle-button").addEventListener('click',function(){
    document.documentElement.classList.toggle("dark");
})
var sections = document.querySelectorAll("section");
var navLinks = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", function () {
let currentSection = "";
sections.forEach(section => {
    if (scrollY >= section.offsetTop - 120) { 
    currentSection = section.id;
    }
});
navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentSection}`) {
    link.classList.add("active");
    }
});
});
const portfolioFilter = document.querySelectorAll("button.portfolio-filter");
const portfolioItems = document.querySelectorAll(".portfolio-item");
portfolioFilter.forEach(btn => {
    btn.addEventListener("click", function() {


        portfolioFilter.forEach(b => {
            b.classList.remove("active","bg-linear-to-r","from-primary","to-secondary","hover:shadow-primary/50","hover:shadow-lg");
        b.classList.add(
"portfolio-filter",
  "px-8",
  "py-3",
  "rounded-xl",
  "bg-white",
  "dark:bg-slate-800",
  "text-slate-600",
  "dark:text-slate-300",
  "font-bold",
  "transition-all",
  "duration-300",
  "hover:bg-slate-100",
  "dark:hover:bg-slate-700",
  "border",
  "border-slate-300",
  "dark:border-slate-700"
);

});
btn.classList.add("active","bg-linear-to-r","from-primary","to-secondary","hover:shadow-primary/50","hover:shadow-lg");
        var filter = btn.getAttribute("data-filter");
        portfolioItems.forEach(item => {
            var category = item.getAttribute("data-category");
            if (filter === "all" || category === filter) {
                item.style.display = "block"; 
            } else {
                item.style.display = "none"; 
            }
        });
    });
});
const carousel = document.getElementById("testimonials-carousel");
const nextBtn = document.getElementById("next-testimonial");
const prevBtn = document.getElementById("prev-testimonial");
const cards = Array.from(document.querySelectorAll(".testimonial-card"));
const carouselWidth = carousel.offsetWidth;
const carouselIndicator= Array.from(document.querySelectorAll("button.carousel-indicator"));
let index = 0; 
function updateCarousel() {
  const visible = 3;
  const maxIndex = cards.length - visible;


  if (index > maxIndex) index = 0;
  if (index < 0) index = maxIndex;


  cards.forEach(card => card.style.display = "none");


  for (let i = 0; i < visible; i++) {
    let current = index + i;
    if (current >= cards.length){
    current = current - cards.length; 
    }
         
    cards[current].style.display = "block";
  }
}
nextBtn.addEventListener("click", () => {
  index++;
  updateCarousel();
});
prevBtn.addEventListener("click", () => {
  index--;
  updateCarousel();
});
updateCarousel();
carouselIndicator.forEach(button => {
button.addEventListener("click", function(e) {
carouselIndicator.forEach(btn => btn.style.backgroundColor = "");
    e.target.style.backgroundColor = "#6965F2";
    const label = e.target.getAttribute("aria-label"); 
    cards.forEach(card => card.style.display = "none"); 
    let startIndex;
    switch(label) {
    case "التوصية 1": startIndex = 0; break;
    case "التوصية 2": startIndex = 1; break;
    case "التوصية 3": startIndex = 2; break;
    case "التوصية 4": startIndex = 3; break;
    default: startIndex = 0;
    }
    for (let i = 0; i < 4; i++) {
let current = startIndex + i;
if (current >= cards.length) {
current = current - cards.length-2; 
}
cards[current].style.display = "block";
}
e.target.style.backgroundColor="none"
});
});
let settings=  document.getElementById("settings-toggle");
let sidebar= document.getElementById("settings-sidebar");
let close = document.getElementById("close-settings");
settings.addEventListener('click',function(){
sidebar.classList.remove("translate-x-full")
settings.classList.remove("fixed");
})
close.addEventListener('click',function(){
    sidebar.classList.add("translate-x-full")
    settings.classList.add("fixed");
})
const fontbtn= Array.from(document.querySelectorAll("button.font-option"));
fontbtn.forEach(btn=>{
    btn.addEventListener("click",function(){
        let fontTupe= btn.getAttribute("data-font");
        document.body.classList.remove("font-tajawal","font-alexandria","font-cairo");
    if(fontTupe==="tajawal"){
        document.body.classList.add("font-tajawal");
    }
    if(fontTupe==="alexandria"){
    document.body.classList.add("font-alexandria");
    }
    if(fontTupe==="cairo"){
    document.body.classList.add("font-cairo");
    }
    })
}) 



// const changecolor= Array.from(document.querySelectorAll(".changecolor"));
// changecolor.forEach(btn=>{
//     btn.addEventListener("click",()=>{
//         let color= btn.getAttribute("style");
//         let  colorCode;
//     switch (color) {
//     case "background-color: #7D86FF;":
//     colorCode = "#7D86FF";
//     break;
//     case "background-color: #F35E53;":
//     colorCode = "#F35E53";
//     break;
//     case "background-color: #05A271;":
//     colorCode = "#05A271";
//     break;
//     case "background-color: #2499E7;":
//     colorCode = "#2499E7";
//     break;
//     case "background-color: #EC4249;":
//     colorCode = "#EC4249";
//     break;
//     case "background-color: #EB680E;":
//     colorCode = "#EB680E";
//     break;
// }
// document.documentElement.style.setProperty("--bg-color", colorCode);
// document.documentElement.style.setProperty("--text-color", colorCode);
//     })
// })


const changecolor = Array.from(document.querySelectorAll(".changecolor"));

changecolor.forEach(btn => {
  btn.addEventListener("click", () => {

    let color = btn.getAttribute("style"); // ✅ string
    let colorCode;

    switch (color) {
      case "background-color: #7D86FF;":
        colorCode = "#7D86FF";
        break;

      case "background-color: #05A271;":
        colorCode = "#05A271";
        break;

      case "background-color: #2499E7;":
        colorCode = "#2499E7";
        break;

      case "background-color: #EC4249;":
        colorCode = "#EC4249";
        break;

      case "background-color: #EB680E;":
        colorCode = "#EB680E";
        break;

      default:
        return;
    }

    document.documentElement.style.setProperty("--bg-color", colorCode);
    document.documentElement.style.setProperty("--text-color", colorCode);

  });
});

document.getElementById('reset-settings').addEventListener('click',()=>{
    document.documentElement.style.setProperty("--bg-color", "#7D86FF");
document.documentElement.style.setProperty("--text-color","#7D86FF");
})
