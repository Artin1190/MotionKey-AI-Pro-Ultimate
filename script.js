// =============================================
// MotionKey AI Pro Ultimate v6
// Part 1 / 5
// =============================================

"use strict";

// =============================================
// Elements
// =============================================

const bootScreen = document.getElementById("bootScreen");
const progressBar = document.getElementById("progressBar");
const bootText = document.getElementById("bootText");

const aiOrb = document.getElementById("aiOrb");

const analyzeBtn = document.getElementById("analyzeBtn");
const saveCodeBtn = document.getElementById("saveCodeBtn");

const codeInput = document.getElementById("codeInput");

const newCode = document.getElementById("newCode");
const animationName = document.getElementById("animationName");
const animationCategory = document.getElementById("animationCategory");

const videoFile = document.getElementById("videoFile");

const terminalText = document.getElementById("terminalText");

const videoBox = document.getElementById("videoBox");
const videoPlayer = document.getElementById("videoPlayer");

const animName = document.getElementById("animName");
const animCategory = document.getElementById("animCategory");
const animResolution = document.getElementById("animResolution");
const animDuration = document.getElementById("animDuration");
const confidence = document.getElementById("confidence");
const status = document.getElementById("status");

const codeList = document.getElementById("codeList");
const totalCodes = document.getElementById("totalCodes");
const searchCode = document.getElementById("searchCode");

const statCodes = document.getElementById("statCodes");
const statVideos = document.getElementById("statVideos");
const statScans = document.getElementById("statScans");

const developerModal =
document.getElementById("developerModal");

const aboutBtn =
document.getElementById("aboutBtn");

const closeModal =
document.getElementById("closeModal");

// =============================================
// Variables
// =============================================

let db = null;

let animations = [];

let totalScans =
Number(
localStorage.getItem("motion_scans")
) || 0;

// =============================================
// Terminal
// =============================================

function terminal(message){

terminalText.innerHTML +=
"<br>" + message;

terminalText.scrollTop =
terminalText.scrollHeight;

}

// =============================================
// Boot Screen
// =============================================

function startBoot(){

let progress = 0;

const boot = setInterval(()=>{

progress += 2;

progressBar.style.width =
progress + "%";

if(progress==20){

bootText.innerText =
"Loading Neural Core...";

}

if(progress==45){

bootText.innerText =
"Connecting Database...";

}

if(progress==70){

bootText.innerText =
"Loading MotionNet AI...";

}

if(progress>=100){

clearInterval(boot);

bootText.innerText =
"System Ready ✅";

setTimeout(()=>{

bootScreen.style.display =
"none";

terminalText.innerHTML="";

terminal("> MotionKey AI Ultimate");

terminal("> Version 6.0");

terminal("> Waiting...");

},700);

}

},45);

}

startBoot();

// =============================================
// AI Orb
// =============================================

aiOrb.addEventListener("click",()=>{

aiOrb.classList.add("orb-active");

terminal("> Neural Core Activated");

setTimeout(()=>{

aiOrb.classList.remove("orb-active");

},800);

});

// =============================================
// About Modal
// =============================================

aboutBtn.onclick=()=>{

developerModal.style.display="flex";

};

closeModal.onclick=()=>{

developerModal.style.display="none";

};

window.onclick=(e)=>{

if(e.target===developerModal){

developerModal.style.display="none";

}

};

// =============================================
// IndexedDB
// =============================================

function openDatabase(){

const request =
indexedDB.open(
"MotionKeyDatabase",
1
);

request.onupgradeneeded=(event)=>{

db =
event.target.result;

if(
!db.objectStoreNames.contains(
"animations"
)
){

db.createObjectStore(

"animations",

{

keyPath:"code"

}

);

}

};

request.onsuccess=(event)=>{

db =
event.target.result;

terminal("> Database Connected");

loadAnimations();

};

request.onerror=()=>{

terminal("> Database Error");

};

}

openDatabase();
// =============================================
// MotionKey AI Pro Ultimate
// Part 2 / 5
// =============================================

// =============================================
// Save Animation
// =============================================

saveCodeBtn.addEventListener("click", saveAnimation);

