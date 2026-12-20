const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const progress=$("#progress");
addEventListener("scroll",()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=`${max?scrollY/max*100:0}%`},{passive:true});
const menu=$("#menuBtn"),nav=document.querySelector("nav");
menu.onclick=()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",open)};
$$("nav a").forEach(a=>a.onclick=()=>nav.classList.remove("open"));
const theme=$("#themeBtn");
theme.onclick=()=>{document.documentElement.classList.toggle("light");theme.textContent=document.documentElement.classList.contains("light")?"☀":"☾"};
const sections=$$("main section[id]"),links=$$("nav a");
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id))}),{rootMargin:"-40% 0px -50% 0px"});
sections.forEach(s=>io.observe(s));
const dialog=$("#caseDialog"),close=$("#dialogX"),dTitle=$("#dialogTitle"),dDesc=$("#dialogDesc"),dStack=$("#dialogStack"),dLink=$("#dialogLink"),dCat=$("#dialogCat");
$(".project-card .case-link").forEach(button=>button.addEventListener("click",event=>{event.stopPropagation();const card=button.closest(".project-card");dTitle.textContent=card.dataset.title;dDesc.textContent=card.dataset.desc;dCat.textContent=card.querySelector(".project-label").textContent;dStack.innerHTML=card.dataset.stack.split(" · ").map(x=>"<span>"+x+"</span>").join("");dLink.href=card.dataset.url;dLink.style.display="inline-flex";dialog.showModal()}));
close.onclick=()=>dialog.close();dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
const projectSearch=$("#projectSearch"),projectResults=$("#projectResults"),projectEmpty=$("#projectEmpty"),filterButtons=$("[data-filter]"),projectCards=$(".project-card[data-category]");
let activeProjectFilter="all";
function filterProjects(){const q=(projectSearch?.value||"").trim().toLowerCase();let shown=0;projectCards.forEach(card=>{const categoryOK=activeProjectFilter==="all"||card.dataset.category===activeProjectFilter;const searchOK=!q||(card.dataset.search||card.textContent).toLowerCase().includes(q);const visible=categoryOK&&searchOK;card.hidden=!visible;if(visible)shown++});if(projectResults)projectResults.textContent="SHOWING "+shown+" OF "+projectCards.length+" PROJECTS";if(projectEmpty)projectEmpty.hidden=shown!==0}
filterButtons.forEach(btn=>btn.addEventListener("click",()=>{activeProjectFilter=btn.dataset.filter||"all";filterButtons.forEach(b=>{const on=b===btn;b.classList.toggle("active",on);b.setAttribute("aria-pressed",String(on))});filterProjects()}));
projectSearch?.addEventListener("input",filterProjects);
filterProjects();

const form=$("#contactForm"),status=$("#formStatus"),submit=$("#submitBtn");
const googleFormURL="https://docs.google.com/forms/u/0/d/e/1FAIpQLSflRXZrRr_cCyGBdfQo2WTqbEYaGsQgOWpzLXNiG2UxE0mpfw/formResponse";
form.addEventListener("submit",async e=>{e.preventDefault();submit.disabled=true;submit.textContent="SENDING...";try{await fetch(googleFormURL,{method:"POST",body:new FormData(form),mode:"no-cors"});form.reset();status.textContent="MESSAGE SENT! ⚡"}catch{status.textContent="COULDN'T SEND — TRY GITHUB/LINKEDIN."}submit.disabled=false;submit.innerHTML="SEND IT! <span>➜</span>"});
$("#year").textContent=new Date().getFullYear();
