<script id="wg-letters">(function(){function run(){
var root=document.getElementById("wglt");if(!root)return;var letters=root.querySelectorAll(".lt"),envs=root.querySelectorAll(".env");
function ev(name,p){if(typeof window.gtag==="function")window.gtag("event",name,p)}
function group(g){
root.querySelectorAll(".tb button").forEach(function(x){x.setAttribute("aria-pressed",x.dataset.g===g)});
root.querySelectorAll(".pile").forEach(function(x){x.hidden=x.dataset.p!==g});
}
function open(id){
var t=document.getElementById("to-"+id);
if(!t||!t.classList.contains("lt"))return false;
letters.forEach(function(l){l.hidden=l!==t});
envs.forEach(function(e){if(e.dataset.l===id)e.setAttribute("aria-current","true");else e.removeAttribute("aria-current")});
var on=root.querySelector(".env[aria-current]");if(on)group(on.closest(".pile").dataset.p);
return t;
}
root.addEventListener("click",function(e){
var a=e.target.closest("a[data-l]"),k=e.target.closest('a[href="#pile"]'),b=e.target.closest("button[data-v]"),g=e.target.closest("button[data-g]");
if(g){group(g.dataset.g);ev("letter_group",{group:g.dataset.g})}
if(k){e.preventDefault();e.stopPropagation();document.getElementById("pile").scrollIntoView({block:"start"})}
if(a){
e.stopPropagation();
var t=open(a.dataset.l);
if(t){e.preventDefault();try{history.replaceState(null,"","#to-"+a.dataset.l)}catch(x){}t.scrollIntoView({block:"start"});ev("letter_open",{letter_id:a.dataset.l})}
}
if(b){
var l=b.closest(".lt"),v=b.dataset.v;
l.querySelectorAll("button[data-v]").forEach(function(x){x.setAttribute("aria-pressed",x===b)});
l.querySelectorAll("[data-r]").forEach(function(x){x.hidden=x.dataset.r!==v});
ev("letter_vote",{letter_id:l.id.slice(3),vote:v});
}
},true);
function fromHash(){if(location.hash.indexOf("#to-")===0){var t=open(location.hash.slice(4));if(t)t.scrollIntoView({block:"start"})}}
window.addEventListener("hashchange",fromHash);fromHash();
}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run()})();