/* ============ EDIT YOUR CONTENT HERE ============ */
const SITE = {
  name: "Shrey Kataria",
  photo: "assets/photo.jpg",                       // e.g. "photo.jpg" – leave empty to show the placeholder
  email: "shrey.kataria07@gmail.com",                       // e.g. "you@example.com"
  linkedin: "https://www.linkedin.com/in/shrey-kataria-b19a21374/",                    // full URL
  github: "https://github.com/Shrey-Kataria",                      // full URL
};
const ACH = [
  {big:"AIR 20", t:"NCAT", d:"National Creativity Aptitude Test."},
  {big:"Best Presenter", t:"ATiGB 2026", d:"Recognised at the international conference in Da Nang, Vietnam."},
  {big:"2", t:"Published conference papers", d:"ATiGB 2026 (Da Nang, Vietnam) and CONIAPS-XXXII (Satna, India)."}
];
const SKILLS = ["Python","C","SQL","Machine Learning","Computer Vision","YOLOv11","OpenCV","scikit-learn","NumPy","pandas","Matplotlib","HTML","CSS","JavaScript","MySQL","Git & GitHub","Data Structures & Algorithms"];
const PROJECTS = [
 {wide:true, abbr:"AERIS", cat:"Project · Computer vision", title:"AERIS", full:"Active Evidence Retrieval and Intelligent Surveillance",
  desc:"A confidence-driven dual-camera surveillance pipeline. It queries the second camera only when primary-camera detection confidence falls below 0.80, then fuses evidence from both views.",
  points:["ByteTrack person tracking with zone-based intrusion logging.","Benchmarked against single-camera, all-camera and random-selection baselines on accuracy, precision, recall and F1.","Matched all-camera accuracy on the test events while querying the second camera only when needed."],
  stack:["Python","YOLOv11","OpenCV","ByteTrack"], url:"https://github.com/Shrey-Kataria/AERIS-Active-Evidence-Retrieval-and-Intelligent-Surveillance"},
 {abbr:"Billing", cat:"Software project", title:"Restaurant Billing System", full:"",
  desc:"A menu-driven Python and MySQL application to add, search, display and delete orders and billing records.",
  stack:["Python","MySQL","mysql-connector-python"], url:"https://github.com/Shrey-Kataria/Restaurant-Billing-System"},
 {abbr:"Guess", cat:"Project · Web", title:"Number Guessing Game", full:"",
  desc:"A browser-based number guessing game built with HTML, CSS and JavaScript.",
  stack:["HTML","CSS","JavaScript"], url:"https://github.com/Shrey-Kataria/number-guessing-game"}
];
const PUBS = [
 {status:"Status: Published", domain:"Materials science · Machine learning",
  title:"Machine learning-driven insights into CO₂ adsorption in MOFs, porous carbon, and porous silica: A comprehensive review",
  venue:"2026 11th Int. Conf. Applying New Technology in Green Buildings (ATiGB), Da Nang, Vietnam", year:"2026", authors:"A. V. Yadav, R. S. Varma, P. Sharma, Shrey Kataria, Shresth Kataria, Kunal",
  abstract:"A review of machine learning studies on CO₂ adsorption in MOFs, porous carbons and porous silica. It covers databases, feature engineering, descriptors and model development, along with dimensionality reduction and interpretability. It also discusses current challenges and future directions such as generalized descriptors and data integration.", doi:"https://ieeexplore.ieee.org/document/11628323", pdf:""},
 {status:"Status: Published", domain:"Sustainable materials · AI",
  title:"AI-assisted sustainable optical coatings from food waste",
  venue:"Conference Souvenir, CONIAPS-XXXII, Satna, India, pp. 179–188", year:"2026", authors:"Shrey Kataria, Vaishali Dixit",
  abstract:"An AI-assisted approach to developing eco-friendly optical coatings from food-waste-derived materials such as rice husk, eggshells and banana peel ash, processed with low-energy sol-gel, dip and spray coating. Machine learning models predict transparency, reflectance, refractive index and UV-blocking from material composition and coating thickness, and a relative green-performance score is proposed to assess sustainability.", doi:"", pdf:"assets/coniaps-paper.pdf"}
];
const FACTS = [["Education","B.Tech CSE (AI & ML)"],["Focus","Artificial Intelligence & Machine Learning"],["Research","Computer Vision and Machine Learning"],["Interests","Research, development and innovation"]];
const NAV = [["home","Home"],["about","About"],["achievements","Achievements"],["projects","Projects"],["research","Research"]];
/* ================================================ */

