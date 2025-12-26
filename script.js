const btn = document.getElementById("btnRotate");
const cat = document.getElementById("svgCat");

let angle = 0;

btn.addEventListener("click", () => {
  angle += 25;
  cat.style.transform = `rotate(${angle}deg)`;
});
