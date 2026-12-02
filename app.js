const workers = [
 {id:1,name:"Rahul Patil",skill:"Electrician",location:"Shivaji Nagar, Pune",experience:6,wage:800,rating:4.9,jobs:128,available:true,photo:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300",about:"Experienced electrician for home wiring, repairs, lighting and maintenance. Focused on safe, reliable work.",tags:["Home wiring","Repairs","Installation"]},
 {id:2,name:"Amit Shaikh",skill:"Plumber",location:"Kothrud, Pune",experience:4,wage:650,rating:4.8,jobs:86,available:true,photo:"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300",about:"Plumbing professional handling taps, pipelines, bathroom fittings and leak repairs.",tags:["Pipe fitting","Leak repair","Bathroom"]},
 {id:3,name:"Suresh Jadhav",skill:"Carpenter",location:"Hadapsar, Pune",experience:8,wage:1000,rating:4.9,jobs:174,available:false,photo:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300",about:"Carpenter with experience in furniture repair, doors, cabinets and custom woodwork.",tags:["Furniture","Cabinets","Woodwork"]},
 {id:4,name:"Imran Khan",skill:"Painter",location:"Aundh, Pune",experience:5,wage:750,rating:4.7,jobs:92,available:true,photo:"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300",about:"Interior and exterior painting, wall preparation, putty and finishing work.",tags:["Interior","Exterior","Wall finish"]}
];
const $=s=>document.querySelector(s);
const grid=$("#workerGrid");
function renderWorkers(list){
 $("#resultCount").textContent=`${list.length} worker${list.length===1?"":"s"}`;
 grid.innerHTML=list.length?list.map(w=>`<article class="worker-card"><div class="worker-top"><img class="worker-photo" src="${w.photo}" alt="${w.name}" onerror="this.src='https://placehold.co/120x120?text=Worker'"><div><div class="worker-name">${w.name}</div><div class="worker-prof">${w.skill}</div><div class="verified">✓ Verified profile</div></div></div><div class="worker-meta"><span>📍 ${w.location}</span><span>⭐ ${w.rating}</span></div><div class="skill-tags">${w.tags.slice(0,3).map(t=>`<span>${t}</span>`).join("")}</div><div class="worker-meta"><span>${w.experience} years experience</span><span class="${w.available?"available":"busy"}">${w.available?"● Available":"● Busy"}</span></div><div class="worker-bottom"><div class="wage"><b>₹${w.wage}</b> <small>/ day</small></div><button class="btn btn-primary" onclick="showWorker(${w.id})">View profile</button></div></article>`).join(""):`<p>No workers match these filters. Try changing your search.</p>`;
}
function applyFilters(){
 const skill=($("#filterSkill").value||$("#searchSkill").value).toLowerCase().trim();
 const loc=($("#filterLocation").value||$("#searchLocation").value).toLowerCase().trim();
 const exp=Number($("#filterExperience").value||0), wage=Number($("#filterWage").value||0);
 renderWorkers(workers.filter(w=>(!skill||w.skill.toLowerCase().includes(skill)||w.tags.join(" ").toLowerCase().includes(skill))&&(!loc||w.location.toLowerCase().includes(loc))&&w.experience>=exp&&(!wage||w.wage<=wage)));
}
window.showWorker=id=>{
 const w=workers.find(x=>x.id===id); if(!w)return;
 $("#dialogContent").innerHTML=`<div class="profile-detail"><img src="${w.photo}" alt="${w.name}"><div class="verified">✓ Verified worker</div><h2>${w.name}</h2><p>${w.skill} · 📍 ${w.location}</p><div class="detail-stats"><div><b>⭐ ${w.rating}</b><small>Rating</small></div><div><b>${w.experience} yrs</b><small>Experience</small></div><div><b>${w.jobs}</b><small>Jobs done</small></div></div><p>${w.about}</p><div class="skill-tags" style="justify-content:center">${w.tags.map(t=>`<span>${t}</span>`).join("")}</div><h3>₹${w.wage} / day</h3><p class="${w.available?"available":"busy"}">${w.available?"Available for work":"Currently busy"}</p><button class="btn btn-primary" onclick="alert('Demo: hiring request noted. Connect backend to send it.')">Hire now</button><button class="btn btn-light" onclick="alert('Demo: messaging will be available after backend integration.')">Message</button><button class="btn btn-outline" onclick="saveWorker(${w.id})">♡ Save worker</button></div>`;
 $("#workerDialog").showModal();
};
window.saveWorker=id=>{let saved=JSON.parse(localStorage.getItem("kaamsetuSaved")||"[]");if(!saved.includes(id))saved.push(id);localStorage.setItem("kaamsetuSaved",JSON.stringify(saved));alert("Worker saved to your favourites.");};
$("#dialogClose").addEventListener("click",()=>$("#workerDialog").close());
$("#workerDialog").addEventListener("click",e=>{if(e.target===$("#workerDialog"))$("#workerDialog").close();});
["filterSkill","filterLocation","filterExperience","filterWage"].forEach(id=>$("#"+id).addEventListener("input",applyFilters));
$("#searchBtn").addEventListener("click",()=>{ $("#filterSkill").value=$("#searchSkill").value;$("#filterLocation").value=$("#searchLocation").value;applyFilters();$("#workers").scrollIntoView();});
$("#clearFilters").addEventListener("click",()=>{["filterSkill","filterLocation","filterExperience","filterWage","searchSkill","searchLocation"].forEach(id=>$("#"+id).value="");renderWorkers(workers);});
$("#categoryGrid").addEventListener("click",e=>{const b=e.target.closest("[data-skill]");if(!b)return;$("#searchSkill").value=b.dataset.skill;$("#filterSkill").value=b.dataset.skill;applyFilters();$("#workers").scrollIntoView({behavior:"smooth"});});
$("#workerForm").addEventListener("submit",e=>{
 e.preventDefault();const data=Object.fromEntries(new FormData(e.target).entries());
 if(!/^[6-9][0-9]{9}$/.test(data.phone)){showFormMessage("Enter a valid 10-digit Indian mobile number.","error");return;}
 const profiles=JSON.parse(localStorage.getItem("kaamsetuProfiles")||"[]");profiles.push({...data,createdAt:new Date().toISOString()});localStorage.setItem("kaamsetuProfiles",JSON.stringify(profiles));
 showFormMessage("Profile saved in this browser demo. Backend integration is needed for a live account.","success");e.target.reset();
});
function showFormMessage(msg,type){$("#formMessage").textContent=msg;$("#formMessage").className="form-note "+type;}
$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
$("#loginBtn").addEventListener("click",()=>alert("Login screen can be connected to Spring Security in the backend phase."));
renderWorkers(workers);