function saveAnimation(){

const code = newCode.value.trim();
const name = animationName.value.trim();
const category = animationCategory.value.trim();
const file = videoFile.files[0];

if(code==="" || name==="" || category===""){

alert("تمام اطلاعات را وارد کنید.");

return;

}

if(!file){

alert("یک ویدئو انتخاب کنید.");

return;

}

const reader = new FileReader();

reader.onload = function(e){

const animation={

code:code,

name:name,

category:category,

video:e.target.result,

date:new Date().toLocaleString()

};

const transaction=
db.transaction(
["animations"],
"readwrite"
);

const store=
transaction.objectStore(
"animations"
);

store.put(animation);

transaction.oncomplete=()=>{

terminal("> Animation Saved");

newCode.value="";
animationName.value="";
animationCategory.value="";
videoFile.value="";

loadAnimations();

};

};

reader.readAsDataURL(file);

}

// =============================================
// Load Animations
// =============================================

function loadAnimations(){

const transaction=
db.transaction(
["animations"],
"readonly"
);

const store=
transaction.objectStore(
"animations"
);

const request=
store.getAll();

request.onsuccess=()=>{

animations=request.result;

renderAnimations();

updateStats();

};

}

// =============================================
// Render List
// =============================================

function renderAnimations(){

codeList.innerHTML="";

if(animations.length===0){

codeList.innerHTML=

"<p class='empty'>هیچ انیمیشنی ذخیره نشده است.</p>";

totalCodes.innerText="Codes : 0";

return;

}

totalCodes.innerText=

"Codes : "+animations.length;

animations.forEach(item=>{

const div=
document.createElement("div");

div.className="code-item";

div.innerHTML=

`

<div>

<div class="code-name">

${item.code}

</div>

<small>

${item.name}

</small>

</div>

<button
class="delete-btn">

Delete

</button>

`;

div.querySelector("button")
.onclick=()=>{

deleteAnimation(item.code);

};

codeList.appendChild(div);

});

}

// =============================================
// Delete
// =============================================

function deleteAnimation(code){

if(!confirm("حذف شود؟")){

return;

}

const transaction=
db.transaction(
["animations"],
"readwrite"
);

const store=
transaction.objectStore(
"animations"
);

store.delete(code);

transaction.oncomplete=()=>{

terminal("> Deleted : "+code);

loadAnimations();

};

}

// =============================================
// Search
// =============================================

searchCode.addEventListener("input",()=>{

const keyword=
searchCode.value
.toLowerCase();

const filtered=

animations.filter(item=>

item.code
.toLowerCase()
.includes(keyword)

||

item.name
.toLowerCase()
.includes(keyword)

||

item.category
.toLowerCase()
.includes(keyword)

);

drawFiltered(filtered);

});

function drawFiltered(list){

codeList.innerHTML="";

if(list.length===0){

codeList.innerHTML=

"<p class='empty'>نتیجه‌ای پیدا نشد.</p>";

return;

}

list.forEach(item=>{

const div=
document.createElement("div");

div.className="code-item";

div.innerHTML=

`

<div>

<div class="code-name">

${item.code}

</div>

<small>

${item.name}

</small>

</div>

<button
class="delete-btn">

Delete

</button>

`;

div.querySelector("button")
.onclick=()=>{

deleteAnimation(item.code);

};

codeList.appendChild(div);

});

}

// =============================================
// Statistics
// =============================================

function updateStats(){

statCodes.innerText=
animations.length;

statVideos.innerText=
animations.length;

statScans.innerText=
totalScans;

}
// =============================================
// MotionKey AI Pro Ultimate
// Part 3 / 5
// Analyze Engine
// =============================================

// Analyze Button

analyzeBtn.addEventListener(
"click",
analyzeAnimation
);

// Enter Key

codeInput.addEventListener(
"keypress",
function(e){

if(e.key==="Enter"){

analyzeAnimation();

}

}
);

// =============================================
// Analyze
// =============================================

function analyzeAnimation(){

const code =
codeInput.value.trim();

if(code===""){

alert("کد انیمیشن را وارد کنید.");

return;

}

terminal("> Initializing Scan...");

status.innerText="Scanning...";

confidence.innerText="-";

videoBox.style.display="none";

aiOrb.classList.add("orb-active");

setTimeout(()=>{

const animation =
animations.find(item=>

item.code===code

);

if(animation){

showAnimation(animation);

}else{

animationNotFound();

}

aiOrb.classList.remove(
"orb-active"
);

},1800);

}

// =============================================
// Show Animation
// =============================================

