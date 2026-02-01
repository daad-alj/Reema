const confettiBtn = document.getElementById("confettiBtn");
const pepBtn = document.getElementById("pepBtn");
const noteBtn = document.getElementById("noteBtn");
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");

const popup = document.getElementById("popup");
const chips = document.querySelectorAll(".chip");

const meterFill = document.getElementById("meterFill");
const meterText = document.getElementById("meterText");

const quoteBox = document.getElementById("quoteBox");

let meter = 72;

const pepTalks = [
  "You’re not asking for luck — you’re showing up with skill. That’s stronger. ✨",
  "One application at a time. One step at a time. You’re doing amazing. 🤍",
  "Your future company is going to be so lucky to have you. 💼🌟",
  "Industrial engineering brain + Reema determination = unstoppable. ⚙️🔥",
  "Rejections are redirections. Your place is coming. 💛",
  "You don’t need to feel ready. You just need to keep going. You are. 🌷"
];

function setMeter(value){
  meter = Math.max(0, Math.min(100, value));
  meterFill.style.width = meter + "%";
  meterText.textContent = meter + "%";
}

function sparkleBurst(x, y){
  const count = 20;
  for(let i=0;i<count;i++){
    const s = document.createElement("div");
    s.className = "spark";
    s.style.left = x + "px";
    s.style.top = y + "px";
    s.style.setProperty("--dx", (Math.random()*140 - 70) + "px");
    s.style.setProperty("--dy", (Math.random()*140 - 90) + "px");
    document.body.appendChild(s);
    setTimeout(()=> s.remove(), 900);
  }
}

confettiBtn.addEventListener("click", (e)=>{
  const rect = e.target.getBoundingClientRect();
  sparkleBurst(rect.left + rect.width/2, rect.top + rect.height/2 + window.scrollY);

  setMeter(meter + 6);
  quoteBox.textContent = "“We believe in you, Reema. Keep going.” 💛";
});

pepBtn.addEventListener("click", (e)=>{
  const talk = pepTalks[Math.floor(Math.random() * pepTalks.length)];
  quoteBox.textContent = "“" + talk + "”";
  setMeter(meter + 4);

  const rect = e.target.getBoundingClientRect();
  sparkleBurst(rect.left + rect.width/2, rect.top + rect.height/2 + window.scrollY);
});

chips.forEach(chip=>{
  chip.addEventListener("click", (e)=>{
    popup.textContent = e.target.dataset.msg;
    setMeter(meter + 3);
  });
});

noteBtn.addEventListener("click", ()=>{
  modal.classList.add("show");
  modal.setAttribute("aria-hidden","false");
});
closeModal.addEventListener("click", ()=>{
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden","true");
});
modal.addEventListener("click", (e)=>{
  if(e.target === modal){
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden","true");
  }
});

/* Sparkles styling injected here for convenience */
const style = document.createElement("style");
style.textContent = `
.spark{
  position:absolute;
  width:10px;height:10px;
  border-radius:999px;
  background: linear-gradient(90deg, rgba(255,211,107,1), rgba(255,122,182,1), rgba(139,92,246,1));
  box-shadow: 0 10px 30px rgba(139,92,246,.25);
  animation: pop .9s ease forwards;
  pointer-events:none;
  z-index: 50;
}
@keyframes pop{
  0%{ transform: translate(0,0) scale(.9); opacity: 1; }
  100%{ transform: translate(var(--dx), var(--dy)) scale(.2); opacity: 0; }
}
`;
document.head.appendChild(style);
