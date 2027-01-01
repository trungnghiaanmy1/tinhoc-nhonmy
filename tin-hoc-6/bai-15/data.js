const BAI_HOC={"khoi": 6, "so": 15, "ten": "Thuật toán", "khoa": "tin6-bai15-v5", "muctieu": ["Nêu được khái niệm thuật toán, đầu vào, đầu ra.", "Mô tả được thuật toán bằng liệt kê và sơ đồ khối."]};
const c=(t,q,o,a,h,ok)=>({k:'c',t,q,o,a:[].concat(a),h,ok});
const m=(t,q,cols,r,h,ok)=>({k:'m',t,q,cols,r,h,ok});
const f=(t,q,mau,tu)=>({k:'f',t,q,mau,tu});
const L='Phân biệt: vật em cầm, ký hiệu em thấy, điều em hiểu ra.',NHIN='Nhìn kỹ đồ vật đi cùng con số rồi chọn lại.',D='Chính xác! Con số đã cho em biết thêm một điều.';
const so=(t,o)=>c(t,'<span class="big">39</span> nghĩa là gì?',o,0,NHIN,D);
const DS=['Đúng','Sai'];
const H=t=>`<h3 class="muccon">${t}</h3>`,TTDL=['Thông tin','Dữ liệu'];
const bang=[['Hà Nội','43,8 11,2 73,2 39,0 157,2 200,7 438,6 298,3 248,3 177,1 23,8 65,9'],['Huế','201,0 126,6 34,1 119,2 127,9 134,2 258,7 78,2 216,6 325,9 484,5 560,5'],['Đà Nẵng','78,9 36,1 24,5 89,5 40,9 92,2 216,3 117,1 168,8 308,5 518,6 163,5']];
const C=(t,q,o,k=1)=>c(t,q,o.split('|'),k>1?[...Array(k).keys()]:0,''),M=(t,q,cols,d)=>m(t,q,[cols.split('|')],d.split(';').map(x=>x.split('=')),''),F=q=>f('Chia sẻ ý kiến',q),K=s=>canh(s.split(';').map(x=>x.split('~'))),S=(n,t,b,g)=>({n,t,b,chot:g.split('|')});
const P=[S('1','Khởi động',[K('🍋~Chanh;🍬~Đường;💧~Nước;🧊~Đá'),M('Pha nước chanh','Xếp đúng thứ tự.','Bước 1|Bước 2|Bước 3|Bước 4','Lấy 200 ml nước=Bước 1;Cho đường, khuấy tan=Bước 2;Vắt chanh, khuấy=Bước 3;Thêm đá=Bước 4'),F('Nếu cho đá trước rồi mới cho đường thì sao?')],'Làm đúng trình tự mới được kết quả mong muốn.'),
S('2.1','Thuật toán',[K('📥~Đầu vào;⚙️~Các bước;📤~Đầu ra'),C('Khái niệm','Thuật toán là','Dãy chỉ dẫn rõ ràng, có trình tự để giải quyết nhiệm vụ|Một kết quả bất kì|Dãy dữ liệu đầu vào'),M('Pha chanh','','Đầu vào|Đầu ra','Chanh=Đầu vào;Đường=Đầu vào;Ly nước chanh=Đầu ra'),C('Ước chung lớn nhất','Thuật toán tìm ƯCLN của a, b có đầu vào là','Hai số a, b|ƯCLN|Phép chia')],'Thuật toán là dãy chỉ dẫn rõ ràng, có trình tự.|Đầu vào: dữ liệu ban đầu; đầu ra: kết quả.'),
S('2.2','Mô tả thuật toán',[K('⬭~Bắt đầu, kết thúc;▱~Vào, ra;▭~Xử lí;➡️~Thứ tự'),M('Hình khối','','Bắt đầu/Kết thúc|Vào/Ra|Xử lí|Thứ tự bước','Hình elip=Bắt đầu/Kết thúc;Hình bình hành=Vào/Ra;Hình chữ nhật=Xử lí;Mũi tên=Thứ tự bước'),C('Câu sai','Câu nào SAI?','Mũi tên chỉ để trang trí|Mũi tên cho biết hướng đi|Mũi tên chỉ bước tiếp theo')],'Hai cách mô tả: liệt kê bằng ngôn ngữ tự nhiên và sơ đồ khối.'),
S('3','Luyện tập',[M('Tính trung bình cộng a, b','','Bước 1|Bước 2|Bước 3|Bước 4','Nhập a, b=Bước 1;Tổng ← a + b=Bước 2;TBC ← Tổng : 2=Bước 3;Thông báo TBC=Bước 4')],'Nhập đầu vào → xử lí → trả đầu ra.'),
S('4','Vận dụng',[C('Chạy thử','Điểm Toán 8, Văn 7, Anh 9. Điểm trung bình là','8|7|9'),f('Kiểm tra AI','Nhờ AI viết các bước giải, em kiểm tra thế nào?')],'Kiểm tra thuật toán bằng cách chạy thử với số cụ thể.')];
hoanThien();
bo(`1 X Đâu là việc có trình tự rõ ràng? (chọn nhiều)|Gấp áo|Nấu cơm|!Một đám mây trôi
2.1 C Đầu ra của việc nấu cơm là|nồi cơm chín|gạo|nước
2.2 O Xếp thuật toán rửa tay.|Làm ướt tay|Xoa xà phòng|Chà sạch|Xả nước|Lau khô
3 C Tính diện tích hình chữ nhật, đầu vào là|chiều dài, chiều rộng|diện tích|chu vi
4 M Phân biệt trong bài toán tìm số lớn hơn.|Hai số a, b=Đầu vào|So sánh a với b=Bước xử lí|Số lớn hơn=Đầu ra`);
// Chốt kiến thức viết đầy đủ
P[0].chot[0]="Muốn có kết quả như mong đợi, ta phải thực hiện các bước theo đúng trình tự của công việc.";
P[1].chot[0]="Thuật toán là một dãy các chỉ dẫn rõ ràng, làm theo đúng thứ tự thì giải quyết được nhiệm vụ.";
P[1].chot[1]="Đầu vào là những gì ta có lúc bắt đầu, còn đầu ra là kết quả nhận được sau khi làm xong.";
P[3].chot[0]="Một thuật toán thường đi theo ba chặng: nhận đầu vào, xử lí qua các bước rồi trả ra kết quả.";
P[4].chot[0]="Để biết thuật toán đúng hay chưa, em hãy chạy thử từng bước với vài con số cụ thể.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Trời nóng, em trai nhờ em pha giúp ly nước chanh nhưng em ấy chưa biết làm. Em cần hướng dẫn thế nào để em ấy làm đúng?";
themTL(1,"Thuật toán là gì? Cho ví dụ trong đời sống.");
themTL(2,"Mô tả các bước đánh răng bằng cách liệt kê.");
themTL(3,"Đầu vào, đầu ra của việc tính trung bình hai số là gì?");
themTL(3,"Vì sao thứ tự các bước trong thuật toán lại quan trọng?");
(P[2].h=P[2].h||[]).push('b15');
P[1].chot=P[1].kt=["Thuật toán là dãy chỉ dẫn rõ ràng, có trình tự; thực hiện theo thì giải quyết được nhiệm vụ.", "Đầu vào (Input) là dữ liệu ban đầu; đầu ra (Output) là kết quả.", "Bỏ bước hoặc đổi thứ tự thì kết quả có thể sai."];
P[2].chot=P[2].kt=["Hai cách mô tả: liệt kê bằng ngôn ngữ tự nhiên, hoặc sơ đồ khối.", "Hình bầu dục: bắt đầu, kết thúc; hình bình hành: đầu vào, đầu ra; hình chữ nhật: xử lí; hình thoi: kiểm tra điều kiện; mũi tên: hướng thực hiện."];
themTN(P.findIndex(p=>p.n==='3'),"Hai cách mô tả thuật toán là","Liệt kê bằng ngôn ngữ tự nhiên và sơ đồ khối|Vẽ tranh và kể chuyện|Bảng tính và biểu đồ");
gonCau(null,["Thử làm đúng như thế ngoài đời xem có gì khác.", "Nhớ ba ý: chỉ dẫn, trình tự, mục đích.", "Bắt đầu từ lúc lấy bàn chải, mỗi bước một việc.", "Em cần có gì trước khi tính, và muốn biết gì?", "Thử đảo hai bước bất kì rồi dự đoán kết quả.", "Thử với số nhỏ mà em tự tính được."]);