const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const btn=(url,label,cls="",ext=true)=>url?`<a class="btn ${cls}" href="${esc(url)}"${ext?' target="_blank" rel="noopener"':''}>${label}</a>`:"";
const ic={
 in:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/></svg>',
 gh:'<svg viewBox="0 0 24 24"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.500 2.800 5.400 3.100 5.400 3.100a4.200 4.200 0 0 0-.1 3.200A4.600 4.600 0 0 0 4 9.500c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2V21"/></svg>',
 ml:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>'};

/* nav */
const nl=NAV.map(([id,t])=>`<a href="#${id}" data-s="${id}">${t}</a>`).join("");
$("nav1").innerHTML=nl; $("menu").innerHTML=nl;
const mb=$("mb"), menu=$("menu");
mb.onclick=()=>{const o=menu.classList.toggle("open");mb.setAttribute("aria-expanded",o);mb.textContent=o?"Close":"Menu"};
menu.addEventListener("click",e=>{if(e.target.closest("a")){menu.classList.remove("open");mb.setAttribute("aria-expanded","false");mb.textContent="Menu"}});

/* hero */
$("c-hello").textContent="HELLO, I’M";
$("c-name").innerHTML="SHREY<br>KATARIA";
$("c-role").textContent="AI/ML Researcher | Computer Science Student";
$("c-lead").textContent="Exploring the intersection of Artificial Intelligence, Machine Learning and real-world innovation. I enjoy building intelligent systems, conducting research and transforming ideas into practical solutions.";
$("c-btns").innerHTML=`<a class="btn p" href="#projects">Explore my work</a><a class="btn" href="#research">View research</a>`;
$("c-status").textContent="Open to AI/ML research & internship opportunities";
$("c-soc").innerHTML=[[SITE.linkedin,"LinkedIn",ic.in],[SITE.github,"GitHub",ic.gh],[SITE.email&&"mailto:"+SITE.email,"Email",ic.ml]]
 .map(([u,l,i])=>u?`<a href="${esc(u)}" aria-label="${l}"${u.startsWith("http")?' target="_blank" rel="noopener"':''}>${i}</a>`:`<span role="img" aria-label="${l} link not set" title="${l}: add link in SITE config">${i}</span>`).join("");
const ph=$("c-photo");
if(SITE.photo){ph.classList.add("has");ph.innerHTML=`<img src="${esc(SITE.photo)}" alt="Portrait of Shrey Kataria" width="440" height="550" fetchpriority="high">`}
else ph.innerHTML=`<b>SK</b><span>Photo placeholder</span><small>Set SITE.photo to your image path (4:5 portrait works best)</small>`;

/* about */
$("c-about").innerHTML=`<p>I’m Shrey Kataria, a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Dronacharya College of Engineering.</p><p>My interests lie in building intelligent systems, exploring machine learning research and understanding how emerging technologies can solve real-world problems.</p><p>Alongside academics, I actively participate in research activities, technical projects and academic conferences.</p>`;
$("c-facts").innerHTML=FACTS.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
$("c-skills").innerHTML=SKILLS.map(s=>`<span>${s}</span>`).join("");

/* achievements */
$("c-ach").innerHTML=ACH.map(a=>`<article><p class="big">${a.big}</p><h3>${a.t}</h3><p>${a.d}</p></article>`).join("");

/* projects */
$("c-proj").innerHTML=PROJECTS.map(p=>`<article class="card${p.wide?" wide":""}">
 <div class="thumb" aria-hidden="true"><span>${p.abbr}</span></div>
 <div class="cb"><p class="cat">${p.cat}</p><h3>${p.title}</h3>${p.full?`<p class="full">${p.full}</p>`:""}
 <p>${p.desc}</p>${p.points?`<ul>${p.points.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}
 <div class="stack">${p.stack.map(s=>`<span>${s}</span>`).join("")}</div>
 <div class="acts">${btn(p.url,"View on GitHub")}</div></div></article>`).join("");

/* publications */
$("c-pubs").innerHTML=PUBS.map(p=>`<article class="pub"><div><span class="st">${p.status}</span><p class="meta">${p.domain}</p></div>
 <div><h3>${p.title}</h3><p class="meta">${p.venue} · ${p.year}</p><p class="meta">${p.authors}</p><p>${p.abstract}</p>
 <div class="acts">${btn(p.doi,"DOI / URL")}${btn(p.pdf,"PDF")}</div></div></article>`).join("");

$("yr").textContent=new Date().getFullYear();

/* scroll: active nav + heading reveal */
const links=[...document.querySelectorAll("[data-s]")];
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle("on",a.dataset.s===e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
NAV.forEach(([id])=>so.observe($(id)));
document.querySelectorAll(".about>*,.facts>div,.tags,.sub,.ach article,.card,.pub,.res>div,.ct>*,.note").forEach((el,i)=>{el.classList.add("rv");el.style.setProperty("--d",(i%3)*90+"ms")});
/* reveals when scrolling down AND fades back out when scrolling up, so it replays both ways */
const ro=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle("in",e.isIntersecting)),{threshold:.12,rootMargin:"0px 0px -6% 0px"});
document.querySelectorAll(".rv").forEach(el=>ro.observe(el));
