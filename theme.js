const button=document.querySelector('#theme');
let choice='dark';try{if(localStorage.getItem('saubol-theme-v41')==='light')choice='light'}catch{}
function apply(){document.documentElement.dataset.theme=choice;button.textContent=choice==='dark'?'☀':'☾';button.title=choice==='dark'?'Включить светлую тему':'Включить тёмную тему';button.setAttribute('aria-label',button.title)}
button.onclick=()=>{choice=choice==='dark'?'light':'dark';try{localStorage.setItem('saubol-theme-v41',choice)}catch{}apply()};apply();
