const nap=src=>new Promise((ok,loi)=>{if(window.docx)return ok();const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=loi;document.head.append(s)});
function ve_anh(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,w,h);g.font='22px "Times New Roman"';g.textAlign='center';fn(g);return Uint8Array.from(atob(c.toDataURL('image/png').split(',')[1]),x=>x.charCodeAt(0))}
async function taiBaoCao(){
await nap('https://cdn.jsdelivr.net/npm/docx@8.5.0/build/index.umd.js');await tai();
const D=window.docx,mm=x=>Math.round(x*56.7),pt=(a,b)=>b?Math.round(a*100/b):0,N=hs.length;
const run=(t,o={})=>new D.TextRun({text:String(t),font:'Times New Roman',size:(o.sz||14)*2,bold:o.b,italics:o.i});
const P_=(t,o={})=>new D.Paragraph({children:[run(t,o)],alignment:D.AlignmentType[o.al||'JUSTIFIED'],indent:o.thut===false||o.al?undefined:{firstLine:mm(12.7)},spacing:{before:o.tr??120,line:276},keepNext:o.kn});
const H=t=>P_(t,{b:1,kn:true});
const khong={style:D.BorderStyle.NONE,size:0,color:'FFFFFF'};
const bang=(rows,w,an)=>new D.Table({width:{size:mm(165),type:D.WidthType.DXA},columnWidths:w.map(mm),borders:an?{top:khong,bottom:khong,left:khong,right:khong,insideHorizontal:khong,insideVertical:khong}:undefined,
rows:rows.map((r,i)=>new D.TableRow({tableHeader:!an&&!i,cantSplit:true,children:r.map((v,j)=>new D.TableCell({width:{size:mm(w[j]),type:D.WidthType.DXA},margins:{left:80,right:80},children:Array.isArray(v)?v:[P_(v,{sz:12,b:!i,al:j||!i?'CENTER':'LEFT',tr:20})]}))}))});
const giua=(t,o={})=>P_(t,{al:'CENTER',tr:0,...o});
const anh=(d,w,h)=>new D.Paragraph({alignment:D.AlignmentType.CENTER,children:[new D.ImageRun({data:d,transformation:{width:w,height:h}})]});
const tk=Q.map(x=>{const l=hs.map(h=>st(h,x)[0]);return{x,d:l.filter(v=>v==='v').length,s:l.filter(v=>v==='x').length,l:l.filter(v=>v==='s').length,c:l.filter(v=>!v).length}});
const tong=k=>tk.reduce((a,q)=>a+q[k],0),d=tong('d'),s=tong('s'),c=tong('c'),all=N*Q.length;
const ten=x=>`${x.k.split('.')[0]==='0'?'KĐ':P[x.k.split('.')[0]].n} - ${x.q.t}`;
const auto=tk.filter(q=>q.x.q.k!=='f');
const tron=ve_anh(500,320,g=>{let a=-Math.PI/2;[[d,'#2e8b57'],[s,'#d9534f']].forEach(([v,m])=>{const b=a+2*Math.PI*v/((d+s)||1);g.beginPath();g.arc(160,160,130,a,b);g.arc(160,160,70,b,a,true);g.fillStyle=m;g.fill();a=b});g.textAlign='left';[[`Đúng ${pt(d,d+s)}%`,'#2e8b57'],[`Sai ${pt(s,d+s)}%`,'#d9534f']].forEach(([t,m],i)=>{g.fillStyle=m;g.fillRect(330,120+i*50,24,24);g.fillStyle='#000';g.fillText(t,364,140+i*50)})});
const cot=ve_anh(1200,460,g=>{const w=1100/(auto.length||1);[0,50,100].forEach(v=>{g.fillStyle='#000';g.fillText(v+'%',35,388-v*3.4)});auto.forEach((q,i)=>{const n=q.d+q.s,p=n?q.d/n:0,x=80+i*w;if(n){g.fillStyle='#2e8b57';g.fillRect(x,380-p*340,w*.7,p*340);g.fillStyle='#d9534f';g.fillRect(x,40,w*.7,340-p*340)}g.fillStyle='#000';g.fillText(Q.indexOf(q.x)+1,x+w*.35,415)});g.fillText('Số thứ tự câu trong mục 2 (xanh: đúng, đỏ: sai)',600,450)});
const em=hs.map(h=>{const l=Q.map(x=>st(h,x)[0]),n=v=>l.filter(y=>y===v).length;return{h,d:n('v'),s:n('x'),l:n('s'),c:n(''),p:pt(n('v'),n('v')+n('x')),cham:n('v')+n('x')}}).sort((a,b)=>a.h.ten.localeCompare(b.h.ten,'vi'));
const sai=auto.filter(q=>q.s).sort((a,b)=>pt(b.s,b.d+b.s)-pt(a.s,a.d+a.s)).slice(0,3);
const loi=({x})=>{const ds=hs.filter(h=>st(h,x)[0]==='x').map(h=>tra(x.q,h.s[x.k])),m={};ds.forEach(t=>m[t]=(m[t]||0)+1);const top=Object.entries(m).sort((a,b)=>b[1]-a[1])[0];return top?`${top[0]} (${top[1]} em)`:'–'};
const nay=new Date(),khoi=location.pathname.match(/(?:tin-hoc|gd-ai)-(\d)/)?.[1]||'6',bai=document.querySelector('main h1').textContent.replace(/^[^B]*/,'');
const gv=r.info?.gv||document.getElementById('tgv')?.value||'';
const body=[
bang([[[giua('UBND XÃ NHƠN MỸ',{sz:12}),giua('TRƯỜNG THCS NHƠN MỸ',{sz:12,b:1}),giua('───────',{sz:10}),giua('Số:       /BC-THCSNM',{sz:13})],[giua('CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM',{sz:12,b:1}),giua('Độc lập - Tự do - Hạnh phúc',{sz:13,b:1}),giua('───────────────',{sz:10}),giua(`Nhơn Mỹ, ngày ${nay.getDate()} tháng ${nay.getMonth()+1} năm ${nay.getFullYear()}`,{sz:13,i:1})]]],[68,97],true),
giua('BÁO CÁO',{b:1,tr:360}),giua(`Kết quả buổi học ${location.pathname.includes('gd-ai')?'Giáo dục AI':'Tin học'} ${khoi}, ${bai}`,{b:1}),giua('──────────',{sz:10}),
P_(`Lớp (mã phòng): ${ROOM}. Giáo viên dạy: ${gv||'........................'}. Số liệu tính đến ${nay.toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})} ngày ${nay.toLocaleDateString('vi-VN')}.`),
H('1. Tổng quan'),P_(`Có ${N} học sinh vào lớp, hoàn thành ${pt(all-c,all)}% lượt câu hỏi. Ở các câu chấm tự động, tỷ lệ trả lời đúng là ${pt(d,d+s)}% (${d} lượt), tỷ lệ sai là ${pt(s,d+s)}% (${s} lượt). Câu tự luận được thống kê riêng.`),anh(tron,300,192),
H('2. Thống kê từng câu'),bang([['Câu','Đúng','Sai','Chưa làm','Tỷ lệ đúng'],...tk.map((q,i)=>[`${i+1}. ${ten(q.x)}`,q.x.q.k==='f'?'–':q.d,q.x.q.k==='f'?'–':q.s,q.c,q.x.q.k==='f'?`Tự luận: ${q.l} bài`:q.d+q.s?pt(q.d,q.d+q.s)+'%':'–'])],[68,18,18,23,38]),anh(cot,600,230),
H('3. Kết quả theo phần bài'),bang([['Phần','Tỷ lệ đúng'],...P.map((p,i)=>{const l=tk.filter(q=>q.x.k.startsWith(i+'.')),a=l.reduce((n,q)=>n+q.d,0),b=l.reduce((n,q)=>n+q.s,0);return[`${p.n}. ${p.t}`,a+b?pt(a,a+b)+'%':'–']})],[115,50]),
H('4. Câu cần dạy lại'),sai.length?bang([['Câu','Tỷ lệ sai','Câu trả lời sai phổ biến nhất'],...sai.map(q=>[ten(q.x),pt(q.s,q.d+q.s)+'%',loi(q)])],[50,22,93]):P_('Chưa có câu trả lời sai.'),
H('5. Phân nhóm mức độ'),bang([['Mức','Số em','Danh sách'],...[['Từ 80%',p=>p>=80],['65% - 79%',p=>p>=65&&p<80],['50% - 64%',p=>p>=50&&p<65],['Dưới 50%',p=>p<50],['Chưa có câu chấm',null]].map(([m,f])=>{const l=em.filter(e=>f?e.cham&&f(e.p):!e.cham);return[m,l.length,l.map(e=>e.h.ten).join(', ')||'–']})],[35,18,112]),
H('6. Kết quả từng học sinh'),bang([['Họ tên','Đúng','Sai','Tự luận','Chưa làm','Tỷ lệ đúng'],...em.map(e=>[e.h.ten,e.d,e.s,e.l,e.c,e.cham?e.p+'%':'–'])],[55,18,18,22,23,29]),
H('7. Học sinh cần quan tâm'),bang([['Họ tên','Lý do'],...em.filter(e=>(e.cham&&e.p<50)||pt(Q.length-e.c,Q.length)<85).map(e=>[e.h.ten,[e.cham&&e.p<50?'Đúng dưới 50%':'',e.c?`Còn ${e.c} câu chưa làm`:''].filter(Boolean).join('; ')])],[55,110]),
H('8. Câu trả lời tự luận'),bang([['Câu','Học sinh','Câu trả lời'],...Q.filter(x=>x.q.k==='f').flatMap(x=>hs.filter(h=>st(h,x)[0]).map(h=>[ten(x),h.ten,h.s[x.k]||'']))],[40,35,90]),
H('9. Nhận xét, rút kinh nghiệm'),...['Ưu điểm','Hạn chế','Điều chỉnh cho tiết sau'].map(t=>P_(`${t}: ${'.'.repeat(70)}`,{al:'LEFT',kn:true})),
bang([[[P_('Nơi nhận:',{sz:12,b:1,i:1,al:'LEFT',tr:0}),P_('- Tổ Ngoại ngữ và Tin học;',{sz:11,al:'LEFT',tr:0}),P_('- Lưu: GV.',{sz:11,al:'LEFT',tr:0})],[giua('NGƯỜI BÁO CÁO',{b:1}),giua(' '),giua(' '),giua(' '),giua(gv,{b:1})]]],[80,85],true)];
const doc=new D.Document({sections:[{properties:{titlePage:true,page:{size:{width:mm(210),height:mm(297)},margin:{top:mm(20),bottom:mm(20),left:mm(30),right:mm(15)}}},headers:{default:new D.Header({children:[new D.Paragraph({alignment:D.AlignmentType.CENTER,children:[new D.TextRun({children:[D.PageNumber.CURRENT],font:'Times New Roman',size:26})]})]}),first:new D.Header({children:[new D.Paragraph('')]})},children:body}]});
const a=document.createElement('a');a.href=URL.createObjectURL(await D.Packer.toBlob(doc));a.download=`Bao-cao_${ROOM}_${nay.toISOString().slice(0,10)}.docx`;a.click()}
