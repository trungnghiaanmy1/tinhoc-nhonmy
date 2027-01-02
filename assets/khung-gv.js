// KHUNG TRANG GIÁO VIÊN dùng chung cho mọi bài. Nội dung bài nằm trong data.js
const TIEU_DE=`Bài ${BAI_HOC.so}. ${BAI_HOC.ten}`;
document.title='Giáo viên · '+TIEU_DE;
document.body.innerHTML="<header><div class=\"wrap\"><div class=\"top\"><a class=\"logo\" href=\"../../index.html\">💻 Phòng học Tin học</a></div><nav><a class=\"\" href=\"../../index.html\">Trang chủ</a><a class=\"\" href=\"../../tin-hoc-6/index.html\">Tin học 6</a><a class=\"\" href=\"../../tin-hoc-7/index.html\">Tin học 7</a><a class=\"\" href=\"../../tin-hoc-8/index.html\">Tin học 8</a><a class=\"\" href=\"../../tin-hoc-9/index.html\">Tin học 9</a></nav></div></header><div class=\"khung\"><aside class=\"gvk\"><details id=\"dn\" open><summary><b id=\"ten\">🔑 Mở buổi học</b></summary>Mã giáo viên<input id=\"mgv\" type=\"password\">Mã phòng học<input id=\"mp\" placeholder=\"Ví dụ: 6A1-T1\"><button id=\"moi\">Tạo mã mới</button><br>Tên giáo viên<input id=\"tgv\">Link Google Sheet (dán một lần)<input id=\"lsh\" placeholder=\"https://script.google.com/…/exec\"><button class=\"send\" id=\"mo\">Mở buổi học</button><p id=\"bao\"></p></details><div id=\"dkhien\"></div><div id=\"dslop\"></div><div id=\"tab\"></div></aside>\n<main><h1>👩‍🏫 {TEN}</h1><p class=\"loi\" id=\"canh\" hidden>⚠️ Web chưa nối máy chủ nên không nhận được bài từ máy khác. Cần dán địa chỉ Firebase vào assets/db.js.</p><div id=\"link\"></div><p><button class=\"send\" id=\"bc\">📥 Tải báo cáo Word</button> <span id=\"bcs\"></span></p><div id=\"bai\"></div><section id=\"tc\"><h2>📘 Tóm tắt bài học</h2><button id=\"to\">Phóng to toàn màn hình</button><div id=\"chieu\" class=\"kv\"></div></section></main></div><dialog id=\"hop\"></dialog>\n".replaceAll('{TEN}',TIEU_DE).replaceAll('{KHOI}',BAI_HOC.khoi).replace('{MT}',BAI_HOC.muctieu.map(x=>'<li>'+x).join(''));
document.querySelector(`nav a[href="../../tin-hoc-${BAI_HOC.khoi}/index.html"]`)?.classList.add('on');

