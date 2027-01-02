const canh=a=>'<div class="canh">'+a.map((x,i)=>`<div style="animation-delay:${i*.9}s"><i>${x[0]}</i>${x[1]}</div>`).join('<b>➜</b>')+'</div>';
function thay(i,t,q){const b=P[i].b,j=b.findIndex(x=>x.k==='f'&&x.t===t);if(j>=0)b[j]=q}
function truoc(i,t,h){const b=P[i].b,j=b.findIndex(x=>x.t===t);if(j>=0)b.splice(j,0,h)}
function hoanThien(){let h=7;const rnd=n=>(h=(h*1103515245+12345)%2147483648)%n;
const tron=n=>{const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(rnd(1000)/1000*(i+1));[a[i],a[j]]=[a[j],a[i]]}if(a.every((x,i)=>x===i))a.reverse();return a};
const sach=s=>s.replace(/\s*\(SGK[^)]*\)/g,'').replace(/(Đọc|Quan sát|Dùng|Xem)[^.?]*(mục|Hình|Bảng)\s*[\d.]*[\d]\.?\s*/g,'').replace(/SGK trang \d+/g,'').trim();
P.forEach(p=>{let n=0;p.b=p.b.map(q=>{if(typeof q==='string')return q.startsWith('<h3')?q.replace(/Câu hỏi SGK trang \d+/,'Câu hỏi củng cố').replace(/Đọc hiểu và câu hỏi/,'Tìm hiểu thêm'):q;
q.q=sach(q.q||'');q.t=`Câu ${++n}. `+sach(q.t).replace(/^Câu \d+( và \d+)?[:.]?\s*|^\d\.\s*/,'');
if(q.k==='c'){const o=tron(q.o.length);q.a=q.a.map(a=>o.indexOf(a)).sort();q.o=o.map(i=>q.o[i])}
if(q.k==='m'){q.r=tron(q.r.length).map(i=>q.r[i]);q.cols=q.cols.map(c=>c.every(x=>x.length<16)?c:tron(c.length).map(i=>c[i]))}
if(q.k==='o')q.d=tron(q.o.length);return q})})}
function hoiTen(room){return new Promise(xong=>{const d=document.createElement('div');d.className='phu';document.body.append(d);
const nhap=(cu='')=>{d.innerHTML=`<div class="hopten"><div class="to">🎒</div><h2>Vào lớp học</h2><p class="ma">Mã lớp: <b>${esc(room)}</b></p><input maxlength="40" placeholder="Nhập họ và tên của em" value="${esc(cu)}"><button class="send">OK</button></div>`;
const i=d.querySelector('input'),ok=()=>{const t=i.value.trim();if(t)hoi(t);else i.focus()};d.querySelector('button').onclick=ok;i.onkeydown=e=>{if(e.key==='Enter')ok()};i.focus()};
const hoi=t=>{d.innerHTML=`<div class="hopten"><div class="to">🤔</div><h2>Em kiểm tra lại nhé</h2><p>Em có chắc chắn là:</p><p class="ma">Lớp <b>${esc(room)}</b><br>Họ tên <b>${esc(t)}</b></p><button>✏️ Sửa lại</button><button class="send">✅ Đúng rồi</button></div>`;
const[s,y]=d.querySelectorAll('button');s.onclick=()=>nhap(t);y.onclick=()=>{d.remove();xong(t)}};nhap()})}
const phan=p=>['1','3','4'].includes(p.n)?p.t:'phần '+p.n;
const xoaDL=async p=>{if(DB)return put(p,null);const k='db/'+pp(p);Object.keys(localStorage).filter(x=>x===k||x.startsWith(k+'/')).forEach(x=>localStorage.removeItem(x))};
const maHS=t=>'n_'+btoa(unescape(encodeURIComponent(t.trim().toLowerCase().replace(/\s+/g,' ').normalize()))).replace(/\//g,'_').replace(/\+/g,'-').replace(/=/g,'');
let am;addEventListener('pointerdown',()=>{try{am=am||new AudioContext();am.resume()}catch(e){}});
function keu(ns,loai){if(!am)return;ns.forEach((f,i)=>{const o=am.createOscillator(),g=am.createGain(),t=am.currentTime+i*.15;o.type=loai;o.frequency.value=f;g.gain.setValueAtTime(.2,t);g.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(g).connect(am.destination);o.start(t);o.stop(t+.3)})}
let cho=Promise.resolve();
function voTay(){if(!am)return;const t=am.currentTime,n=am.sampleRate*.04,b=am.createBuffer(1,n,am.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);
for(let k=0;k<420;k++){const o=am.createBufferSource(),f=am.createBiquadFilter(),g=am.createGain(),x=Math.random()*3.9;o.buffer=b;f.type='bandpass';f.frequency.value=900+Math.random()*1600;g.gain.value=(.15+Math.random()*.35)*(x>3?(4-x):1);o.connect(f).connect(g).connect(am.destination);o.start(t+x)}}
function hieuUng(kieu,chu){cho=cho.then(()=>new Promise(xong=>{const d=document.createElement('div');d.className='bao '+kieu;d.innerHTML=`<div>${chu}</div>`+(kieu==='khen'?[...Array(70)].map((x,i)=>`<u style="left:${i*37%100}%;background:hsl(${i*47},90%,55%);animation-duration:${2+i%5*.4}s;animation-delay:${i%10/8}s"></u>`).join(''):'');document.body.append(d);
if(kieu==='khen'){keu([523,659,784,1047],'triangle');voTay()}else if(kieu==='sai')keu([220,165],'sawtooth');else keu([1319,1760],'sine');setTimeout(()=>{d.remove();xong()},4000)}))}
function baoHS(x,cu,s){for(const a in x){const n=x[a],o=cu[a]||{};if(JSON.stringify(n)===JSON.stringify(o))continue;const k=a.replace('_','.'),[i,j]=k.split('.'),q=P[i]?.b[j];if(!q)continue;const c=`CÂU ${q.t.match(/\d+/)} (${phan(P[i])})`.toUpperCase();
if(n.lai&&n.lai!==o.lai)hieuUng('sai',`❌ ${c}: ĐÁP ÁN CHƯA ĐÚNG, EM THỬ TRẢ LỜI LẠI NHÉ!`);else if(q.k!=='f'&&n.l&&/khen/.test(n.m||''))hieuUng('khen',`🎉 CHÚC MỪNG EM ĐÃ ĐƯỢC KHEN VÌ LÀM ĐÚNG ${c}!`);else if(q.k!=='f'&&s['sai'+k])hieuUng('sai',`❌ ${c}: ĐÁP ÁN CHƯA ĐÚNG, EM THỬ TRẢ LỜI LẠI NHÉ!`);else hieuUng('tin',`🔔 THẦY CÔ ĐÃ NHẬN XÉT ${c} CỦA EM, EM HÃY VÀO XEM NHÉ!`)}}
const xepHTML=(q,k,v)=>'<div class="xep">'+v.map((x,i)=>`<div draggable="true" data-drag="${k}" data-i="${i}"><b>${i+1}</b><span>${q.o[x]}</span><p><button data-mv="${k}" data-i="${i}" data-to="${i-1}">◀</button><button data-mv="${k}" data-i="${i}" data-to="${i+1}">▶</button></p></div>`).join('')+'</div><small>Kéo thả thẻ hoặc bấm ◀ ▶ để sắp xếp.</small>';
const doi_cho=(v,i,j)=>{if(j<0||j>=v.length)return v;const w=[...v];w.splice(j,0,...w.splice(i,1));return w};
function thanhMuc(){const n=document.createElement('nav');n.className='thanhmuc';n.innerHTML=P.map((p,i)=>`<a href="#m${i}">${['1','3','4'].includes(p.n)?'':p.n+' '}${p.t}</a>`).join('');document.getElementById('bai').before(n)}
// Thêm câu hỏi vào cuối mỗi mục, giữ nguyên thứ tự câu cũ để không lệch bài đã lưu
function bo(text){text.trim().split('\n').forEach(dong=>{const[dau,...r]=dong.split('|'),[,n,k,hoi]=dau.match(/^(\S+) (\w) (.*)$/),p=P.find(x=>x.n===n);let h=[...hoi].reduce((a,c)=>(a*31+c.charCodeAt(0))%99991,7);
const tron=m=>{const a=[...Array(m).keys()];for(let i=m-1;i>0;i--){h=(h*75+74)%65537;const j=h%(i+1);[a[i],a[j]]=[a[j],a[i]]}if(a.every((x,i)=>x===i))a.reverse();return a};
const so=`Câu ${p.b.filter(x=>x.k).length+1}. `;let q;
if(k==='C'||k==='X'){const o=r.map(x=>x.replace(/^!/,'')),dung=k==='C'?[0]:r.flatMap((x,i)=>x[0]==='!'?[]:[i]),t=tron(o.length);q={k:'c',t:so+(k==='C'?'Chọn đáp án':'Chọn nhiều đáp án'),q:hoi,o:t.map(i=>o[i]),a:dung.map(i=>t.indexOf(i)).sort(),h:''}}
else if(k==='O')q={k:'o',t:so+'Kéo thả sắp xếp',q:hoi,o:r,d:tron(r.length)};
else{const c=r.map(x=>x.split('='));q={k:'m',t:so+'Ghép đôi',q:hoi,cols:[[...new Set(c.map(x=>x[1]))].sort()],r:tron(c.length).map(i=>c[i]),h:''}}
p.b.push(q)})}
// Thêm câu tự luận vào CUỐI phần i (không làm lệch bài đã lưu)
function themTL(i,q){P[i].b.push({k:'f',t:`Câu ${P[i].b.filter(x=>x.k).length+1}. Tự luận`,q})}
const tra=(q,v)=>v==null?'':q.k==='o'?v.map(i=>q.o[i]).join(' → '):q.k==='c'?v.map(n=>'ABCDEF'[n]+'. '+q.o[n]).join(', '):q.k==='m'?q.r.map((x,a)=>x[0]+' → '+q.cols.map((c,b)=>v[a*q.cols.length+b]||'?').join(', ')).join('; '):v;
const MAU=['Em làm đúng rồi! 👏','Câu trả lời của em rất hay! 🌟','Em xem lại câu trả lời của mình nhé!','Em đọc kĩ câu hỏi rồi bổ sung nhé!'];
const chonMau=()=>`<select class="mau" title="Câu mẫu"><option value="">💬 Mẫu</option>${MAU.map(m=>`<option>${m}</option>`).join('')}</select>`;
addEventListener('change',e=>{if(e.target.className==='mau'){e.target.closest('.nx').querySelector('textarea').value=e.target.value;e.target.closest('.nx').querySelector('textarea').dispatchEvent(new Event('input',{bubbles:true}));e.target.value=''}});
// Hình SGK và khung thực hành của một mục
const CHU={"b09": "<div class=\"the5\"><div style=\"border-color:#d6336c;background:#d6336c18\"><b style=\"color:#d6336c\">🔒 Giữ an toàn</b><p>Không tiết lộ thông tin của mình và gia đình cho người lạ hay trên mạng xã hội.</p></div><div style=\"border-color:#7048e8;background:#7048e818\"><b style=\"color:#7048e8\">🚷 Không gặp gỡ</b><p>Không một mình đi gặp người chỉ quen qua mạng; muốn gặp phải có người lớn đi cùng.</p></div><div style=\"border-color:#1971c2;background:#1971c218\"><b style=\"color:#1971c2\">✋ Đừng chấp nhận</b><p>Chỉ mở thư, tin nhắn của người quen; từ chối lời mời lạ; cảnh giác virus, tin rác.</p></div><div style=\"border-color:#e8590c;background:#e8590c18\"><b style=\"color:#e8590c\">🔎 Kiểm tra độ tin cậy</b><p>Tìm ở nguồn uy tín, có kiểm duyệt; nhờ người lớn, thầy cô kiểm tra.</p></div><div style=\"border-color:#2b8a3e;background:#2b8a3e18\"><b style=\"color:#2b8a3e\">🗣️ Hãy nói ra</b><p>Bị bắt nạt, đe doạ, lừa đảo thì nói ngay với người em tin cậy.</p></div></div>", "b03-2": "<table class=\"dv\"><tr><th>Đơn vị</th><th>Đọc là</th><th>Kí hiệu</th><th>Giá trị</th></tr><tr><td>byte</td><td>bai</td><td>B</td><td>1 B</td></tr><tr><td>kilobyte</td><td>ki-lô-bai</td><td>KB</td><td>1024 B</td></tr><tr><td>megabyte</td><td>mê-ga-bai</td><td>MB</td><td>1024 KB</td></tr><tr><td>gigabyte</td><td>gi-ga-bai</td><td>GB</td><td>1024 MB</td></tr><tr><td>terabyte</td><td>tê-ra-bai</td><td>TB</td><td>1024 GB</td></tr></table>", "b13t": "<div class=\"the5\"><div style=\"border-color:#d6336c;background:#d6336c18\"><b style=\"color:#d6336c\">🥣 Nguyên liệu</b><p>Dưa hấu 250 g; sữa chua 100 g; mật ong 1 thìa cà phê.</p></div><div style=\"border-color:#1971c2;background:#1971c218\"><b style=\"color:#1971c2\">🍴 Dụng cụ</b><p>1 tô to; 4 khuôn làm kem.</p></div><div style=\"border-color:#2b8a3e;background:#2b8a3e18\"><b style=\"color:#2b8a3e\">👩‍🍳 Cách làm</b><p>Cho dưa hấu vào tô, nghiền nát dưa hấu → thêm sữa chua, mật ong → trộn đều → đổ vào khuôn → để ngăn đá ít nhất 4 tiếng → lấy kem ra thưởng thức.</p></div></div>"};
const anh=n=>CHU[n]||`<img class="sgk" src="../../assets/sgk/${n}.jpg" alt="Hình trong SGK Tin học 6" onerror="this.remove()">`;
const themSGK=(p,bai)=>(p.kt?`<details class="chot"><summary>📘 ${BAI_HOC.mon?'Kiến thức cần nhớ':'Kiến thức theo SGK'} (bấm để xem)</summary><ul>${p.kt.map(x=>`<li>${x}</li>`).join('')}</ul></details>`:'')+(p.h?p.h.map(anh).join('')+(p.h.some(n=>!CHU[n])?'<p class="nguon">Hình: SGK Tin học 6, NXB Giáo dục Việt Nam</p>':''):'')+(p.th?`<div class="th"><b>🖥️ Hướng dẫn thao tác</b><ol>${p.th.b.map(x=>`<li>${x}</li>`).join('')}</ol>${p.th.h?anh('b'+bai+'t'):''}<b>✍️ Yêu cầu thực hành</b><p>${p.th.d}</p></div>`:'');
// Thêm câu trắc nghiệm vào cuối phần i; phương án ĐẦU là đáp án đúng, được xoay vị trí khi hiển thị
function themTN(i,q,s){const o=s.split('|'),k=q.length%o.length,moi=[...o.slice(k),...o.slice(0,k)];
P[i].b.push({k:'c',t:`Câu ${P[i].b.filter(x=>x.k).length+1}. Củng cố`,q,o:moi,a:[moi.indexOf(o[0])]})}
// Tinh gọn câu hỏi: chỉ giữ câu có trong danh sách (thay bằng chuỗi rỗng để bài đã lưu không lệch), thêm gợi ý tự luận
function gonCau(giu,goiY){let n=0;P.forEach((p,i)=>{let so=0;p.b.forEach((q,j)=>{if(!q.k)return;if(giu&&!giu.includes(i+'.'+j)){p.b[j]='';return}q.t=q.t.replace(/^Câu \d+/,'Câu '+ ++so);if(q.k==='f')q.g=goiY[n++]})})}
// Máy chủ tự đẩy tin (một kết nối mỗi máy); không kết nối được thì vẫn hỏi định kỳ
function nghe(path,cb){if(typeof DB==='undefined'||!DB||!window.EventSource)return null;const es=new EventSource(`${DB.replace(/\/+$/,'')}/${pp(path)}.json`);
const f=e=>{const d=JSON.parse(e.data);cb(d.path,d.data,e.type)};es.addEventListener('put',f);es.addEventListener('patch',f);return es}
const bao=k=>put(`phong/${ROOM}/tin/${k}`,Date.now()).catch(()=>{});
