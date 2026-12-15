const media=matchMedia('(prefers-color-scheme: dark)');
const button=document.querySelector('#theme');
let choice='auto';try{choice=localStorage.getItem('saubol-theme-v4')||'auto'}catch{}
function apply(){const t=choice==='auto'?(media.matches?'dark':'light'):choice;document.documentElement.dataset.theme=t;button.textContent=choice==='auto'?'◐ Авто':t==='dark'?'☾':'☀';button.title='Тема: '+choice;}
button.onclick=()=>{choice=({auto:'light',light:'dark',dark:'auto'})[choice]||'auto';try{localStorage.setItem('saubol-theme-v4',choice)}catch{}apply()};media.addEventListener('change',apply);apply();
