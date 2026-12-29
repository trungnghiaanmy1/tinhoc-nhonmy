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
const P=[S('1','Khởi động',[K('📸~Chụp lén bạn ngủ gật;📤~Đăng lên mạng;😢~Bạn buồn'),F('Làm thế nào để có ảnh kỉ niệm mà không ai bị tổn thương?')],'Xin phép và tôn trọng người khác.'),
S('2.1','Biểu hiện vi phạm',[K('🎥~Quay lén;©️~Chép bài người khác;🔓~Lộ thông tin'),C('Vi phạm','Việc nào là vi phạm? (chọn nhiều)','Ghi âm lén người khác|Nhận tranh người khác là của mình|Công khai thông tin cá nhân của bạn|Ghi nguồn đầy đủ',3),M('Loại vi phạm','','Quyền riêng tư|Bản quyền|Nội dung xấu','Quay lén bạn=Quyền riêng tư;Tải lậu phim=Bản quyền;Lan truyền video bạo lực=Nội dung xấu')],'Cần sử dụng công nghệ số có trách nhiệm.'),
S('2.2','Tạo sản phẩm số có đạo đức',[K('✅~Xin phép;✍️~Ghi nguồn;🙂~Lời lẽ lịch sự'),C('Áp phích','Áp phích đúng mực cần (chọn nhiều)','Ghi nguồn ảnh|Ngôn ngữ lịch sự|Thông tin chính xác|Ảnh bạn chưa đồng ý',3),C('Nhạc nền','Muốn dùng nhạc cho video, em nên','Dùng nhạc được phép sử dụng và ghi nguồn|Lấy bất kì bài nào|Xoá tên tác giả')],'Sản phẩm số phải có văn hoá, đạo đức, đúng pháp luật.'),
S('3','Luyện tập',[M('Vi phạm không?','','Vi phạm|Không vi phạm','Đăng tin chưa kiểm chứng gây hoang mang=Vi phạm;Tự chụp cảnh sân trường để làm báo tường=Không vi phạm;Mạo danh bạn để nhắn tin=Vi phạm')],'Nhận ra hành vi vi phạm.'),
S('4','Vận dụng',[C('Đùa vui','Bạn rủ ghép ảnh chế giễu người khác, em','Từ chối và khuyên bạn|Làm cùng|Đăng giúp'),f('Cam kết','Viết một điều em cam kết khi dùng công nghệ số.')],'Góp phần tạo xã hội số lành mạnh.')];
hoanThien();
