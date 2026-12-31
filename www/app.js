const $ = s => document.querySelector(s);
const todayKey = () => new Date().toLocaleDateString("en-CA");
const STORE = "homeWorkout.v1";
const defaultState = {plan:null, completed:[], createdAt:null};
let state = load();
let activeBodies = ["upper"];
let currentExercises = [];

function load(){try{return {...defaultState,...JSON.parse(localStorage.getItem(STORE)||"{}")}}catch{return {...defaultState}}}
function save(){localStorage.setItem(STORE,JSON.stringify(state));render()}
const labels={upper:"Upper body",core:"Core",lower:"Lower body",full:"Full body"};
const bodyText={upper:"Fokus upper body mencakup dada, bahu, lengan, dan punggung. Seimbangkan gerakan dorong dan tarik.",core:"Fokus core membantu melatih stabilitas batang tubuh. Tetap sertakan latihan area lain pada hari berbeda.",lower:"Fokus lower body mencakup kaki, pinggul, dan glutes. Mulai dari gerakan yang terkontrol.",full:"Full body menggabungkan gerakan untuk beberapa kelompok otot. Beri jeda pemulihan yang cukup."};
const library={
 upper:[
  ["Wall push-up","Bodyweight","Berdiri menghadap dinding, letakkan telapak tangan, lalu tekuk dan luruskan siku dengan perlahan."],
  ["Incline push-up","Bodyweight","Gunakan permukaan kokoh yang tidak mudah bergeser. Jaga tubuh tetap satu garis."],
  ["Resistance-band row","Alat sederhana","Tarik band ke arah sisi tubuh dengan bahu rileks. Pastikan band terpasang aman."],
  ["Dumbbell shoulder press","Alat sederhana","Gunakan beban ringan yang dapat dikendalikan. Dorong ke atas tanpa mengunci siku."],
  ["Arm circles","Bodyweight","Gerakkan lengan membentuk lingkaran kecil dengan nyaman."]
 ],
 core:[
  ["Bird dog","Bodyweight","Dari posisi merangkak, panjangkan lengan dan kaki berlawanan secara bergantian."],
  ["Dead bug","Bodyweight","Berbaring telentang, gerakkan lengan dan kaki berlawanan dengan punggung tetap nyaman."],
  ["Plank dari lutut","Bodyweight","Tumpu pada lengan bawah dan lutut. Jaga posisi tubuh stabil tanpa menahan napas."],
  ["Resistance-band anti-rotation","Alat sederhana","Dorong band ke depan sambil menjaga badan menghadap lurus."]
 ],
 lower:[
  ["Chair squat","Bodyweight","Duduk dan berdiri dari kursi yang stabil dengan gerakan perlahan."],
  ["Glute bridge","Bodyweight","Berbaring dengan lutut ditekuk, angkat pinggul dengan nyaman lalu turunkan."],
  ["Supported calf raise","Bodyweight","Berpegangan pada permukaan stabil, naikkan dan turunkan tumit."],
  ["Dumbbell Romanian deadlift","Alat sederhana","Gunakan beban ringan; dorong pinggul ke belakang dengan punggung netral."]
 ],
 full:[
  ["March in place","Bodyweight","Berjalan di tempat dengan tempo nyaman."],
  ["Chair squat","Bodyweight","Duduk dan berdiri dari kursi stabil."],
  ["Wall push-up","Bodyweight","Dorong tubuh menjauh dari dinding dengan kontrol."],
  ["Bird dog","Bodyweight","Panjangkan lengan dan kaki berlawanan dari posisi merangkak."]
 ]
};
function chosenLibrary(){
 const keys=activeBodies.includes("full")?["full"]:activeBodies;
 let list=keys.flatMap(k=>library[k]||[]);
 const eq=$("#equipment").value;
 if(eq==="bodyweight") list=list.filter(x=>x[1]==="Bodyweight");
 if(eq==="basic") list=list.filter(x=>x[1]==="Alat sederhana");
 if(!list.length) list=library.full;
 return [...new Map(list.map(x=>[x[0],x])).values()].slice(0,6);
}
function render(){
 const p=state.plan;
 $("#completedCount").textContent=state.completed.length;
 $("#programLength").textContent=p?`${p.value} ${p.unit==="weeks"?"minggu":"hari"}`:"Belum diatur";
 $("#streakCount").textContent=streak()+" hari";
 if(!p){$("#progressTitle").textContent="Belum ada program aktif";$("#progressCaption").textContent="Buat program untuk mulai mencatat sesi.";$ ("#progressPercent").textContent="0%";$("#progressBar").style.width="0%";$("#sessionTag").textContent="BELUM ADA PROGRAM";return}
 const total=p.unit==="weeks"?p.value*p.days: p.value;
 const pct=Math.min(100,Math.round(state.completed.length/Math.max(1,total)*100));
 $("#progressTitle").textContent=p.name;$("#progressCaption").textContent=`Target ${total} sesi latihan · ${p.days} hari per minggu`;
 $("#progressPercent").textContent=pct+"%";$("#progressBar").style.width=pct+"%";
 $("#sessionTag").textContent="PROGRAM AKTIF";
 $("#sessionPanel").innerHTML=`<div class="session-ready"><div><p class="eyebrow">SESI YANG DISARANKAN</p><h3>${escapeHtml(p.name)}</h3><p>${p.bodies.map(x=>labels[x]).join(" + ")} · ${p.equipment==="both"?"alat & bodyweight":p.equipment==="basic"?"alat sederhana":"bodyweight"}</p></div><button class="primary" id="openSession">Lihat latihan →</button></div>`;
 $("#openSession").addEventListener("click",openSession);
 renderCalendar(total);
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function streak(){
 const set=new Set(state.completed);let d=new Date(),n=0;
 while(set.has(d.toLocaleDateString("en-CA"))){n++;d.setDate(d.getDate()-1)}
 return n;
}
function renderCalendar(total){
 const cal=$("#calendar");cal.innerHTML="";
 const start=new Date();start.setDate(start.getDate()-13);
 for(let i=0;i<14;i++){const d=new Date(start);d.setDate(start.getDate()+i);const key=d.toLocaleDateString("en-CA");const el=document.createElement("div");el.className="day"+(state.completed.includes(key)?" done":"")+(key===todayKey()?" today":"");el.textContent=d.getDate();el.title=key;cal.append(el)}
}
function openSession(){
 const p=state.plan;activeBodies=p.bodies;$("#dialogTitle").textContent="Sesi latihan · "+p.name;
 currentExercises=chosenLibrary();$("#exerciseList").innerHTML=currentExercises.map((e,i)=>`<article class="exercise"><span class="tag">${e[1]}</span><strong>${i+1}. ${e[0]}</strong><p>${e[2]}</p></article>`).join("");
 $("#sessionDialog").showModal();
}
function updateBody(){
 document.querySelectorAll(".body-chip").forEach(b=>b.classList.toggle("selected",activeBodies.includes(b.dataset.body)));
 document.querySelectorAll(".muscle").forEach(el=>el.classList.toggle("active",activeBodies.includes("full")||activeBodies.includes(el.classList[1])));
 $("#bodyHint").textContent=activeBodies.length?activeBodies.map(x=>bodyText[x]).join(" "):"Pilih setidaknya satu bagian tubuh untuk menyusun program.";
}
document.querySelectorAll(".body-chip").forEach(b=>b.addEventListener("click",()=>{
 const k=b.dataset.body;
 if(k==="full")activeBodies=["full"];
 else {activeBodies=activeBodies.filter(x=>x!=="full");activeBodies=activeBodies.includes(k)?activeBodies.filter(x=>x!==k):[...activeBodies,k]}
 updateBody();
}));
$("#savePlan").addEventListener("click",()=>{
 const value=Math.max(1,Math.min(52,Number($("#durationValue").value)||1));
 if(!activeBodies.length){$("#saveMessage").textContent="Pilih minimal satu bagian tubuh.";return}
 state.plan={name:$("#planName").value.trim()||"My Home Workout",value,unit:$("#durationUnit").value,days:Number($("#daysPerWeek").value),equipment:$("#equipment").value,bodies:[...activeBodies]};
 state.createdAt=state.createdAt||todayKey();save();$("#saveMessage").textContent="Program tersimpan di perangkat ini.";
});
$("#startToday").addEventListener("click",()=>state.plan?openSession():document.querySelector("#planName").focus());
$("#completeSession").addEventListener("click",()=>{
 if(!state.completed.includes(todayKey()))state.completed.push(todayKey());
 $("#sessionDialog").close();save();
});
$("#todayLabel").textContent=new Intl.DateTimeFormat("id-ID",{weekday:"long",day:"numeric",month:"long"}).format(new Date());
if(state.plan){$("#planName").value=state.plan.name;$("#durationValue").value=state.plan.value;$("#durationUnit").value=state.plan.unit;$("#daysPerWeek").value=state.plan.days;$("#equipment").value=state.plan.equipment;activeBodies=state.plan.bodies}
updateBody();render();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