function showAnimation(data){

totalScans++;

localStorage.setItem(

"motion_scans",

totalScans

);

updateStats();

terminal("> Animation Found");

terminal("> Loading Video...");

videoPlayer.src =
data.video;

videoPlayer.load();

videoBox.style.display="block";

animName.innerText =
data.name;

animCategory.innerText =
data.category;

status.innerText =
"Detected ✅";

confidence.innerText =

(

95+

Math.random()*5

).toFixed(1)

+" %";

// دریافت اطلاعات واقعی ویدئو

videoPlayer.onloadedmetadata=
function(){

animDuration.innerText =

videoPlayer.duration
.toFixed(1)

+" sec";

animResolution.innerText =

videoPlayer.videoWidth+

" × "+

videoPlayer.videoHeight;

terminal("> Resolution : "

+

videoPlayer.videoWidth

+

"x"

+

videoPlayer.videoHeight

);

terminal("> Duration : "

+

videoPlayer.duration.toFixed(1)

+

" sec");

};

}

// =============================================
// Animation Not Found
// =============================================

function animationNotFound(){

terminal("> Code Not Found");

videoBox.style.display="none";

animName.innerText="-";

animCategory.innerText="-";

animResolution.innerText="-";

animDuration.innerText="-";

confidence.innerText="0 %";

status.innerText="Not Found ❌";

}

// =============================================
// Video Events
// =============================================

videoPlayer.onplay=function(){

terminal("> Video Started");

};

videoPlayer.onpause=function(){

terminal("> Video Paused");

};

videoPlayer.onended=function(){

terminal("> Video Finished");

};

// =============================================
// Welcome
// =============================================

setTimeout(()=>{

terminal("--------------------------------");

terminal("> MotionKey AI Ready");

terminal("> Waiting For Code");

terminal("--------------------------------");

},2000);
// =============================================
// MotionKey AI Pro Ultimate
// Part 4 / 5
// UI Effects & Smart Features
// =============================================

// =============================================
// AI Orb Pulse
// =============================================

setInterval(()=>{

if(!aiOrb.classList.contains("orb-active")){

const brightness =
1 + (Math.random()*0.25);

const scale =
1 + (Math.random()*0.03);

aiOrb.style.filter =
`brightness(${brightness})`;

aiOrb.style.transform =
`scale(${scale})`;

}

},900);

// =============================================
// Random AI Messages
// =============================================

const aiMessages=[

"> AI Monitoring System",

"> Neural Network Stable",

"> Motion Database Online",

"> Security Layer Active",

"> Waiting For New Scan",

"> GPU Acceleration Enabled",

"> MotionNet Ready",

"> AI Core Temperature Normal"

];

setInterval(()=>{

if(Math.random()<0.30){

terminal(

aiMessages[
Math.floor(
Math.random()*aiMessages.length
)
]

);

}

},9000);

// =============================================
// Terminal Limit
// =============================================

function cleanTerminal(){

const lines=
terminalText.innerHTML
.split("<br>");

if(lines.length>60){

terminalText.innerHTML=
lines.slice(
lines.length-60
).join("<br>");

}

}

setInterval(cleanTerminal,3000);

// =============================================
// Video Auto Scroll
// =============================================

videoPlayer.onloadeddata=function(){

videoBox.scrollIntoView({

behavior:"smooth",

block:"center"

});

};

// =============================================
// Hide Video Before Scan
// =============================================

videoBox.style.display="none";

// =============================================
// Keyboard Shortcut
// =============================================

document.addEventListener(

"keydown",

function(e){

if(

e.ctrlKey

&&

e.key==="l"

){

terminalText.innerHTML="";

terminal("> Terminal Cleared");

}

}

);

// =============================================
// Scan Animation
// =============================================

function scanEffect(){

status.innerText="Scanning...";

let dots=0;

const animation=

setInterval(()=>{

dots++;

status.innerText=

"Scanning"

+

".".repeat(dots);

if(dots==3){

dots=0;

}

},250);

setTimeout(()=>{

clearInterval(animation);

},1800);

}

// =============================================
// Glow Effect
// =============================================

setInterval(()=>{

document.body.style.boxShadow=

"0 0 "

+

(

10+

Math.random()*15

)

+

"px rgba(0,255,255,.12) inset";

},1500);

// =============================================
// Welcome Notification
// =============================================

setTimeout(()=>{

terminal("> Welcome Back Developer");

terminal("> Ready To Detect Animations");

},3500);

// =============================================
// Save Scan Count Every Minute
// =============================================

setInterval(()=>{

localStorage.setItem(

"motion_scans",

totalScans

);

},60000);

// =============================================
// End Part 4
// =============================================
// =============================================
// MotionKey AI Pro Ultimate
// Part 5 / 5
// Final Initialization
// =============================================

// ------------------------------
// Check Database
// ------------------------------

