import {createClient} from 'https://esm.sh/@supabase/supabase-js@2';
import {url,key} from './config.js';
export const db = url.startsWith('https://') ? createClient(url,key) : null;
export function safeUrl(s){try{const u=new URL(s);return ['https:','http:'].includes(u.protocol)?u.href:null}catch{return null}}
export const initial={name:'SAUBOL',bio:'Музыка • Артист',photo:'',links:[]};
