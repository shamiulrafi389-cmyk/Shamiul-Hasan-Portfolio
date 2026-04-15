// Typing
const text = "Electrical Engineering Student";
let i = 0;

function typing(){
  if(i < text.length){
    document.querySelector(".typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typing, 40);
  }
}
typing();

// Loader FIX
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  loader.style.opacity = "0";

  setTimeout(()=>{
    loader.style.display = "none";
  },500);
});
