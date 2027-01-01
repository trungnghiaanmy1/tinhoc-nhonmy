const BAI_HOC={"khoi": 6, "so": 4, "ten": "Mạng máy tính", "khoa": "tin6-bai04-v5", "muctieu": ["Nêu được mạng máy tính là gì và lợi ích của nó.", "Kể được tên những thành phần chính của mạng máy tính.", "Nêu được ví dụ mạng không dây tiện dụng hơn mạng có dây."]};
const c=(t,q,o,a,h,ok)=>({k:'c',t,q,o,a:[].concat(a),h,ok});
const m=(t,q,cols,r,h,ok)=>({k:'m',t,q,cols,r,h,ok});
const f=(t,q,mau,tu)=>({k:'f',t,q,mau,tu});
const L='Phân biệt: vật em cầm, ký hiệu em thấy, điều em hiểu ra.',NHIN='Nhìn kỹ đồ vật đi cùng con số rồi chọn lại.',D='Chính xác! Con số đã cho em biết thêm một điều.';
const so=(t,o)=>c(t,'<span class="big">39</span> nghĩa là gì?',o,0,NHIN,D);
const DS=['Đúng','Sai'];
const H=t=>`<h3 class="muccon">${t}</h3>`,TTDL=['Thông tin','Dữ liệu'];
const bang=[['Hà Nội','43,8 11,2 73,2 39,0 157,2 200,7 438,6 298,3 248,3 177,1 23,8 65,9'],['Huế','201,0 126,6 34,1 119,2 127,9 134,2 258,7 78,2 216,6 325,9 484,5 560,5'],['Đà Nẵng','78,9 36,1 24,5 89,5 40,9 92,2 216,3 117,1 168,8 308,5 518,6 163,5']];
const P=[
{n:'1',t:'Khởi động',b:['<p class="big">🚗🛣️🏘️</p><p>Đọc hội thoại của An và Khoa (SGK trang 16).</p>',f('Trả lời','Vì sao nơi có đường đi qua thường trù phú hơn?','Đường kết nối mọi người, giúp đi lại, trao đổi.')],chot:['Mạng lưới giúp kết nối và chia sẻ.']},
{n:'2.1',t:'Mạng máy tính là gì?',b:[H('2.1.1. Hoạt động 1: Mạng lưới'),f('Câu 1 và 2','Kể một số mạng lưới giống mạng giao thông. Cái gì được vận chuyển trên đó?','Đường sắt, đường thuỷ, ống nước, tải điện, điện thoại; vận chuyển người, hàng, nước, điện, thông tin.'),
c('Câu 3','Điểm chung của các mạng lưới là gì? (chọn nhiều)',['Nhiều thành viên','Chia sẻ tài nguyên','Kết nối các thành viên','Nhiều đường cắt nhau'],[1,2],'Đặc điểm chung: kết nối và chia sẻ.'),
H('2.1.2. Hoạt động 2: Mạng máy tính'),f('Chia sẻ','Mạng máy tính chia sẻ những gì?','Dữ liệu và thiết bị.'),f('Lợi ích','Nêu ví dụ về lợi ích của mạng máy tính.','Gửi ảnh cho bạn; nhiều máy dùng chung một máy in.')],
chot:['Hai hay nhiều máy tính và thiết bị được kết nối để truyền thông tin cho nhau tạo thành một <b>mạng máy tính</b>.','Lợi ích: liên lạc, trao đổi thông tin, chia sẻ dữ liệu và dùng chung thiết bị.']},
{n:'2.2',t:'Các thành phần của mạng máy tính',b:[H('2.2.1. Hoạt động 3: Thành phần mạng'),
m('Phân loại thiết bị','Quan sát Hình 2.1 (SGK trang 18).',[['Đầu cuối','Kết nối']],[['Máy tính xách tay','Đầu cuối'],['Máy in','Đầu cuối'],['Bộ chuyển mạch','Kết nối'],['Điện thoại','Đầu cuối'],['Bộ định tuyến','Kết nối'],['Dây mạng','Kết nối']],'Thiết bị em dùng trực tiếp là đầu cuối.'),
H('2.2.2. Kết nối không dây'),f('Cách kết nối','Kể một số cách kết nối không dây.','Wi-Fi, Bluetooth.'),f('Thuận tiện','Nêu ví dụ cho thấy kết nối không dây thuận tiện hơn có dây.','Dùng điện thoại trên xe khách; không phải đi dây, khoan tường.')],
chot:['<b>Thiết bị đầu cuối</b>: máy tính, điện thoại, máy in, máy ảnh…','<b>Thiết bị kết nối</b>: đường truyền dữ liệu, bộ chia, bộ chuyển mạch, bộ định tuyến…','<b>Phần mềm mạng</b>: ứng dụng truyền thông và phần mềm điều khiển truyền dữ liệu.','Kết nối không dây cho phép di chuyển mà vẫn giữ kết nối.']},
{n:'3',t:'Luyện tập',b:[c('Câu 1','Máy tính kết nối với nhau để: (chọn nhiều)',['Chia sẻ thiết bị','Tiết kiệm điện','Trao đổi dữ liệu','Thuận lợi sửa chữa'],[0,2],'Xem lại 2.1.'),c('Câu 2','Thiết bị nào ở Hình 2.2 có kết nối không dây? (chọn nhiều)',['Máy tính để bàn','Máy tính xách tay','Điện thoại di động','Bộ định tuyến (trong hình)'],[1,2],'Quan sát Hình 2.2.')],chot:['Máy tính kết nối để trao đổi dữ liệu và dùng chung thiết bị.']},
{n:'4',t:'Vận dụng',b:[f('1. Thư viện','Nêu hai cách khác để nối 5 máy tính thư viện thành một mạng.','Hình sao (qua bộ chuyển mạch), đường thẳng.'),f('2. Ở nhà','Điện thoại của bố, mẹ và máy tính xách tay cùng vào Internet có tạo thành mạng không? Chỉ ra thiết bị đầu cuối, thiết bị kết nối.','Có. Đầu cuối: điện thoại, máy tính; kết nối: bộ định tuyến không dây.'),f('3. AI','Trợ lí ảo có hoạt động được khi mất mạng không? Vì sao?','Nhiều trợ lí ảo cần mạng để gửi câu hỏi và nhận kết quả.')],chot:['Mạng máy tính có quanh ta và là nền tảng cho nhiều dịch vụ, kể cả AI.']}];

