import {db,normalize,render} from './db.js';
const root=document.querySelector('#page'),status=document.querySelector('#status'),theme=document.querySelector('#theme');
import './theme.js';
render(root,normalize());let loading=false;
async function refresh(){if(loading)return;loading=true;try{if(!db)throw Error('Нет подключения Supabase');const {data,error}=await db.from('artist').select('content').eq('id',1).single();if(error)throw error;if(!data?.content)throw Error('Нет строки профиля id=1');render(root,normalize(data.content));document.title=data.content.name||'SAUBOL';status.textContent=''}catch(e){status.textContent='Не удалось загрузить профиль: '+e.message}finally{loading=false}}
refresh();window.addEventListener('focus',refresh);document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});window.addEventListener('storage',e=>{if(e.key==='saubol-published')refresh()});
document.querySelector('#share').onclick=async()=>{const url=location.hostname==='localhost'||location.hostname==='127.0.0.1'?'https://mukanovalisher06-collab.github.io/saubol/':location.origin+location.pathname;try{if(navigator.share){await navigator.share({title:document.title,url});return}await navigator.clipboard.writeText(url);status.textContent='Ссылка скопирована'}catch(e){if(e.name!=='AbortError')prompt('Скопируйте ссылку',url)}};
