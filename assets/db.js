// Dán địa chỉ Firebase Realtime Database vào đây, ví dụ 'https://ten-du-an-default-rtdb.asia-southeast1.firebasedatabase.app'
const DB='https://tinhoc-nhonmy-68250-default-rtdb.asia-southeast1.firebasedatabase.app/';
const BID=(location.pathname||'').match(/bai-\d+/)?.[0]||'bai-01',pp=p=>p.replace(/^phong\//,`phong/${BID}/`);
const get=async p=>{p=pp(p);if(!DB)return JSON.parse(localStorage.getItem('db/'+p)||'null')||con(p);const r=await fetch(`${DB.replace(/\/+$/,'')}/${p}.json`);if(!r.ok)throw 0;return r.json()};
const put=async(p,v)=>{p=pp(p);if(!DB)return localStorage.setItem('db/'+p,JSON.stringify(v));if(!(await fetch(`${DB.replace(/\/+$/,'')}/${p}.json`,{method:'PUT',body:JSON.stringify(v)})).ok)throw 0};
function con(p){const o={};for(const k in localStorage)if(k.startsWith('db/'+p+'/')){const a=k.slice(p.length+4).split('/');let x=o;a.slice(0,-1).forEach(y=>x=x[y]=x[y]||{});x[a.pop()]=JSON.parse(localStorage[k])}return Object.keys(o).length?o:null}
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
const ROOM=(new URLSearchParams(location.search).get('phong')||'').toUpperCase().replace(/[^A-Z0-9-]/g,'');