P[0].b[0]=canh([["🛣️", "Làm đường mới"], ["🚚", "Xe qua lại"], ["🏪", "Chợ, cửa hàng mọc lên"], ["🏘️", "Phố xá đông vui"]]);
thay(1,"Câu 1 và 2",c("Mạng lưới","Đâu là mạng lưới quanh ta? (chọn nhiều)",["Đường sắt", "Đường ống nước", "Lưới điện", "Một chiếc ghế"],[0, 1, 2],''));
truoc(1,"Chia sẻ",canh([["💻", "Máy bạn An"], ["🔗", "Kết nối"], ["🖨️", "Máy in chung"], ["💻", "Máy bạn Bình"]]));
thay(1,"Chia sẻ",c("Chia sẻ","Mạng máy tính chia sẻ được gì? (chọn nhiều)",["Dữ liệu", "Máy in", "Bánh mì", "Tệp ảnh"],[0, 1, 3],''));
thay(1,"Lợi ích",c("Lợi ích","Việc nào nhờ có mạng máy tính?",["Gửi ảnh cho bạn ở xa", "Gọt bút chì", "Quét sân trường"],[0],''));
truoc(2,'Phân loại thiết bị',canh([['💻','Máy tính xách tay'],['🖨️','Máy in'],['🔀','Bộ chuyển mạch'],['📱','Điện thoại'],['📡','Bộ định tuyến'],['🧵','Dây mạng']]));
thay(2,"Cách kết nối",c("Không dây","Cách nào là kết nối không dây? (chọn nhiều)",["Wi-Fi", "Bluetooth", "Cáp mạng", "Dây USB"],[0, 1],''));
thay(2,"Thuận tiện",c("Thuận tiện","Khi nào không dây tiện hơn có dây?",["Dùng điện thoại trên xe khách", "Sạc pin bằng dây", "Máy để bàn đặt cố định"],[0],''));
truoc(3,'Câu 2',canh([['🖥️','Máy để bàn (cắm dây)'],['💻','Laptop dùng Wi-Fi'],['📱','Điện thoại di động'],['🔌','Bộ định tuyến chỉ có cổng dây']]));
thay(4,"1. Thư viện",c("Thư viện","Nối 5 máy tính thư viện thành mạng cần thiết bị nào?",["Bộ chuyển mạch", "Máy chiếu", "Loa"],[0],''));
thay(4,"3. AI",c("Mất mạng","Trợ lí ảo trực tuyến khi mất mạng sẽ",["Không gửi được câu hỏi đi", "Trả lời nhanh hơn", "Tự nối lại bằng pin"],[0],''));
hoanThien();
bo(`1 O Xếp việc lắp mạng ở nhà theo thứ tự hợp lí.|Chuẩn bị thiết bị|Nối thiết bị với bộ định tuyến|Bật nguồn|Kiểm tra truy cập
2.2 M Thiết bị này làm gì?|Máy tính=Đầu cuối|Bộ chia=Kết nối|Phần mềm truyền thông=Phần mềm mạng`);
// Chốt kiến thức viết đầy đủ
P[0].chot[0]="Các mạng lưới quanh ta có điểm chung là nối nhiều thành viên lại với nhau để cùng chia sẻ một thứ gì đó.";
P[2].chot[0]="Thiết bị đầu cuối là những thiết bị em dùng trực tiếp để gửi và nhận thông tin, như máy tính, điện thoại, máy in.";
P[2].chot[3]="Nhờ kết nối không dây, em có thể cầm thiết bị đi lại trong vùng phủ sóng mà vẫn giữ được mạng.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Trước đây xóm Lan đi lại khó khăn, ít người buôn bán. Từ khi có con đường mới, mọi thứ thay đổi hẳn. Việc kết nối đã đem lại điều gì?";
themTL(1,"Nêu hai lợi ích của mạng máy tính đối với trường học.");
themTL(2,"Kể các thiết bị có trong mạng ở nhà em và nhiệm vụ của chúng.");
themTL(3,"Mạng có dây và không dây khác nhau thế nào?");
themTL(3,"Nhà em mất mạng, em sẽ kiểm tra những gì?");
(P[2].h=P[2].h||[]).push('b04');
