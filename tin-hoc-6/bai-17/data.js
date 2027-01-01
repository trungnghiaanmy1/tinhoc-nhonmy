const BAI_HOC={"khoi": 6, "so": 17, "ten": "Chương trình máy tính", "khoa": "tin6-bai17-v5", "muctieu": ["Biết chương trình mô tả thuật toán để máy tính thực hiện.", "Chạy thử được chương trình đơn giản."]};
const c=(t,q,o,a,h,ok)=>({k:'c',t,q,o,a:[].concat(a),h,ok});
const m=(t,q,cols,r,h,ok)=>({k:'m',t,q,cols,r,h,ok});
const f=(t,q,mau,tu)=>({k:'f',t,q,mau,tu});
const L='Phân biệt: vật em cầm, ký hiệu em thấy, điều em hiểu ra.',NHIN='Nhìn kỹ đồ vật đi cùng con số rồi chọn lại.',D='Chính xác! Con số đã cho em biết thêm một điều.';
const so=(t,o)=>c(t,'<span class="big">39</span> nghĩa là gì?',o,0,NHIN,D);
const DS=['Đúng','Sai'];
const H=t=>`<h3 class="muccon">${t}</h3>`,TTDL=['Thông tin','Dữ liệu'];
const bang=[['Hà Nội','43,8 11,2 73,2 39,0 157,2 200,7 438,6 298,3 248,3 177,1 23,8 65,9'],['Huế','201,0 126,6 34,1 119,2 127,9 134,2 258,7 78,2 216,6 325,9 484,5 560,5'],['Đà Nẵng','78,9 36,1 24,5 89,5 40,9 92,2 216,3 117,1 168,8 308,5 518,6 163,5']];
const C=(t,q,o,k=1)=>c(t,q,o.split('|'),k>1?[...Array(k).keys()]:0,''),M=(t,q,cols,d)=>m(t,q,[cols.split('|')],d.split(';').map(x=>x.split('=')),''),F=q=>f('Chia sẻ ý kiến',q),K=s=>canh(s.split(';').map(x=>x.split('~'))),S=(n,t,b,g)=>({n,t,b,chot:g.split('|')});
const P=[S('1','Khởi động',[K('🗣️~Bạn tả tranh;🙈~Không được nhìn;✏️~Vẽ theo;🏠~So sánh'),F('Vì sao tranh vẽ theo lời tả có thể khác tranh gốc?')],'Cần chỉ dẫn rõ ràng.'),
S('2.1','Chương trình máy tính',[K('🧠~Thuật toán;⌨️~Lập trình;💻~Máy thực hiện'),C('Khái niệm','Chương trình là','Tập hợp lệnh viết bằng ngôn ngữ lập trình|Một bức tranh|Một thiết bị'),C('Ngôn ngữ','Đâu là ngôn ngữ lập trình? (chọn nhiều)','Scratch|Python|C|Word',3),M('Khối lệnh','Nhiệm vụ của mỗi nhóm khối.','Nhập|Xử lí|Thông báo','Hỏi và đặt a, b=Nhập;Nếu… thì… nếu không=Xử lí;Nói kết quả=Thông báo')],'Chương trình mô tả thuật toán để máy tính hiểu và thực hiện.|Chương trình nhận đầu vào, xử lí, trả đầu ra.'),
S('2.2','Thực hành tính lãi, lỗ',['<div class="kv">🚩 Khi bấm cờ xanh → hỏi, đặt <b>a</b> (tiền bán) → hỏi, đặt <b>b</b> (vật liệu) → nếu a ≥ b thì nói <b>lãi a − b</b>, nếu không nói <b>lỗ b − a</b></div>',C('Thử 1','a = 500, b = 300 (nghìn đồng). Kết quả?','Lãi 200|Lỗ 200|Lãi 0'),C('Thử 2','a = 200, b = 250. Kết quả?','Lỗ 50|Lãi 50|Lãi 0'),C('Thử 3','a = 100, b = 100. Kết quả?','Lãi 0|Lỗ 100|Lãi 100')],'Xác định đầu vào, đầu ra → mô tả thuật toán → viết chương trình → chạy thử.'),
S('3','Luyện tập – vận dụng',[C('Chạy thử','Vì sao cần chạy thử nhiều trường hợp?','Để kiểm tra chương trình đúng|Để máy chạy chậm|Để đổi màu màn hình'),f('Dự đoán','Nêu một bộ số để thử chương trình và dự đoán kết quả.')],'Thử nhiều trường hợp và dự đoán kết quả.')];
hoanThien();
bo(`1 O Xếp quá trình làm ra chương trình.|Hiểu bài toán|Nghĩ thuật toán|Viết chương trình|Chạy thử
2.1 C Máy tính thực hiện chương trình|đúng theo từng lệnh|tuỳ ý thích|theo cảm xúc
2.1 M Khối Scratch thuộc nhóm nào?|Khi bấm cờ xanh=Sự kiện|Hỏi và đợi=Cảm biến|Nói Xin chào=Hiển thị
2.2 C Khối “nếu… thì… nếu không” là cấu trúc|rẽ nhánh|lặp|tuần tự
3 C a = 900, b = 700 thì chương trình báo|Lãi 200|Lỗ 200|Lãi 1600
3 X Khi chương trình sai, em nên (chọn nhiều)|Kiểm tra từng lệnh|Thử lại với số khác|!Xoá máy tính`);
// Chốt kiến thức viết đầy đủ
P[0].chot[0]="Muốn người khác hay máy móc làm đúng ý mình, ta cần đưa ra chỉ dẫn thật rõ ràng.";
P[1].chot[0]="Chương trình là cách viết thuật toán bằng ngôn ngữ mà máy tính hiểu được và thực hiện theo.";
P[1].chot[1]="Một chương trình thường nhận dữ liệu đầu vào, xử lí theo các lệnh rồi trả ra kết quả.";
P[3].chot[0]="Em nên thử chương trình với nhiều bộ số khác nhau và so kết quả với điều mình dự đoán.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Trong trò “Bạn tả, tôi vẽ”, người vẽ không được nhìn tranh gốc, chỉ nghe tả rồi làm theo. Máy tính cũng “nghe lời” y như vậy.";
themTL(1,"Chương trình và thuật toán khác nhau thế nào?");
themTL(1,"Vì sao máy tính cần chương trình mới làm việc được?");
themTL(2,"Chương trình tính lãi, lỗ cần nhập gì và cho ra gì?");
themTL(3,"Em muốn viết chương trình làm việc gì? Mô tả ngắn.");
(P[1].h=P[1].h||[]).push('b17');
P[2].th={"b": ["Xác định đầu vào: tiền bán a, tiền vật liệu b", "Vẽ sơ đồ khối: nếu a ≥ b thì lãi a − b, ngược lại lỗ b − a", "Mở Scratch, ghép khối “hỏi … và đợi” để nhập a, b", "Dùng khối “nếu … thì … còn không thì” để thông báo", "Bấm lá cờ chạy thử, lưu chương trình"], "d": "Viết chương trình Scratch tính tiền lãi hoặc lỗ khi bán thiệp; thử với 2 bộ số.", "h": true};
themTL(2,"Đầu vào và đầu ra là gì?");
themTL(2,"Chương trình dùng cấu trúc nào?");
themTL(2,"a = 50, b = 70 thì máy báo gì?");
themTL(2,"Chương trình khác thuật toán ở điểm nào?");
P[1].chot=P[1].kt=["Máy tính không hiểu ngôn ngữ tự nhiên hay sơ đồ khối, cần ngôn ngữ lập trình (Scratch, Python, C…).", "Chương trình là mô tả thuật toán để máy tính hiểu và thực hiện.", "Chương trình nhận đầu vào, xử lí, trả kết quả đầu ra."];
P[2].chot=P[2].kt=["Đầu vào: tiền bán a, tiền vật liệu b; đầu ra: tiền lãi hoặc lỗ.", "Nếu a ≥ b thì lãi a − b, ngược lại lỗ b − a.", "Vẽ sơ đồ khối rồi viết chương trình Scratch."];
themTN(P.findIndex(p=>p.n==='3'),"Lệnh “lặp lại cho đến khi chạm cạnh: di chuyển 10 bước” dừng khi","Nhân vật chạm cạnh sân khấu|Đã đi đúng 10 bước|Không bao giờ dừng");
gonCau(["0.1", "2.6", "2.7", "2.8", "2.9", "3.4", "0.2", "1.1", "1.2", "1.3", "2.1", "2.4", "3.0", "3.2", "3.5"],["Lời tả đã đủ rõ về vị trí, kích thước chưa?", "Kể thứ ta nhập vào và thứ máy trả ra.", "Chương trình có phải chọn giữa hai trường hợp không?", "So sánh a với b trước rồi mới tính.", "Ai đọc hiểu được mỗi loại mô tả?", "Chọn việc nhỏ, nêu dữ liệu vào và kết quả ra."]);
