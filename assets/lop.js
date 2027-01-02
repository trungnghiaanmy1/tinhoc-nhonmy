const goc_db=()=>DB.replace(/\/+$/,'');
async function tho(p,m,v){if(DB){const r=await fetch(`${goc_db()}/${p}.json`,m?{method:m,body:v===undefined?undefined:JSON.stringify(v)}:{});if(!r.ok)throw 0;return r.json()}
const k='db/'+p;if(m==='DELETE')return Object.keys(localStorage).filter(x=>x===k||x.startsWith(k+'/')).forEach(x=>localStorage.removeItem(x));if(m)return localStorage.setItem(k,JSON.stringify(v));return JSON.parse(localStorage.getItem(k)||'null')||con(p)}
async function lopCu(el,goc){let x={};try{x=await tho('phong')||{}}catch(e){el.innerHTML='<p>⚠️ Chưa tải được danh sách lớp.</p>';return}
const l=[];for(const b in x){const bai=BAI.find(y=>y.thu.endsWith('/'+b+'/'));if(!bai)continue;for(const m in x[b]){const r=x[b][m];if(m==='_lop'||!(r.info||r.hs))continue;l.push({b,m,bai,t:r.info?.t||0,n:Object.keys(r.hs||{}).length})}}
l.sort((a,b)=>b.t-a.t);const mo=el.querySelector('details')?.open;
el.innerHTML=`<details class="lopcu" ${mo?'open':''}><summary>📂 Lớp học đã mở (${l.length})</summary>${l.map((r,i)=>`<div class="lop"><button data-mo="${i}"><b>${r.m}</b> · ${r.bai.mon?'GD AI':'Tin'} ${r.bai.khoi} Bài ${r.bai.so} · ${r.n} HS<br><small>${r.t?new Date(r.t).toLocaleString('vi-VN'):'chưa rõ ngày tạo'}</small></button><button data-xoa="${i}" title="Xoá lớp">🗑️</button></div>`).join('')||'<p>Chưa có lớp nào.</p>'}</details>`;
el.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const r=l[b.dataset.mo??b.dataset.xoa];if(!sessionStorage.okgv){if(prompt('Mã giáo viên')!=='1234')return;sessionStorage.okgv=1}
if(b.dataset.mo!==undefined){localStorage.setItem('gv',r.m);location.href=goc+r.bai.thu+'giaovien.html?phong='+r.m;return}
if(confirm(`Thầy cô có chắc chắn xoá lớp ${r.m}? Toàn bộ bài làm của lớp ở bài học này sẽ mất, không khôi phục được.`)){await tho(`phong/${r.b}/${r.m}`,'DELETE');lopCu(el,goc)}}}
async function ghiSheet(d){try{const u=await tho('phong/_cauhinh/sheet');if(u)await fetch(u,{method:'POST',mode:'no-cors',body:JSON.stringify(d)})}catch(e){}}
