const BAI_HOC={"khoi": 7, "so": 4, "ten": "Mạng xã hội và kênh trao đổi thông tin", "khoa": "tin7-bai04-v5", "muctieu": ["Nêu được một số kênh trao đổi thông tin.", "Dùng mạng xã hội đúng độ tuổi, an toàn."]};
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
const P=[S('1','Khởi động',[K('📸~Ảnh sinh hoạt lớp;👧~Lan muốn gửi;👥~Cả lớp, ngay hôm nay'),F('Em đoán Lan nên dùng cách nào? Vì sao?')],'Internet có nhiều kênh trao đổi nhanh.'),
S('2.1','Mạng xã hội và các kênh',[K('🕊️~Bồ câu;☎️~Điện thoại;📧~Thư điện tử;🌐~Mạng xã hội'),M('Xếp theo thời gian','','Thứ 1|Thứ 2|Thứ 3|Thứ 4','Bồ câu đưa thư=Thứ 1;Điện thoại=Thứ 2;Thư điện tử=Thứ 3;Mạng xã hội=Thứ 4'),C('Kênh trên Internet','Đâu là kênh trao đổi trên Internet? (chọn nhiều)','Thư điện tử|Diễn đàn|Mạng xã hội|Bảng phấn',3),C('Khái niệm','Mạng xã hội là','Cộng đồng trực tuyến để kết nối, chia sẻ|Một loại máy in|Phần mềm diệt virus')],'Thư điện tử, diễn đàn, mạng xã hội là các kênh thông dụng.|Mạng xã hội thường tổ chức dưới dạng website.'),
S('2.2','Sử dụng mạng xã hội',[K('👤~Tạo hồ sơ;👀~Xem;📤~Đăng;🤝~Kết bạn'),C('Riêng tư','Thông tin nào nên giữ kín? (chọn nhiều)','Địa chỉ nhà|Số điện thoại|Mật khẩu|Tên môn học em thích',3),C('Độ tuổi','Khi muốn tham gia một mạng xã hội, em cần','Đúng độ tuổi quy định và có người lớn đồng ý|Khai tăng tuổi|Dùng tài khoản người khác')],'Giữ kín thông tin riêng tư, tham gia đúng độ tuổi.'),
S('3','Luyện tập',[C('Sai mục đích','Đăng ảnh bạn để chế giễu có thể','Gây hậu quả cho bạn và cho chính mình|Không ảnh hưởng gì|Được khen')],'Dùng sai mục đích gây hậu quả.'),
S('4','Vận dụng',[C('Website','Website nào cũng là mạng xã hội?','Không|Đúng vậy'),f('Hai mặt','Nêu một lợi ích và một nguy cơ của mạng xã hội.')],'Mạng xã hội có hai mặt.')];
hoanThien();
bo(`1 O Xếp cách báo tin họp lớp.|Soạn nội dung|Chọn nhóm lớp|Gửi|Kiểm tra phản hồi
2.1 M Chọn kênh phù hợp.|Gửi bài kèm tệp cho thầy=Thư điện tử|Hỏi đáp theo chủ đề=Diễn đàn|Nói chuyện khẩn cấp=Điện thoại
2.2 C Người lạ xin kết bạn, em nên|không chấp nhận|đồng ý ngay|gửi số điện thoại
2.2 X Trước khi đăng ảnh, nên tự hỏi (chọn nhiều)|Bạn trong ảnh đồng ý chưa?|Ảnh có lộ địa chỉ không?|!Ảnh được mấy tim?
3 C Tin chưa rõ nguồn trên mạng, em|kiểm tra trước khi chia sẻ|chia sẻ ngay|thêm thắt cho hấp dẫn
4 C Mật khẩu mạng xã hội nên|giữ kín, không dùng chung|cho bạn thân|đăng lên trang`);
// Chốt kiến thức viết đầy đủ
P[0].chot[0]="Internet mang đến nhiều kênh giúp chúng ta trao đổi thông tin với nhau rất nhanh.";
P[1].chot[0]="Thư điện tử, diễn đàn và mạng xã hội là những kênh trao đổi thông tin phổ biến trên Internet.";
P[1].chot[1]="Mạng xã hội thường là một website nơi mỗi người lập hồ sơ riêng để kết nối và chia sẻ.";
P[2].chot[0]="Khi dùng mạng xã hội, em giữ kín thông tin riêng và chỉ tham gia khi đã đủ tuổi quy định.";
P[3].chot[0]="Dùng mạng xã hội vào việc xấu có thể làm hại người khác và chính mình phải chịu hậu quả.";
P[4].chot[0]="Mạng xã hội vừa mang lại nhiều lợi ích vừa có nguy cơ, tuỳ vào cách mỗi người sử dụng.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Lớp vừa có ảnh sinh hoạt rất đẹp. Lan muốn cả lớp nhận được ngay trong hôm nay. Bạn ấy nên gửi bằng cách nào?";