const Q=P.flatMap((p,i)=>p.b.map((q,j)=>({q,k:i+'.'+j})).filter(x=>x.q.k));
let r={},hs=[],dang=null,mo_=false;
// Máy chủ đẩy phần thay đổi về, không phải tải lại cả lớp
let esGV,daCo=false,henTai;
function theoDoi(){esGV=nghe('phong/'+ROOM,(path,data,loai)=>{const a=path.split('/').filter(Boolean);
if(!a.length){r=loai==='put'?data||{}:Object.assign(r||{},data)}else{let x=r=r||{};a.slice(0,-1).forEach(k=>x=x[k]=x[k]||{});const c=a.at(-1);
if(loai==='patch')x[c]=Object.assign(x[c]||{},data);else if(data===null)delete x[c];else x[c]=data}daCo=true;clearTimeout(henTai);henTai=setTimeout(tai,300)})}
async function tai(){try{if(!(daCo&&esGV?.readyState===1))r=await get('phong/'+ROOM)||{}}catch(e){bao.textContent='Không tải được dữ liệu.';return}
hs=Object.entries(r.hs||{}).map(([id,x])=>({id,ten:x.ten,s:JSON.parse(x.d||'{}')}));
const n=document.getElementById('sohs');if(n)n.textContent=hs.length;
if(window.TD)TD.innerHTML=tienDo()}
const st=(h,x)=>x.q.k==='f'?(h.s['ok'+x.k]?['s','*']:['','']):h.s['ok'+x.k]?['v','✔']:h.s['sai'+x.k]?['x','✘']:['',''];
const tienDo=()=>`<p>${hs.length} học sinh · ✔ đúng · ✘ sai · <span style="background:#ffd54f">*</span> tự luận đã làm · ô trắng: chưa làm</p><div class="cuon"><table class="td"><tr><th rowspan="2">Học sinh</th>${P.map((p,i)=>`<th colspan="${Q.filter(x=>x.k.startsWith(i+'.')).length}">${p.n==='1'||p.n==='3'||p.n==='4'?p.t:'Phần '+p.n}</th>`).join('')}</tr><tr>${Q.map(x=>`<th title="${esc(x.q.t)}">${x.q.t.split('.')[0]}</th>`).join('')}</tr>${hs.map(h=>`<tr><th>${esc(h.ten)}</th>${Q.map(x=>{const[c,t]=st(h,x);return `<td class="${c}">${t}</td>`}).join('')}</tr>`).join('')}</table></div>`;
function xem(q){if(q.k==='c')return '<div class="abcd">'+q.o.map((o,n)=>`<button><b>${'ABCDEF'[n]}</b>${o}</button>`).join('')+'</div>';
if(q.k==='m')return q.r.map(x=>`<div class="dong"><span>${x[0]}</span><span>${q.cols.map(c=>c.join(' / ')).join(' · ')}</span></div>`).join('');
if(q.k==='o')return '<div class="xep">'+q.d.map(i=>`<div><span>${q.o[i]}</span></div>`).join('')+'</div>';
return '<textarea rows="2" disabled placeholder="Học sinh viết câu trả lời…"></textarea>'}
bai.innerHTML=P.map((p,i)=>`<section id="m${i}"><h2>${p.n}. ${p.t}</h2>${themSGK(p,location.pathname.match(/bai-(\d+)/)?.[1])}${p.dan?`<p class="dan">💬 ${p.dan}</p>`:''}${p.b.map((q,j)=>{if(!q.k){if(q[0]==='§')return `<div class="chot">✎ ${q.slice(1)}</div>`;return q.startsWith('<h3')?q.replace('class="muccon"',`class="muccon" id="m${i}-${j}"`):`<div class="kv">${q}</div>`}
return `<div class="kv" id="m${i}-${j}"><h3><span>❓ ${q.t}</span></h3><p>${q.q||''}</p>${xem(q)}<button class="send" data-tk="${i}.${j}">📊 Thống kê</button><button data-cheo="${i}_${j}">🤝 Mở đánh giá chéo</button></div>`}).join('')}<details class="chot"><summary>📌 Chốt kiến thức</summary><ul><li>${p.chot.join('<li>')}</ul></details></section>`).join('');
chieu.innerHTML=P.filter(p=>p.n.startsWith('2')).map((p,i)=>`<div class="tt"><b>${i+1}</b><div><h3>${p.t}</h3>${p.chot.map(c=>`<p>${c}</p>`).join('')}</div></div>`).join('');to.onclick=()=>chieu.requestFullscreen();
tab.innerHTML='<a href="#link">🔗 Link lớp học</a><a href="#bc">📥 Tải báo cáo</a>'+P.map((p,i)=>`<a href="#m${i}">${p.n}. ${p.t}</a>`+p.b.map((q,j)=>typeof q==='string'&&q.startsWith('<h3')?`<a class="phu" href="#m${i}-${j}">${q.replace(/<[^>]*>/g,'')}</a>`:q.k?`<a class="phu hoi" href="#m${i}-${j}">${q.t}</a>`:'').join('')).join('')+'<a href="#tc">📘 Tóm tắt bài học</a><a href="#" id="tk">📈 Thống kê tiến trình</a>';
const nx=(h,k)=>r.nx?.[h]?.[k.replace('.','_')]||{};
const gui=(h,k,them)=>put(`phong/${ROOM}/nx/${h}/${k.replace('.','_')}`,Object.assign(nx(h,k),them,{t:Date.now()})).then(()=>bao(h));
async function cua(k){await tai();hop.className='';dang=k;const x=Q.find(y=>y.k===k),q=x.q,tl=q.k==='f',N=hs.length;
const nop=hs.filter(h=>st(h,x)[0]),d=nop.filter(h=>st(h,x)[0]==='v').length,sai=nop.filter(h=>st(h,x)[0]==='x').length,pt=n=>N?Math.round(n*100/N):0;
hop.innerHTML=`<div class="hd"><h2>📊 ${q.t}</h2><span><button data-a="moi">↻ Cập nhật</button><button data-a="dong">✕ Đóng</button></span></div><p>${q.q||''}</p><p><small>Phòng ${esc(ROOM)} · Đã nộp ${nop.length}/${N} học sinh</small></p>
<div class="tke"><div class="tron" style="background:conic-gradient(${tl?`#ffd54f 0 ${pt(nop.length)}%,#ddd 0`:`#188038 0 ${pt(d)}%,#d93025 0 ${pt(d+sai)}%,#ddd 0`})"><b>${pt(tl?nop.length:d)}%</b></div><span>${tl?`🟨 Đã làm: ${nop.length}/${N}`:`🟩 Đúng: ${d}/${N} (${pt(d)}%)</span><span>🟥 Sai: ${sai}/${N} (${pt(sai)}%)`}</span><span>⬜ Chưa nộp: ${N-nop.length}</span>${tl?'':'<button data-a="khen">⭐ Khen cả nhóm làm đúng</button><button data-a="lai">🔁 Yêu cầu em làm sai làm lại</button>'}</div>
<table class="bang"><tr><th>Học sinh</th><th>Câu trả lời</th><th>Nhận xét của thầy cô</th><th>Bạn bè</th></tr>${hs.map(h=>{const[c,t]=st(h,x),n=nx(h.id,k);return `<tr><th>${esc(h.ten)}</th><td>${t} ${c?esc(tra(q,h.s[k])):'<i>Chưa nộp</i>'}</td><td><div class="nx"><textarea data-i="${h.id}" rows="2" placeholder="Thầy cô tự gõ nhận xét…">${esc(n.m)}</textarea><div>${chonMau()}${tl?`<button data-l="${h.id}">${n.l?'❤️ Đã thích':'👍 Thích'}</button>`:''}<button class="gui${n.m?' da':''}" data-g="${h.id}">${n.m?'✅ Đã gửi':'Gửi'}</button></div></div></td><td>${Object.entries(r.dg?.[h.id]?.[k.replace('.','_')]||{}).map(([ai,v])=>`<div>${v.l?'❤️ ':''}<b>${esc(v.ten)}</b> ${esc(v.m||'')} <button data-bo="${h.id}/${k.replace('.','_')}/${ai}" title="Xoá">✕</button></div>`).join('')}</td></tr>`}).join('')}</table><p id="kqg" class="ok"></p>`;
if(!hop.open)hop.showModal()}
let CH={};
const veCheo=()=>bai.querySelectorAll('[data-cheo]').forEach(b=>{const on=CH[b.dataset.cheo];b.textContent=on?'✅ Đang mở đánh giá chéo (bấm để đóng)':'🤝 Mở đánh giá chéo';b.classList.toggle('on',!!on)});
bai.onclick=async e=>{const c=e.target.dataset.cheo;if(c){if(!mo_)return alert('Thầy cô mở buổi học trước nhé.');CH[c]?delete CH[c]:CH[c]=1;veCheo();try{await put(`phong/${ROOM}/cheo`,CH);bao('all')}catch(x){alert('Chưa gửi được, thầy cô bấm lại.')}return}const k=e.target.dataset.tk;if(!k)return;if(!mo_)return alert('Thầy cô mở buổi học trước nhé.');cua(k)};
// Sửa lại nhận xét thì nút trở về “Gửi”
hop.addEventListener('input',e=>{const b=e.target.tagName==='TEXTAREA'&&e.target.closest('.nx')?.querySelector('.gui');if(b){b.textContent='Gửi';b.classList.remove('da')}});
hop.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,k=dang,x=Q.find(y=>y.k===k);
if(d.a==='dong')return hop.close();if(d.a==='tong'||d.a==='tt'||d.a==='in')return;if(d.a==='moi')return o?xemO(o.h,o.k):cua(k);
if(d.bo){try{await tho(`phong/${ROOM}/dg/${d.bo}`,'DELETE');bao(d.bo.split('/')[0]);b.parentNode.remove()}catch(e){alert('Chưa xoá được.')}return}
try{if(d.g){await gui(d.g,k,{m:hop.querySelector(`textarea[data-i="${d.g}"]`).value});b.textContent='✅ Đã gửi';b.classList.add('da');kqg.textContent='';return}
else if(d.l){await gui(d.l,k,{l:1});b.textContent='❤️ Đã thích'}
else{const c=d.a==='khen'?'v':'x';for(const h of hs.filter(h=>st(h,x)[0]===c))await gui(h.id,k,c==='v'?{m:'Thầy cô khen em làm đúng! 👏',l:1}:{m:'Em hãy làm lại nhé!',lai:Date.now()})}
kqg.textContent='Đã gửi ✅'}catch(e){kqg.textContent='⚠️ Chưa gửi được.'}};
bc.onclick=async()=>{if(!mo_)return alert('Thầy cô mở buổi học trước nhé.');bc.disabled=true;bcs.textContent='Đang tạo báo cáo…';try{await taiBaoCao();ghiSheet({viec:'Tải báo cáo',bai:document.querySelector('main h1').textContent.slice(3),lop:ROOM,gv:r.info?.gv,so:hs.length,dung:hs.reduce((a,h)=>a+Q.filter(x=>st(h,x)[0]==='v').length,0),sai:hs.reduce((a,h)=>a+Q.filter(x=>st(h,x)[0]==='x').length,0),link:location.href});bcs.textContent='Đã tải ✅'}catch(e){console.error(e);bcs.textContent='⚠️ Chưa tạo được báo cáo, kiểm tra mạng rồi thử lại.'}bc.disabled=false};
async function tienTrinh(){await tai();hop.className='vua';hop.innerHTML=`<div class="hd"><b>📈 Tiến trình lớp ${esc(ROOM)} · ${hs.length} HS</b><span><button data-a="tong">📊 Toàn bài</button><button data-a="tt">↻</button><button data-a="dong">✕</button></span></div><small>✔ đúng · ✘ sai · * tự luận · trắng: chưa làm. Bấm vào ô để xem bài.</small><div class="cuon"><table class="td"><tr><th rowspan="2">Học sinh</th>${P.map((p,i)=>`<th colspan="${Q.filter(x=>x.k.startsWith(i+'.')).length}">${p.n}</th>`).join('')}</tr><tr>${Q.map(x=>`<th title="${esc(x.q.t)}">${x.q.t.match(/\d+/)}</th>`).join('')}</tr>${hs.map(h=>`<tr><th>${esc(h.ten)}</th>${Q.map(x=>{const[c,t]=st(h,x);return `<td class="${c}" data-h="${h.id}" data-k="${x.k}">${t}</td>`}).join('')}</tr>`).join('')}</table></div>`;if(!hop.open)hop.showModal()}
// o khác null: đang xem một ô của bảng tiến trình, đóng thì quay về bảng
let o=null;
async function xemO(h,k){const q=Q.find(x=>x.k===k).q;await cua(k);o={h,k};
hop.querySelectorAll('.bang textarea').forEach(i=>{if(i.dataset.i!==h)i.closest('tr').remove()});hop.querySelectorAll('[data-a="khen"],[data-a="lai"]').forEach(b=>b.remove());
const dung=q.k==='c'?tra(q,q.a):q.k==='m'?tra(q,q.r.flatMap(x=>x.slice(1))):q.k==='o'?q.o.join(' → '):'';
if(dung)hop.querySelector('.bang').insertAdjacentHTML('beforebegin',`<p class="loi">Đáp án đúng: ${dung}</p>`)}
hop.addEventListener('click',e=>{if(e.target.dataset.a==='tt')return tienTrinh();if(e.target.dataset.a==='tong')return toanBai();if(e.target.dataset.a==='in')return inBaoCao();const td=e.target.closest('td[data-k]');if(td)xemO(td.dataset.h,td.dataset.k)});
hop.addEventListener('close',()=>{if(o){o=null;tienTrinh()}});
tk.onclick=e=>{e.preventDefault();if(!mo_)return alert('Thầy cô mở buổi học trước nhé.');tienTrinh()};
// Bảng điều khiển phần bài học sinh được xem
async function dieuKhien(){const o=document.getElementById('dkhien');if(!o)return;
let d;try{d=await get(`phong/${ROOM}/dk`)}catch(e){o.textContent='⚠️ Chưa tải được điều khiển, thầy cô tải lại trang.';return}
let che=d?.che||'tu',ds=Object.values(d?.ds||{}),loi='';
const ten=i=>P[i]?`${P[i].n}. ${P[i].t}`:'';
const ve=()=>{o.innerHTML=`<div class="dk"><b>🎛️ Học sinh được xem</b>${[['tu','🔓 Tự do'],['thay','👨‍🏫 Theo thầy cô'],['chon','☑️ Tùy chọn']].map(([v,t])=>`<button data-che="${v}" class="${che===v?'on':''}">${t}</button>`).join('')}
${che==='tu'?'<small>Học sinh xem toàn bài.</small>':che==='thay'?`<small>Tự theo màn hình thầy cô. Học sinh đang thấy: <b>${ten(ds[0])}</b></small>`:`<small>Bấm để mở hoặc khoá từng phần:</small>${P.map((p,i)=>`<button data-p="${i}" class="${ds.includes(i)?'on':''}">${ds.includes(i)?'👁️':'🔒'} ${ten(i)}</button>`).join('')}`}<small class="no">${loi}</small></div>`};
let hang=Promise.resolve(),hen;
const gui=()=>{loi='';ve();const gt={che,ds};hang=hang.then(()=>put(`phong/${ROOM}/dk`,gt)).then(()=>bao('all')).catch(()=>{loi='⚠️ Chưa gửi được, thầy cô bấm lại chế độ.';ve()})};
// Phần đang hiện trên màn hình giáo viên: phần cuối cùng đã cuộn qua giữa màn hình
const dang=()=>{let r=0;P.forEach((p,i)=>{const x=document.getElementById('m'+i);if(x&&x.getBoundingClientRect().top<=innerHeight*.5)r=i});return r};
addEventListener('scroll',()=>{clearTimeout(hen);hen=setTimeout(()=>{if(che!=='thay')return;const i=dang();if(ds[0]!==i){ds=[i];gui()}},400)},true);
o.onclick=e=>{const b=e.target.closest('button');if(!b)return;
if(b.dataset.che){che=b.dataset.che;if(che==='thay')ds=[dang()]}
else{const i=+b.dataset.p;ds=ds.includes(i)?ds.filter(x=>x!==i):[...ds,i].sort((a,c)=>a-c)}
gui()};
ve();if(che==='thay')document.getElementById('m'+ds[0])?.scrollIntoView()}
function chay(){put(`phong/_lop/${ROOM}`,{gv:tgv.value}).then(dsLop).catch(()=>{});mo_=true;dn.open=false;ten.innerHTML=`Phòng ${esc(ROOM)} · <span id="sohs">0</span> HS`;
const u=new URL('index.html?phong='+ROOM,location.href).href;link.innerHTML=`<div class="moi"><div><h2>📲 Mời học sinh vào lớp ${esc(ROOM)}</h2>Quét mã QR hoặc mở đường link:<code>${esc(u)}</code><button id="cp">📋 Sao chép link</button> <small>Bấm mã QR để phóng to</small></div><div id="qr"></div></div>`;cp.onclick=()=>navigator.clipboard.writeText(u).then(()=>cp.textContent='Đã sao chép ✅');
if(window.QRCode){new QRCode(qr,{text:u,width:400,height:400});qr.onclick=()=>qr.classList.toggle('lon')}
if(location.search.includes('tiendo'))document.querySelector('header')?.remove();
if(location.search.includes('tiendo'))document.querySelector('.khung').outerHTML='<main><h1>📈 Thống kê tiến trình</h1><div id="TD"></div></main>';
tai();setInterval(tai,5000);theoDoi();dieuKhien();get(`phong/${ROOM}/cheo`).then(x=>{CH=x||{};veCheo()}).catch(()=>{})}
canh.hidden=!!DB;const dsLop=()=>lopCu(dslop,'../../');
dsLop();
mp.value=ROOM;moi.onclick=()=>mp.value='6A-'+Math.floor(1000+Math.random()*9000);
mo.onclick=async()=>{const M=mp.value.trim().toUpperCase().replace(/[^A-Z0-9-]/g,'');if(mgv.value!=='1234')return bao.textContent='Sai mã giáo viên.';if(!M)return bao.textContent='Nhập mã phòng.';
try{const cu=await get(`phong/${M}/info`).catch(()=>null);await put(`phong/${M}/info`,{gv:tgv.value,t:cu?.t||Date.now()});if(lsh.value.trim())await tho('phong/_cauhinh/sheet','PUT',lsh.value.trim());lsh.value='';await baoSheet();await ghiSheet({viec:cu?'Mở lại lớp':'Tạo lớp',bai:document.querySelector('main h1').textContent.slice(3),lop:M,gv:tgv.value,link:new URL('giaovien.html?phong='+M,location.href).href});await put(`phong/_lop/${M}`,{gv:tgv.value});sessionStorage.okgv=1;localStorage.setItem('gv',M);if(M===ROOM)chay();else location.search='?phong='+M}catch(e){bao.textContent='Không kết nối được.'}};
thanhMuc();
if(ROOM&&localStorage.getItem('gv')===ROOM)chay();
// Báo cho giáo viên biết link Google Sheet đã được lưu (không hiện link)
const baoSheet=()=>tho('phong/_cauhinh/sheet').then(u=>{if(!u)return;lsh.placeholder='✅ Đã lưu link Google Sheet';lsh.title='Để trống nếu không đổi. Dán link mới để thay.'}).catch(()=>{});
baoSheet();
// Menu môn Giáo dục AI
document.querySelector('header nav')?.insertAdjacentHTML('beforeend',`<a class="${BAI_HOC.mon?'on':''}" href="../../giao-duc-ai.html">Giáo dục AI</a>`);
if(BAI_HOC.mon)document.querySelector(`nav a[href="../../tin-hoc-${BAI_HOC.khoi}/index.html"]`)?.classList.remove('on');
// Thống kê toàn bài: trình bày dạng báo cáo kết quả, in hoặc lưu PDF được
async function toanBai(){await tai();const N=hs.length,pt=(a,b)=>b?Math.round(a*100/b):0,chu=t=>String(t||'').replace(/<[^>]+>/g,' ').trim();
const ten=k=>{const p=P[k.split('.')[0]],n=Q.find(x=>x.k===k).q.t.match(/\d+/);return`${p.n==='1'?'Khởi động':p.n==='3'?'Luyện tập':p.n==='4'?'Vận dụng':'Mục '+p.n} – Câu ${n}`};
const da=(h,k)=>h.s['ok'+k]||h.s['sai'+k];
const cau=Q.map(x=>{const tl=x.q.k==='f',lam=hs.filter(h=>da(h,x.k)).length,dung=tl?0:hs.filter(h=>h.s['ok'+x.k]).length;return{x,tl,lam,dung,sai:tl?0:lam-dung}});
const em=hs.map(h=>{const lam=Q.filter(x=>da(h,x.k)),tn=lam.filter(x=>x.q.k!=='f'),d=tn.filter(x=>h.s['ok'+x.k]).length,a=lam.length/(Q.length||1),b=tn.length?d/tn.length:1;
return{h,lam:lam.length,tn:tn.length,d,tl:lam.length-tn.length,nx:Q.filter(x=>nx(h.id,x.k).m).length,khen:Q.filter(x=>nx(h.id,x.k).l).length,muc:a>=.8&&b>=.7?0:a>=.5&&b>=.5?1:2}});
const MUC=['Hoàn thành tốt','Hoàn thành','Chưa hoàn thành'],MAU=['#188038','#1565c0','#d93025'];
const yeu=cau.filter(c=>!c.tl&&c.lam&&c.dung/c.lam<.75).sort((a,b)=>a.dung/a.lam-b.dung/b.lam).slice(0,3);
const doan=(v,m)=>v?`<i style="width:${v*100/N}%;background:${m}">${v}</i>`:'';
hop.className='bc';hop.innerHTML=`<div class="hd"><span></span><span><button data-a="tt">← Tiến trình</button><button data-a="in">🖨️ In / Lưu PDF</button><button data-a="dong">✕</button></span></div>
<div id="baocao"><h2>Báo cáo kết quả: Bài ${BAI_HOC.so}. ${BAI_HOC.ten}</h2><p>Buổi học: <b>${esc(ROOM)}</b> · Lúc: ${new Date().toLocaleString('vi-VN')} · Đánh giá theo mức hoàn thành (CV 5588), không phải điểm số.</p>
<div class="tong"><span><b>${N}</b>nhóm / học sinh</span><span><b>${pt(cau.reduce((a,c)=>a+c.lam,0),N*Q.length)}%</b>câu đã nộp (trung bình)</span>${MUC.map((m,i)=>`<span><b style="color:${MAU[i]}">${em.filter(e=>e.muc===i).length}</b>${m}</span>`).join('')}</div>
${yeu.length?`<p class="canh">⚠️ Câu nhiều em làm chưa đúng: ${yeu.map(c=>`${ten(c.x.k)} (${c.dung}/${c.lam} đúng)`).join('; ')} → nên giảng lại.</p>`:''}
<h3>Biểu đồ đúng / sai theo từng câu</h3><table class="bd">${cau.map(c=>`<tr><th>${ten(c.x.k)}</th><td><div class="chong">${doan(c.dung,'#188038')}${doan(c.sai,'#d93025')}${doan(c.tl?c.lam:0,'#1565c0')}${doan(N-c.lam,'#c9ced6')}</div></td><td>${c.tl||!c.lam?'–':pt(c.dung,c.lam)+'%'}</td></tr>`).join('')}</table>
<p class="chu"><span style="background:#188038"></span>Đúng <span style="background:#d93025"></span>Chưa đúng <span style="background:#1565c0"></span>Tự luận đã nộp <span style="background:#c9ced6"></span>Chưa nộp</p>
<h3>1. Kết quả theo nhóm / học sinh</h3><table class="td"><tr><th>#</th><th>Nhóm / Học sinh</th><th>Đã nộp</th><th>Câu chấm được: đúng</th><th>Câu tự luận</th><th>Nhận xét / Khen</th><th>Mức</th></tr>${em.map((e,i)=>`<tr><td>${i+1}</td><th>${esc(e.h.ten)}</th><td>${e.lam}/${Q.length}</td><td>${e.tn?e.d+'/'+e.tn:'–'}</td><td>${e.tl}</td><td>${e.nx} / ${e.khen}</td><td style="color:${MAU[e.muc]};font-weight:700">${MUC[e.muc]}</td></tr>`).join('')}</table>
<h3>2. Kết quả theo câu hỏi</h3><table class="td"><tr><th>Câu</th><th>Nội dung</th><th>Số đã nộp</th><th>Tỉ lệ đúng</th></tr>${cau.map(c=>`<tr><th>${ten(c.x.k)}</th><td style="text-align:left">${esc(chu(c.x.q.q))}</td><td>${c.lam}/${N}</td><td>${c.tl?'tự luận':c.lam?`${pt(c.dung,c.lam)}% (${c.dung}/${c.lam})`:'–'}</td></tr>`).join('')}</table>
<p><small>Quy ước mức: <b>Hoàn thành tốt</b> – nộp ≥ 80% số câu và đúng ≥ 70% câu chấm được; <b>Hoàn thành</b> – nộp ≥ 50% và đúng ≥ 50%; còn lại <b>Chưa hoàn thành</b>. Giáo viên điều chỉnh khi nhận xét.</small></p></div>`;if(!hop.open)hop.showModal();hop.scrollTop=0}
// In trong cửa sổ riêng để ra đủ nhiều trang
function inBaoCao(){const w=window.open('','_blank');if(!w)return alert('Trình duyệt đang chặn cửa sổ mới, thầy cô cho phép rồi bấm lại.');
w.document.write(`<!doctype html><meta charset="utf-8"><title>Báo cáo ${esc(ROOM)}</title><link rel="stylesheet" href="${new URL('../../assets/style.css',location.href)}"><body class="in">${document.getElementById('baocao').outerHTML}</body>`);w.document.close();w.onload=()=>w.print()}