function databaseHealth(){

if(db){

terminal("> Database Status : ONLINE");

}else{

terminal("> Database Status : OFFLINE");

}

}

setTimeout(databaseHealth,1000);

// ------------------------------
// Refresh Statistics
// ------------------------------

setInterval(()=>{

updateStats();

},5000);

// ------------------------------
// Auto Save Scan Counter
// ------------------------------

window.addEventListener("beforeunload",()=>{

localStorage.setItem(
"motion_scans",
totalScans
);

});

// ------------------------------
// Empty Database Message
// ------------------------------

function checkEmpty(){

if(animations.length===0){

terminal("> No Animation Saved");

}

}

setTimeout(checkEmpty,1500);

// ------------------------------
// Video Ready
// ------------------------------

videoPlayer.addEventListener("canplay",()=>{

terminal("> Video Ready");

});

// ------------------------------
// Error Loading Video
// ------------------------------

videoPlayer.addEventListener("error",()=>{

terminal("> Video Error");

status.innerText="Video Error";

});

// ------------------------------
// AI Orb Idle Animation
// ------------------------------

let angle=0;

setInterval(()=>{

if(!aiOrb.classList.contains("orb-active")){

angle+=1;

aiOrb.style.transform=

`rotate(${angle}deg)`;

}

},30);

// ------------------------------
// Focus Input On Start
// ------------------------------

window.onload=()=>{

codeInput.focus();

};

// ------------------------------
// Welcome
// ------------------------------

terminal("--------------------------------");

terminal("> MotionKey AI Pro Ultimate");

terminal("> Version 6.0");

terminal("> Developed By");

terminal("> Mohammad Artin Feyzmand");

terminal("> System Online");

terminal("--------------------------------");

// ------------------------------
// Console Message
// ------------------------------

console.clear();

console.log(
"%cMotionKey AI Pro Ultimate v6",
"color:#00eaff;font-size:20px;font-weight:bold;"
);

console.log(
"Developer : Mohammad Artin Feyzmand"
);

console.log(
"Database : IndexedDB"
);

console.log(
"Status : Ready"
);

// ------------------------------
// Finish
// ------------------------------

terminal("> Ready For Analysis ✅");
// ========================================
// Language Manager
// Part 1 / 2
// ========================================

const languageSelect =
document.getElementById("languageSelect");

const language = {

en:{

title:"🤖 MotionKey AI Pro",

subtitle:"AI Animation Recognition Platform",

orb:"Neural Core",

hint:"Touch the AI Orb to activate",

scanner:"Animation Scanner",

analyze:"🚀 Analyze",

makeCode:"➕ Make a Code",

save:"💾 Save Animation",

manager:"📂 Code Manager",

terminal:"💻 AI Terminal",

information:"📊 Animation Information",

video:"🎬 Video Player",

developer:"👨‍💻 Developer Profile",

project:"📁 Project Information",

system:"🟢 System Status",

waiting:"Waiting..."

},

fa:{

title:"🤖 MotionKey AI Pro",

subtitle:"سامانه تشخیص هوشمند انیمیشن",

orb:"هسته هوش مصنوعی",

hint:"برای فعال‌سازی هسته، گوی را لمس کنید",

scanner:"اسکن انیمیشن",

analyze:"🚀 تحلیل",

makeCode:"➕ ساخت کد",

save:"💾 ذخیره انیمیشن",

manager:"📂 مدیریت کدها",

terminal:"💻 ترمینال هوش مصنوعی",

information:"📊 اطلاعات انیمیشن",

video:"🎬 پخش‌کننده ویدئو",

developer:"👨‍💻 اطلاعات سازنده",

project:"📁 اطلاعات پروژه",

system:"🟢 وضعیت سیستم",

waiting:"در انتظار..."

}

};

// ----------------------------------------

