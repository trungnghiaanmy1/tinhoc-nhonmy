const c=(t,q,o,a,h,ok)=>({k:'c',t,q,o,a:[].concat(a),h,ok});
const m=(t,q,cols,r,h,ok)=>({k:'m',t,q,cols,r,h,ok});
const f=(t,q,mau,tu)=>({k:'f',t,q,mau,tu});
const L='Phân biệt: vật em cầm, ký hiệu em thấy, điều em hiểu ra.',NHIN='Nhìn kỹ đồ vật đi cùng con số rồi chọn lại.',D='Chính xác! Con số đã cho em biết thêm một điều.';
const so=(t,o)=>c(t,'<span class="big">39</span> nghĩa là gì?',o,0,NHIN,D);
const DS=['Đúng','Sai'];
const H=t=>`<h3 class="muccon">${t}</h3>`,TTDL=['Thông tin','Dữ liệu'];
const bang=[['Hà Nội','43,8 11,2 73,2 39,0 157,2 200,7 438,6 298,3 248,3 177,1 23,8 65,9'],['Huế','201,0 126,6 34,1 119,2 127,9 134,2 258,7 78,2 216,6 325,9 484,5 560,5'],['Đà Nẵng','78,9 36,1 24,5 89,5 40,9 92,2 216,3 117,1 168,8 308,5 518,6 163,5']];
const C=(t,q,o,k=1)=>c(t,q,o.split('|'),k>1?[...Array(k).keys()]:0,''),M=(t,q,cols,d)=>m(t,q,[cols.split('|')],d.split(';').map(x=>x.split('=')),''),F=q=>f('Chia sẻ ý kiến',q),K=s=>canh(s.split(';').map(x=>x.split('~'))),S=(n,t,b,g)=>({n,t,b,chot:g.split('|')});
const B=s=>'<div class="kv cuon"><table>'+s.split(';').map((r,i)=>'<tr>'+r.split('|').map(x=>i?`<td>${x}</td>`:`<th>${x}</th>`).join('')+'</tr>').join('')+'</table></div>';
const P=[S('1','Khởi động',[K('👦~Minh tìm ảnh bình minh;🖼️~IMG001, IMG002…;😫~Tìm mãi không ra'),F('Em sẽ giúp Minh sắp xếp ảnh thế nào?')],'Đặt tên và phân loại rõ ràng thì tìm nhanh.'),
S('2.1','Tên tệp và thư mục',['<div class="kv">📁 DuLich<br>　├ 📁 DiemDen<br>　└ 📁 GiaDinh</div>',M('Cất đúng chỗ','','DiemDen|GiaDinh','Ảnh Vịnh Hạ Long=DiemDen;Ảnh cả nhà ăn tối=GiaDinh;Ghi chép về Đà Lạt=DiemDen'),C('Tên tốt','Tên tệp nào dễ nhớ nhất?','BinhMinh_DaLat_2026.jpg|IMG001.jpg|aaa.jpg'),C('Chương trình','Đuôi nào thường là tệp chương trình trên Windows? (chọn nhiều)','.exe|.msi|.bat|.jpg',3)],'Tên tệp, thư mục cần dễ nhớ, cho biết nội dung bên trong.|Chương trình cũng được lưu thành tệp (.exe, .com, .bat, .msi).'),
S('2.2','Bảo vệ dữ liệu',[K('💾~Sao lưu;🔑~Mật khẩu;🛡️~Chống virus'),C('Sao lưu','Nên để bản sao lưu ở đâu?','Thiết bị ngoài hoặc đám mây|Cùng thư mục với bản gốc|Thùng rác'),C('Bảo vệ','Việc nào giúp bảo vệ dữ liệu? (chọn nhiều)','Đặt mật khẩu mạnh|Bật phần mềm chống virus|Sao lưu thường xuyên|Cài phần mềm lạ',3)],'Sao lưu thường xuyên; đặt mật khẩu mạnh; không dùng phần mềm không rõ nguồn gốc; bật bảo vệ chống virus.'),
S('3','Thực hành – luyện tập',[M('Lệnh','','Copy → Paste|Cut → Paste|Delete','Sao chép tệp=Copy → Paste;Di chuyển tệp=Cut → Paste;Xoá tệp=Delete')],'Kiểm tra kĩ trước khi xoá.'),
S('4','Vận dụng',[C('Virus','Công cụ có sẵn trên Windows giúp chống virus là','Windows Defender|Paint|Calculator'),f('Sao lưu','Em chọn cách nào để sao lưu thư mục DuLich? Vì sao?')],'Kết hợp nhiều biện pháp bảo vệ.')];
hoanThien();
