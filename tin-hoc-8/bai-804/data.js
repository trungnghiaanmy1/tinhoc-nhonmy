const BAI_HOC={"khoi": 8, "so": 4, "ten": "Đạo đức và văn hoá trong sử dụng công nghệ số", "khoa": "tin8-bai04-v5", "muctieu": ["Nhận biết biểu hiện vi phạm khi dùng công nghệ số.", "Tạo sản phẩm số đúng pháp luật, có văn hoá."]};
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
bo(`1 O Xếp cách làm đúng khi chụp ảnh bạn.|Xin phép bạn|Chụp ảnh|Cho bạn xem lại|Đăng khi bạn đồng ý
2.1 C Đọc trộm tin nhắn của bạn là|vi phạm quyền riêng tư|trò vui|việc nên làm
2.1 X Hậu quả của vi phạm (chọn nhiều)|Làm người khác tổn thương|Có thể bị xử phạt|!Được khen thưởng
2.2 M Nên làm gì?|Dùng ảnh trên mạng=Xin phép, ghi nguồn|Viết bình luận=Lời lẽ lịch sự|Trích số liệu=Kiểm tra chính xác
3 C Sao chép bài văn trên mạng nộp làm bài mình là|vi phạm bản quyền, thiếu trung thực|bình thường|sáng tạo
3 C Phát hiện video bạo lực, em|báo cáo, không chia sẻ|gửi cho nhóm|tải về
4 X Sản phẩm số tốt (chọn nhiều)|Đúng sự thật|Tôn trọng người khác|!Câu khách bằng tin giả`);
// Chốt kiến thức viết đầy đủ
P[0].chot[0]="Khi ghi hình hay đăng ảnh người khác, em phải xin phép và tôn trọng ý muốn của họ.";
P[1].chot[0]="Mỗi người cần sử dụng công nghệ số có trách nhiệm, không làm tổn hại đến người khác.";
P[2].chot[0]="Sản phẩm số em tạo ra phải lịch sự, trung thực, không vi phạm bản quyền và đúng pháp luật.";
P[3].chot[0]="Em cần nhận ra những hành vi vi phạm để tự mình tránh và nhắc nhở bạn bè.";
P[4].chot[0]="Mỗi việc làm đúng đắn trên mạng của em đều góp phần xây dựng xã hội số lành mạnh.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Giờ ra chơi, một bạn chụp lén bạn khác đang ngủ gật rồi đăng lên mạng cho vui. Người trong ảnh biết được và rất buồn.";
