const messages = {
  happy:["Keep that smile. You deserve every bit of this feeling. 🌷","This is your sign to enjoy the moment instead of overthinking it. 💗","A happy you is a powerful you. Go make today even better! ✨"],
  good:["You're doing better than you think. Keep going, little by little. 🌱","Nothing dramatic today. Just good vibes and small wins. ☁️","Protect this peaceful energy. You don't have to rush anything. 🤍"],
  excited:["YESSS! Take that energy and make something awesome happen. 🚀","Your excitement is contagious. Go chase the thing you're excited about! ⭐","Big energy detected. Something fun is definitely coming. 🎉"],
  tired:["You don't have to earn rest. Take a breath and be gentle with yourself. 💤","Slow days count too. Your little bunny officially gives you permission to rest. 🐰","Drink some water, put your feet up, and let tomorrow worry about tomorrow. 🌙"],
  sad:["It's okay not to be okay. This feeling doesn't have to last forever. 🫂","Be extra kind to yourself today. You're still doing your best. 💕","One tiny step is enough for today. You don't have to fix everything at once. 🌧️"],
  angry:["Pause. Breathe. You don't have to react to everything immediately. 🌿","Your feelings are valid. Give yourself a minute before giving anyone your words. 🫶","Take a little space. Calm first, decisions second. ☁️"]
};

const emoji = {happy:"🥰",good:"😎",excited:"🤩",tired:"😴",sad:"🥺",angry:"😤"};
const flower = {happy:"🌸",good:"🌼",excited:"🌺",tired:"🌱",sad:"🌷",angry:"🌹"};
let currentMood = null;
let history = JSON.parse(localStorage.getItem("moodify-history") || "[]");

const $ = id => document.getElementById(id);

$("date").textContent = new Intl.DateTimeFormat(undefined,{weekday:"short",month:"short",day:"numeric"}).format(new Date());

function showToast(text="Mood saved 🌷"){
  const toast=$("toast"); toast.textContent=text; toast.classList.add("show");
  clearTimeout(window.toastTimer); window.toastTimer=setTimeout(()=>toast.classList.remove("show"),1800);
}
function setMessage(){
  if(!currentMood) return;
  const list=messages[currentMood];
  $("message").textContent=list[Math.floor(Math.random()*list.length)];
  $("messageSection").animate([{transform:"scale(.985)",opacity:.6},{transform:"scale(1)",opacity:1}],{duration:260,easing:"ease-out"});
}
function chooseMood(mood, save=true){
  currentMood=mood;
  document.querySelectorAll(".mood-card").forEach(b=>b.classList.toggle("active",b.dataset.mood===mood));
  $("character").style.filter=`drop-shadow(0 12px 22px ${mood==="sad"?"#7f7ad055":"#ff79ae38"})`;
  $("messageIcon").textContent=emoji[mood];
  setMessage();
  if(save){
    history.unshift({mood,time:new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})});
    history=history.slice(0,7);
    localStorage.setItem("moodify-history",JSON.stringify(history));
    renderGarden(); showToast();
  }
}
function renderGarden(){
  const garden=$("garden");
  if(!history.length){
    garden.innerHTML='<div class="empty-garden"><div>🌱</div><p>Your little garden is waiting.</p><small>Choose a mood to plant your first flower.</small></div>';
    return;
  }
  garden.innerHTML=history.map(item=>`<div class="flower" title="${item.mood}"><span>${flower[item.mood]}</span><strong>${item.mood}</strong><small>${item.time}</small></div>`).join("");
}
document.querySelectorAll(".mood-card").forEach(btn=>btn.addEventListener("click",()=>chooseMood(btn.dataset.mood)));
$("another").addEventListener("click",()=>{if(!currentMood){showToast("Pick a mood first ♡");return} setMessage()});
$("clearHistory").addEventListener("click",()=>{history=[];localStorage.removeItem("moodify-history");renderGarden();showToast("Garden cleared 🌱")});

const savedTheme=localStorage.getItem("moodify-theme")||"light";
document.body.dataset.theme=savedTheme;
$("themeToggle").textContent=savedTheme==="dark"?"☀":"☾";
$("themeToggle").addEventListener("click",()=>{
  const next=document.body.dataset.theme==="dark"?"light":"dark";
  document.body.dataset.theme=next; localStorage.setItem("moodify-theme",next);
  $("themeToggle").textContent=next==="dark"?"☀":"☾";
});

renderGarden();
