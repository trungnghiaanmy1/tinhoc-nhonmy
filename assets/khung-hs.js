// KHUNG TRANG HỌC SINH dùng chung cho mọi bài. Nội dung bài nằm trong data.js
const TIEU_DE=`Bài ${BAI_HOC.so}. ${BAI_HOC.ten}`;
document.title=''+TIEU_DE;
document.body.innerHTML="<header><div class=\"wrap\"><div class=\"top\"><a class=\"logo\" href=\"../../index.html\">💻 Phòng học Tin học</a></div><nav><a class=\"\" href=\"../../index.html\">Trang chủ</a><a class=\"\" href=\"../../tin-hoc-6/index.html\">Tin học 6</a><a class=\"\" href=\"../../tin-hoc-7/index.html\">Tin học 7</a><a class=\"\" href=\"../../tin-hoc-8/index.html\">Tin học 8</a><a class=\"\" href=\"../../tin-hoc-9/index.html\">Tin học 9</a></nav></div></header><div class=\"khung\"><aside><b id=\"phong\"></b><progress id=\"tien\" value=\"0\"></progress><div id=\"so_cau\"></div><div id=\"luu\"></div><button id=\"doi\" hidden>👤 Đổi học sinh</button><div id=\"tab\"></div></aside><main><h1>{TEN}</h1><div class=\"kv\"><h3>🎯 Sau bài học này, em đạt được</h3><ul>{MT}</ul></div><div class=\"kv\" id=\"vao\" hidden><h3>🚪 MÃ PHÒNG HỌC</h3><input id=\"ma\" placeholder=\"Nhập mã thầy cô cho\"> <button class=\"send\" id=\"vp\">Vào phòng</button><p id=\"bao\">Chưa có mã thì em vẫn tự học được.</p></div><p id=\"nx\" class=\"ok\"></p><div id=\"bai\"></div>\n<button id=\"xoa\">Làm lại từ đầu</button></main></div>\n".replaceAll('{TEN}',TIEU_DE).replaceAll('{KHOI}',BAI_HOC.khoi).replace('{MT}',BAI_HOC.muctieu.map(x=>'<li>'+x).join(''));
document.querySelector(`nav a[href="../../tin-hoc-${BAI_HOC.khoi}/index.html"]`)?.classList.add('on');

