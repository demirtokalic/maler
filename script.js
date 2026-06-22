const menuToggle=document.querySelector(".menu-toggle");
const mainNav=document.querySelector(".main-nav");
if(menuToggle&&mainNav){menuToggle.addEventListener("click",()=>{const o=mainNav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",o?"true":"false")});mainNav.querySelectorAll("a").forEach(l=>l.addEventListener("click",()=>{mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false")}))}
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(e=>ob.observe(e));
const form=document.getElementById("leadForm");
if(form){form.addEventListener("submit",e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent("Anfrage über Demo-Website");const body=encodeURIComponent(`Name: ${d.get("name")||""}\nTelefon: ${d.get("phone")||""}\nLeistung: ${d.get("service")||""}\n\nNachricht:\n${d.get("message")||""}`);window.location.href=`mailto:kontakt@beispielbetrieb.de?subject=${subject}&body=${body}`})}