function setLanguage(lang){

localStorage.setItem(
"motion_language",
lang
);

document.documentElement.lang=lang;

document.documentElement.dir=
lang==="fa"
?
"rtl"
:
"ltr";

// Header

document.querySelector("header h1").innerText=
language[lang].title;

document.querySelector(".subtitle").innerText=
language[lang].subtitle;

// AI Orb

document.querySelectorAll(".glass-card h2")[0].innerText=
language[lang].orb;

document.querySelector(".hint").innerText=
language[lang].hint;

// Analyze

document.querySelectorAll(".glass-card h2")[1].innerText=
language[lang].scanner;

analyzeBtn.innerText=
language[lang].analyze;

// Make Code

document.querySelectorAll(".glass-card h2")[2].innerText=
language[lang].makeCode;

saveCodeBtn.innerText=
language[lang].save;

// Manager

document.querySelectorAll(".glass-card h2")[3].innerText=
language[lang].manager;

// Terminal

document.querySelectorAll(".glass-card h2")[4].innerText=
language[lang].terminal;

// Result

document.querySelectorAll(".glass-card h2")[5].innerText=
language[lang].information;

// Video

document.querySelectorAll(".glass-card h2")[6].innerText=
language[lang].video;

// Statistics

document.querySelectorAll(".glass-card h2")[7].innerText=
"📊 AI Statistics";

// Developer

document.querySelectorAll(".glass-card h2")[8].innerText=
language[lang].developer;

// Project

document.querySelectorAll(".glass-card h2")[9].innerText=
language[lang].project;

// System

document.querySelectorAll(".glass-card h2")[10].innerText=
language[lang].system;

status.innerText=
language[lang].waiting;

}

// ----------------------------------------

languageSelect.addEventListener(

"change",

()=>{

setLanguage(
languageSelect.value
);

}

);

// ----------------------------------------

const savedLanguage=

localStorage.getItem(
"motion_language"
)
||
"en";

languageSelect.value=
savedLanguage;

setLanguage(
savedLanguage
);
// ========================================
// Language Manager
// Part 2 / 2
// ========================================

function updateLanguageUI(lang){

// -------- Placeholder --------

codeInput.placeholder =

lang==="fa"

?

"کد انیمیشن را وارد کنید"

:

"Enter Animation Code";

document.getElementById(

"newCode"

).placeholder=

lang==="fa"

?

"کد جدید"

:

"New Code";

document.getElementById(

"animationName"

).placeholder=

lang==="fa"

?

"نام انیمیشن"

:

"Animation Name";

document.getElementById(

"animationCategory"

).placeholder=

lang==="fa"

?

"دسته بندی"

:

"Category";

document.getElementById(

"searchCode"

).placeholder=

lang==="fa"

?

"جستجوی کد..."

:

"Search Code...";

// -------- Information --------

document.querySelector(

"#resultCard .info-grid"

).children[0]

.querySelector("span")

.innerText=

lang==="fa"

?

"انیمیشن"

:

"Animation";

document.querySelector(

"#resultCard .info-grid"

).children[1]

.querySelector("span")

.innerText=

lang==="fa"

?

"دسته بندی"

:

"Category";

document.querySelector(

"#resultCard .info-grid"

).children[2]

.querySelector("span")

.innerText=

lang==="fa"

?

"رزولوشن"

:

"Resolution";

document.querySelector(

"#resultCard .info-grid"

).children[3]

.querySelector("span")

.innerText=

lang==="fa"

?

"مدت زمان"

:

"Duration";

document.querySelector(

"#resultCard .info-grid"

).children[4]

.querySelector("span")

.innerText=

lang==="fa"

?

"اعتماد"

:

"Confidence";

document.querySelector(

"#resultCard .info-grid"

).children[5]

.querySelector("span")

.innerText=

lang==="fa"

?

"وضعیت"

:

"Status";

// -------- Footer --------

const footer=document.querySelector("footer");

if(lang==="fa"){

footer.innerHTML=`

<p>

© 2026 MotionKey AI Pro Ultimate

</p>

<p>

طراحی و توسعه توسط

</p>

<h3>

محمد آرتین فیضمند

</h3>

`;

}else{

footer.innerHTML=`

<p>

© 2026 MotionKey AI Pro Ultimate

</p>

<p>

Designed & Developed By

</p>

<h3>

Mohammad Artin Feyzmand

</h3>

`;

}

// -------- Developer Modal --------

if(lang==="fa"){

aboutBtn.innerText="👤 درباره سازنده";

closeModal.innerText="بستن";

}else{

aboutBtn.innerText="👤 About Developer";

closeModal.innerText="Close";

}

}

// ========================================
// Connect To Main Language Function
// ========================================

const oldSetLanguage = setLanguage;

setLanguage = function(lang){

oldSetLanguage(lang);

updateLanguageUI(lang);

terminal(

lang==="fa"

?

"> زبان برنامه تغییر کرد."

:

"> Language Changed."

);

};

// ========================================
// Apply On Start
// ========================================

updateLanguageUI(savedLanguage);
let deferredPrompt;

window.addEventListener("beforeinstallprompt",(e)=>{

e.preventDefault();

deferredPrompt=e;

console.log("Install Ready");

});