let KEY=BAI_HOC.khoa;
let s={};try{s=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
let gv=false,cur=0,pick=null,left=0,timer;
let hen,ID,TEN;
let chua=false;
const bao_luu=t=>{const e=document.getElementById('luu');if(e)e.textContent=t};
let hang=Promise.resolve();
const gui=()=>hang=hang.then(()=>{chua=false;return put(`phong/${ROOM}/hs/${ID}`,{ten:TEN,d:JSON.stringify(s)}).then(()=>bao_luu(DB?'✅ Đã lưu lên máy chủ':'⚠️ Chưa nối máy chủ: bài chỉ lưu trên máy này')).catch(()=>{chua=true;bao_luu('⚠️ Chưa gửi được, đang thử lại…')})});
setInterval(()=>{if(ID&&chua)gui()},5000);
addEventListener('pagehide',()=>{if(ID&&DB)fetch(`${DB.replace(/\/+$/,'')}/${pp('phong/'+ROOM+'/hs/'+ID)}.json`,{method:'PUT',keepalive:true,body:JSON.stringify({ten:TEN,d:JSON.stringify(s)})})});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}if(ID){clearTimeout(hen);hen=setTimeout(gui,800)}};
const tasks=i=>P[i].b.map((q,j)=>[q,i+'.'+j]).filter(x=>x[0].k);
const done=([q,k])=>!!(s['ok'+k]||s['sai'+k]);
const full=i=>tasks(i).length&&tasks(i).every(done);
const mix=n=>[...Array(n).keys()].sort((a,b)=>(a*7+3)%n-(b*7+3)%n||a-b);
let NX={};
const loi=k=>{const n=NX[k.replace('.','_')];return n&&(n.m||n.l)?`<p class="loi nxgv">👩‍🏫 Thầy cô: ${n.l?'❤️ ':''}💬 ${esc(n.m||'Thầy cô thích câu trả lời của em!')}</p>`:''};
function khoi(q,j,i){
if(q[0]==='§')return `<details class="chot" id="d${i}-${j}"><summary>✎ Ghi nhớ (bấm để xem)</summary><p>${q.slice(1)}</p></details>`;
if(!q.k)return q.startsWith('<h3')?q:`<div class="kv">${q}</div>`;
const k=i+'.'+j,v=s[k]??(q.k==='f'?'':[]);let h='';
if(q.k==='c')h=`<div class="abcd ${q.o.every(o=>o.length<22)?'ngan':''}">`+q.o.map((o,n)=>`<button data-c="${k}" data-n="${n}" class="${v.includes(n)?'on':''}"><b>${'ABCDEF'[n]}</b>${o}</button>`).join('')+'</div>';
if(q.k==='m')h=q.r.map((r,a)=>`<div class="dong"><span>${r[0]}</span><span>${q.cols.map((col,b)=>{const n=a*q.cols.length+b;return col.every(o=>o.length<16)?col.map(o=>`<button data-seg="${k}" data-n="${n}" data-v="${o}" class="${v[n]===o?'on':''}">${o}</button>`).join(''):`<select data-m="${k}" data-n="${n}"><option value="">Chọn…</option>${col.map(o=>`<option ${v[n]===o?'selected':''}>${o}</option>`).join('')}</select>`}).join('')}</span></div>`).join('');
if(q.k==='f')h=`<textarea rows="2" data-f="${k}" placeholder="Viết câu trả lời của em…"></textarea>${q.g?`<details class="goiy"><summary>💡 Gợi ý</summary><p>${q.g}</p></details>`:''}`;
const xong=s['ok'+k],sai=!xong&&s['sai'+k];
const nop=xong||sai,fb='';
if(q.k==='o')h=xepHTML(q,k,s[k]||q.d);
return `<div class="kv"><h3><span>❓ ${q.t}</span></h3><p>${q.q||''}</p>${h}<button class="send ${nop?'da':''}" data-nop="${k}">${nop?'ĐÃ NỘP ✓':'NỘP CÂU TRẢ LỜI'}</button><button data-lai="${k}">↻ LÀM LẠI</button>${fb}${loi(k)}${banBe(k,nop)}</div>`}
// Đánh giá chéo: thầy cô mở câu nào, em đã nộp câu đó mới xem và nhận xét được bài bạn
let CH={},DG={};
function banBe(k,nop){const K=k.replace('.','_'),n=Object.values(DG[K]||{}),tim=n.filter(x=>x.l).length;
const nhan=(tim?`<p>❤️ ${tim} bạn thích bài của em</p>`:'')+n.filter(x=>x.m).map(x=>`<p class="loi">💬 <b>${esc(x.ten)}</b>: ${esc(x.m)}</p>`).join('');
return nhan+(ID&&CH[K]?nop?`<button class="xemban" data-xb="${k}">❤️ Xem và nhận xét bài bạn</button>`:'<p><small>🤝 Em nộp câu trả lời rồi mới xem được bài bạn.</small></p>':'')}
const hopBan=document.body.appendChild(document.createElement('dialog'));
async function moBan(k){const K=k.replace('.','_'),[i,j]=k.split('.'),q=P[i].b[j];let hs,dg;
try{hs=await get(`phong/${ROOM}/hs`)||{};dg=await get(`phong/${ROOM}/dg`)||{}}catch(e){return alert('Chưa tải được, em thử lại.')}
const ds=Object.entries(hs).filter(([id])=>id!==ID).map(([id,x])=>({id,ten:x.ten,s:JSON.parse(x.d||'{}')})).filter(x=>x.s['ok'+k]||x.s['sai'+k]);
hopBan.innerHTML=`<div style="text-align:right"><button data-dong>✕ Đóng</button></div><b>${q.t}</b><p>${q.q||''}</p>`+(ds.map(x=>{const c=dg[x.id]?.[K]?.[ID]||{},t=Object.values(dg[x.id]?.[K]||{}).filter(v=>v.l).length;
return `<div class="kv" data-ban="${x.id}"><b>${esc(x.ten)}</b><p>${esc(tra(q,x.s[k]))}</p><button data-tim class="${c.l?'on':''}">❤️ <span>${t}</span></button> <textarea rows="2" maxlength="200" placeholder="Em viết nhận xét cho bạn…">${esc(c.m)}</textarea><button data-goi>Gửi</button> <small></small></div>`}).join('')||'<p>Chưa có bạn nào nộp câu này.</p>');
hopBan.onclick=async e=>{const b=e.target.closest('button');if(!b)return;if('dong' in b.dataset)return hopBan.close();const o=b.parentNode,tim=o.querySelector('[data-tim]');
const l=tim.classList.contains('on')!==(b===tim)?1:0;
try{await put(`phong/${ROOM}/dg/${o.dataset.ban}/${K}/${ID}`,{ten:TEN,l,m:o.querySelector('textarea').value.trim()});bao(o.dataset.ban);
if(b===tim){tim.classList.toggle('on');const n=tim.querySelector('span');n.textContent=+n.textContent+(l?1:-1)}else o.querySelector('small').textContent='Đã gửi ✅'}catch(x){o.querySelector('small').textContent='⚠️ Chưa gửi được.'}};
if(!hopBan.open)hopBan.showModal()}
// Điều khiển của giáo viên: MO=null là tự do, mảng là các phần được xem, false là đang chờ tải
let MO=ROOM?false:null;
const duocXem=i=>MO===null||!!MO&&MO.includes(i);
function apMo(){bai.querySelectorAll(':scope>section').forEach((x,i)=>x.hidden=!duocXem(i));
const h=bai.querySelector(':scope>h1');if(h)h.hidden=!P.some((p,i)=>p.n.startsWith('2')&&duocXem(i));
document.querySelectorAll('#tab a,.thanhmuc a').forEach(a=>a.hidden=!duocXem(parseInt(a.getAttribute('href').slice(2))));
let t=document.getElementById('cho');if(!t){t=document.createElement('p');t.id='cho';t.className='dan';bai.before(t)}
t.hidden=MO===null;t.textContent=MO===false?'⏳ Đang tải bài…':MO&&MO.length?'👨‍🏫 Em đang học theo phần thầy cô mở.':'⏳ Em chờ thầy cô mở bài nhé.'}
function ve(){
const mo=[...document.querySelectorAll('details[open]')].map(x=>x.id),ic=P.map(p=>({'1':'🚀','2.1':'📘','2.2':'💡','2.3':'🔍','2.4':'🛠️','3':'✏️','4':'🌍'})[p.n]);
bai.innerHTML=P.map((p,i)=>(i===1?'<h1>📚 2. Hình thành kiến thức</h1>':'')+`<section id="m${i}"><h2>${ic[i]} ${p.n}. ${p.t}</h2>${themSGK(p,location.pathname.match(/bai-(\d+)/)?.[1])}${p.dan?`<p class="dan">💬 ${p.dan}</p>`:''}${p.b.map((q,j)=>khoi(q,j,i).replace('class="muccon"',`class="muccon" id="m${i}-${j}"`).replace('class="kv"',`class="kv" id="m${i}-${j}"`)).join('')}<details class="chot" id="c${i}"><summary>📌 Chốt kiến thức (bấm để xem)</summary><ul><li>${p.chot.join('<li>')}</ul></details></section>`).join('');
mo.forEach(id=>{const x=id&&document.getElementById(id);if(x)x.open=true});
bai.querySelectorAll('[data-f]').forEach(t=>{t.value=s[t.dataset.f]||'';t.oninput=()=>{s[t.dataset.f]=t.value;save()}});
tab.innerHTML=P.map((p,i)=>`<a href="#m${i}">${ic[i]} ${p.n}. ${p.t}${full(i)?' ✅':''}</a>`+p.b.map((q,j)=>typeof q==='string'&&q.startsWith('<h3')?`<a class="phu" href="#m${i}-${j}">${q.replace(/<[^>]*>/g,'')}</a>`:q.k?`<a class="phu hoi" href="#m${i}-${j}">${q.t}</a>`:'').join('')).join('');
const all=P.flatMap((p,i)=>tasks(i)),n=all.filter(([q,k])=>s['ok'+k]||s['sai'+k]).length;
tien.max=all.length;tien.value=n;so_cau.textContent=`Đã làm ${n}/${all.length} câu`;apMo()}
function ve2(){const y=scrollY;save();ve();scrollTo(0,y)}
bai.onchange=e=>{const d=e.target.dataset;if(d.m){(s[d.m]=s[d.m]||[])[d.n]=e.target.value;delete s['ok'+d.m];delete s['sai'+d.m];ve2()}};
bai.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,n=+d.n;
if(d.xb)return moBan(d.xb);
if(d.mv){const[i,j]=d.mv.split('.');s[d.mv]=doi_cho(s[d.mv]||P[i].b[j].d,+d.i,+d.to);delete s['ok'+d.mv];delete s['sai'+d.mv];return ve2()}
if(d.lat){b.classList.toggle('on');return}
if(d.lai){delete s[d.lai];delete s['ok'+d.lai];delete s['sai'+d.lai]}
else if(d.seg){(s[d.seg]=s[d.seg]||[])[n]=d.v;delete s['ok'+d.seg];delete s['sai'+d.seg]}
else if(d.c){delete s['ok'+d.c];delete s['sai'+d.c];const [i,j]=d.c.split('.'),v=s[d.c]||[];s[d.c]=P[i].b[j].a.length>1?(v.includes(n)?v.filter(x=>x!==n):[...v,n]):[n]}
if(d.show){nhan.textContent=d.show.split(' ')[0]+' “7 giờ tập trung ở cổng trường”';return}
if(d.off){const on=b.textContent[0]==='⚪';b.textContent=(on?'🟢':'⚪')+b.textContent.slice(1);b.nextElementSibling.textContent=on?d.onn:d.off;return}
if(d.lai||d.seg||d.c){}
else if(d.the){pick=+d.the}
else if(d.gio){if(pick===null||!left)return alert(left?'Chọn một thẻ trước.':'Bấm Bắt đầu nhé.');(s[d.gio]=s[d.gio]||{})[pick]=n;pick=null}
else if(d.time){s[d.time]={};left=90;clearInterval(timer);timer=setInterval(()=>{left--;const x=document.getElementById('dong');if(x)x.textContent=left+'s';if(left<=0)clearInterval(timer)},1000)}
else if(d.c){const [i,j]=d.c.split('.'),q=P[i].b[j];let v=s[d.c]||[];s[d.c]=q.a.length>1?(v.includes(n)?v.filter(x=>x!==n):[...v,n]):[n]}
else if(d.o){let v=s[d.o]||[];s[d.o]=v.includes(n)?v.filter(x=>x!==n):[...v,n]}
else if(d.nop){const k=d.nop,[i,j]=k.split('.'),q=P[i].b[j],v=s[k];
if(q.k==='f'){if(!(v||'').trim())return alert('Em viết câu trả lời trước nhé.');s['ok'+k]=true}
else if(!(s['ok'+k]>0)){let ok;
if(q.k==='c')ok=(v||[]).length===q.a.length&&q.a.every(x=>v.includes(x));
if(q.k==='m'){const a=q.r.flatMap(r=>r.slice(1));ok=q.du?!!(v&&v[0]):a.every((x,n)=>v&&v[n]===x)}
if(q.k==='o'){const w=v||q.d;s[k]=w;ok=w.every((x,i)=>x===i)}
if(q.k==='g')ok=q.r.every((r,n)=>v&&v[n]===r[1]);
if(ok)s['ok'+k]=s['sai'+k]?5:10;else s['sai'+k]=1}}
else return;ve2()};
xoa.onclick=()=>{if(confirm('Xóa bài làm trên máy này?')){s={};left=0;ve2()}};
const vaoLop=async t=>{TEN=t;sessionStorage.setItem('ten'+ROOM,t);KEY+=ROOM+maHS(t);const id=maHS(t);let cu;
try{cu=await get(`phong/${ROOM}/hs/${id}`)}catch(e){so_cau.textContent='⚠️ Chưa kết nối được, đang thử lại…';KEY=KEY.slice(0,-(ROOM+id).length);return setTimeout(()=>vaoLop(t),3000)}
ID=id;s=cu?.d?JSON.parse(cu.d):{};
phong.textContent=`Phòng ${ROOM} · ${TEN}`;doi.hidden=false;doi.onclick=async()=>{await gui();if(chua)return alert('Bài chưa gửi được, em đợi một chút.');sessionStorage.removeItem('ten'+ROOM);location.reload()};
ve();gui();dongBo()};
if(ROOM){const t=sessionStorage.getItem('ten'+ROOM);t?vaoLop(t):hoiTen(ROOM).then(vaoLop)}
vao.hidden=!!ROOM;vp.onclick=async()=>{const R=ma.value.trim().toUpperCase().replace(/[^A-Z0-9-]/g,'');try{if(R&&await get(`phong/${R}/info`))location.search='?phong='+R;else bao.textContent='Chưa có phòng này.'}catch(e){bao.textContent='Không kết nối được.'}};
let keo;bai.ondragstart=e=>{keo=e.target.closest('[data-drag]')};bai.ondragover=e=>{if(e.target.closest('[data-drag]'))e.preventDefault()};
bai.ondrop=e=>{const t=e.target.closest('[data-drag]');if(!t||!keo||t.dataset.drag!==keo.dataset.drag)return;e.preventDefault();const k=t.dataset.drag,[i,j]=k.split('.');s[k]=doi_cho(s[k]||P[i].b[j].d,+keo.dataset.i,+t.dataset.i);delete s['ok'+k];delete s['sai'+k];ve2()};
ve();thanhMuc();
apMo();
// Đồng bộ với giáo viên: nhận xét, phần được xem, đánh giá chéo
let cuDK,cuCheo,dangGo=false,choVe=false;
bai.addEventListener('compositionstart',()=>dangGo=true);bai.addEventListener('compositionend',()=>{dangGo=false;if(choVe){choVe=false;veGiu()}});
// Vẽ lại mà giữ nguyên ô đang gõ và vị trí con trỏ
function veGiu(){if(dangGo){choVe=true;return}const a=document.activeElement,k=a?.dataset?.f,v=a?.value,b=a?.selectionStart,c=a?.selectionEnd;ve2();
const n=k&&bai.querySelector(`textarea[data-f="${k}"]`);if(n){n.value=v;n.focus({preventScroll:true});n.setSelectionRange(b,c)}}
async function capNx(){if(!ID)return;const x=await get(`phong/${ROOM}/nx/${ID}`)||{},truoc=s._nx||{};NX=x;if(JSON.stringify(x)===JSON.stringify(truoc))return;
baoHS(x,truoc,s);for(const a in x){const k=a.replace('_','.');if(x[a].lai&&s['lai'+k]!==x[a].lai){delete s[k];delete s['ok'+k];delete s['sai'+k];s['lai'+k]=x[a].lai}}s._nx=x;veGiu()}
async function capDK(){const d=await get(`phong/${ROOM}/dk`),moi=!d||d.che==='tu'?null:Object.values(d.ds||{}),j=JSON.stringify(moi);
if(j!==cuDK){const dau=cuDK===undefined;cuDK=j;MO=moi;apMo();if(!dau&&MO&&MO.length)document.getElementById('m'+MO[0])?.scrollIntoView()}}
async function capCheo(){if(!ID)return;const c=await get(`phong/${ROOM}/cheo`)||{},d=await get(`phong/${ROOM}/dg/${ID}`)||{},j=JSON.stringify([ID,c,d]);if(j!==cuCheo){cuCheo=j;CH=c;DG=d;veGiu()}}
const thu=(...f)=>f.forEach(x=>x().catch(()=>{}));
let es;
function dongBo(){thu(capNx,capDK,capCheo)}
if(ROOM){es=nghe(`phong/${ROOM}/tin`,(path,data)=>{if(path==='/'&&data&&typeof data==='object')return dongBo();const k=path.slice(1);if(k==='all')thu(capDK,capCheo);else if(k===ID)thu(capNx,capCheo)});
// Dự phòng: kết nối tốt thì 30 giây rà một lần, mất kết nối thì 4 giây
const vong=()=>{dongBo();setTimeout(vong,es?.readyState===1?30000:4000)};vong();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)dongBo()})}
// Menu môn Giáo dục AI
document.querySelector('header nav')?.insertAdjacentHTML('beforeend',`<a class="${BAI_HOC.mon?'on':''}" href="../../giao-duc-ai.html">Giáo dục AI</a>`);
if(BAI_HOC.mon)document.querySelector(`nav a[href="../../tin-hoc-${BAI_HOC.khoi}/index.html"]`)?.classList.remove('on');
