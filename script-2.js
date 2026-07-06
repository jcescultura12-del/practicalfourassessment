function showSection(id){
  document.querySelectorAll(".page").forEach(p=>{
    p.classList.remove("active");
  });
  document.getElementById(id).classList.add("active");
}

const toggle = document.getElementById("themeToggle");

toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  toggle.textContent = document.body.classList.contains("dark-mode")
    ? "☀️"
    : "🌙";
});

const text="BSIT-WMA Student | FEU Tech | Web Developer";
let i=0;

function typing(){
  if(i<text.length){
    document.querySelector(".typing").innerHTML += text[i];
    i++;
    setTimeout(typing,40);
  }
}
typing();

document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  alert("✅ Message sent!");
});