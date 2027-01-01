const BAI_HOC={"khoi": 6, "so": 2, "ten": "Xử lí thông tin", "khoa": "tin6-bai02-v5", "muctieu": ["Nêu được các hoạt động cơ bản trong xử lí thông tin.", "Giải thích được máy tính là công cụ hiệu quả để xử lí thông tin, nêu được ví dụ."]};
const c=(t,q,o,a,h,ok)=>({k:'c',t,q,o,a:[].concat(a),h,ok});
const m=(t,q,cols,r,h,ok)=>({k:'m',t,q,cols,r,h,ok});
const f=(t,q,mau,tu)=>({k:'f',t,q,mau,tu});
const L='Phân biệt: vật em cầm, ký hiệu em thấy, điều em hiểu ra.',NHIN='Nhìn kỹ đồ vật đi cùng con số rồi chọn lại.',D='Chính xác! Con số đã cho em biết thêm một điều.';
const so=(t,o)=>c(t,'<span class="big">39</span> nghĩa là gì?',o,0,NHIN,D);
const DS=['Đúng','Sai'];
const H=t=>`<h3 class="muccon">${t}</h3>`,TTDL=['Thông tin','Dữ liệu'];
const bang=[['Hà Nội','43,8 11,2 73,2 39,0 157,2 200,7 438,6 298,3 248,3 177,1 23,8 65,9'],['Huế','201,0 126,6 34,1 119,2 127,9 134,2 258,7 78,2 216,6 325,9 484,5 560,5'],['Đà Nẵng','78,9 36,1 24,5 89,5 40,9 92,2 216,3 117,1 168,8 308,5 518,6 163,5']];
const HD=['Thu nhận','Lưu trữ','Xử lí','Truyền'];
const P=[
{n:'1',t:'Khởi động',b:['<p class="big">⚽🥅</p><p>Cầu thủ chuẩn bị đá quả phạt đền (SGK trang 8).</p>',f('Dự đoán','Cầu thủ đã làm những gì trong chớp mắt để ghi bàn?','Quan sát thủ môn, đoán góc sơ hở, chạy đà, sút bóng.')],chot:['Muốn hành động đúng, con người phải tiếp nhận và xử lí thông tin.','Bộ não làm việc đó rất nhanh: quan sát, ghi nhớ, quyết định rồi điều khiển cơ thể.']},
{n:'2.1',t:'Xử lí thông tin',b:[H('2.1.1. Hoạt động 1: Xử lí thông tin'),
c('Câu 1','Bộ não cầu thủ nhận thông tin từ giác quan nào?',['Thính giác','Thị giác','Khứu giác','Vị giác'],1,'Cầu thủ nhìn thủ môn bằng gì?'),
f('Câu 2','Thông tin nào được ghi nhớ và sử dụng khi đá phạt?','Vị trí, động tác của thủ môn.'),f('Câu 3','Não xử lí thành thông tin gì?','Quyết định sút vào góc cao khung thành.'),f('Câu 4','Thông tin đó chuyển thành thao tác nào?','Điều khiển chân sút bóng.'),
'§Trong hoạt động có ý thức, bộ não luôn xử lí thông tin.',H('2.1.2. Bốn hoạt động'),
m('Ghép việc làm','Đọc mục 1, Hình 1.1.',[HD],[['Nhận thông tin nhờ giác quan','Thu nhận'],['Ghi nhớ, ghi chép','Lưu trữ'],['Phân tích, so sánh, quyết định','Xử lí'],['Chuyển thành hành vi hoặc chia sẻ','Truyền']],'Đọc lại mục 1.'),
H('2.1.3. Câu hỏi SGK trang 9'),m('Thuộc hoạt động nào?','',[HD],[['Nghe ca nhạc trên đài','Thu nhận'],['Bố xem thời sự trên ti vi','Thu nhận'],['Chép bài trên bảng vào vở','Lưu trữ'],['Tính nhẩm','Xử lí']],'Em đang nhận, giữ lại hay biến đổi thông tin?'),
H('Ôn nhanh'),f('Qua đường','Kể bốn hoạt động xử lí thông tin khi em qua đường.','Nhìn đèn → nhớ luật → quyết định đi hay dừng → điều khiển chân.')],
chot:['Xử lí thông tin là biến đổi thông tin ban đầu thành thông tin mới.','Các hoạt động xử lí thông tin gồm: <b>thu nhận, lưu trữ, xử lí và truyền</b> thông tin.','Bốn hoạt động diễn ra liên tiếp và liên quan đến nhau.']},
{n:'2.2',t:'Xử lí thông tin trong máy tính',b:[H('2.2.1. Thành phần của máy tính'),
m('Ghép thành phần','Quan sát Hình 1.2.',[HD],[['Thiết bị vào','Thu nhận'],['Bộ nhớ','Lưu trữ'],['Bộ xử lí','Xử lí'],['Thiết bị ra','Truyền']],'Quan sát lại Hình 1.2.'),
c('Câu 1','Máy tính gồm mấy thành phần để xử lí thông tin?',['3','4','5','6'],1,'Đếm lại trên Hình 1.2.'),c('Câu 2','Chức năng của bộ nhớ là gì?',['Thu nhận','Hiển thị','Lưu trữ','Xử lí'],2,'Nhớ là giữ lại.'),
H('2.2.2. Hoạt động 2: Hiệu quả của máy tính'),f('Ví dụ','Máy tính giúp thu nhận, lưu trữ, xử lí, truyền thông tin thế nào? So với khi không dùng máy tính.','Máy ảnh, máy quét thu nhận nhanh; thẻ nhớ chứa hàng nghìn cuốn sách; tính toán chính xác; gửi thư điện tử đi mọi nơi.'),
c('Câu hỏi','Máy tính nâng cao hiệu quả trong hoạt động nào?',['Chỉ thu nhận','Chỉ lưu trữ','Chỉ xử lí và truyền','Cả bốn hoạt động'],3,'Xem lại các ví dụ.')],
chot:['Máy tính có đủ bốn thành phần: thiết bị vào (thu nhận), bộ nhớ (lưu trữ), bộ xử lí (xử lí), thiết bị ra (truyền, chia sẻ).','Máy tính hỗ trợ con người hiệu quả: nhanh, chính xác, xử lí nhiều dạng thông tin, lưu trữ lớn, hoạt động bền bỉ.']},
{n:'3',t:'Luyện tập',b:[f('Câu 1','Vật mang tin xuất hiện trong hoạt động nào? Bộ nhớ có là vật mang tin không?','Lưu trữ thông tin; bộ nhớ là vật mang tin.'),
m('Câu 2: Phân loại','',[HD],[['Quan sát đường đi của tàu biển','Thu nhận'],['Ghi chép sự kiện chuyến tham quan','Lưu trữ'],['Chuyển bài văn xuôi thành văn vần','Xử lí'],['Thuyết trình trước lớp','Truyền']],'Em đang làm gì với thông tin?')],chot:['Xác định hoạt động dựa vào việc đang làm với thông tin.']},
{n:'4',t:'Vận dụng',b:[f('1. Chuyến đi xa','Phân tích các hoạt động xử lí thông tin khi lên kế hoạch cho một chuyến đi xa.','Tìm thời tiết → ghi lại → chọn ngày → báo gia đình.'),f('2. Lợi ích','Liệt kê lợi ích của máy tính trong một lĩnh vực (y tế, giáo dục, âm nhạc…).'),f('3. Trợ lí ảo (AI)','Khi trả lời bằng giọng nói, trợ lí ảo đã thực hiện những hoạt động nào?','Thu nhận, lưu trữ, xử lí, truyền; kết quả cần kiểm tra.')],chot:['Máy tính và AI hỗ trợ xử lí thông tin; con người cần kiểm tra kết quả.']}];

P[0].b[0]=canh([["⚽", "Đặt bóng chấm phạt đền"], ["👀🧤", "Quan sát thủ môn"], ["🧠", "Chọn góc sút"], ["🦵⚽", "Chạy đà, sút"], ["🥅🎉", "Vào!"]]);
thay(1,"Câu 2",c("Ghi nhớ","Thông tin nào được cầu thủ sử dụng khi đá phạt?",["Vị trí, động tác của thủ môn", "Màu ghế khán đài", "Giá vé xem"],[0],''));
thay(1,"Câu 3",c("Xử lí","Bộ não tạo ra thông tin mới nào?",["Quyết định góc sút", "Tiếng reo cổ vũ", "Kích thước quả bóng"],[0],''));
thay(1,"Câu 4",c("Hành động","Thông tin mới chuyển thành thao tác nào?",["Chân sút bóng", "Tai nghe còi", "Mắt nhắm lại"],[0],''));
thay(1,"Qua đường",c("Qua đường","Khi qua đường, việc nào là XỬ LÍ thông tin?",["Nhìn thấy đèn", "Quyết định đi hay dừng", "Bước chân sang đường", "Nhớ luật giao thông"],[1],''));
thay(2,"Ví dụ",c("Máy tính giúp ích","Máy tính hơn con người khi xử lí thông tin ở đâu? (chọn nhiều)",["Tính nhanh, chính xác", "Lưu trữ rất nhiều", "Tự biết buồn vui", "Làm việc bền bỉ"],[0, 1, 3],''));
thay(3,"Câu 1",c("Vật mang tin","Bộ nhớ máy tính là vật mang tin dùng trong hoạt động nào?",["Lưu trữ", "Thu nhận", "Truyền", "Không hoạt động nào"],[0],''));
thay(4,"2. Lợi ích",c("Trong y tế","Máy tính giúp bác sĩ việc gì? (chọn nhiều)",["Lưu hồ sơ bệnh án", "Phân tích ảnh chụp", "Ăn thay bệnh nhân", "Đặt lịch khám"],[0, 1, 3],''));
thay(4,"3. Trợ lí ảo (AI)",c("Trợ lí ảo","Trợ lí ảo nghe em hỏi là hoạt động nào?",["Thu nhận", "Lưu trữ", "Xử lí", "Truyền"],[0],''));
truoc(2,'Ghép thành phần',canh([['⌨️','Bàn phím'],['💾','Ổ nhớ'],['🧠','Chip'],['🖥️','Màn hình']]));
hoanThien();
// Chốt kiến thức viết đầy đủ
P[1].chot[2]="Thu nhận, lưu trữ, xử lí và truyền thông tin diễn ra nối tiếp nhau và hỗ trợ lẫn nhau trong mọi việc em làm.";
P[3].chot[0]="Muốn biết đó là hoạt động nào, em hãy xem mình đang làm gì với thông tin: nhận vào, giữ lại, biến đổi hay chia sẻ.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Trận đấu còn đúng một quả phạt đền quyết định thắng thua. Cầu thủ chỉ có vài giây trước khi sút. Trong đầu bạn ấy đang diễn ra điều gì?";
themTL(1,"Khi qua đường, em thu nhận, xử lí thông tin và hành động thế nào?");
themTL(2,"Máy tính làm việc nào tốt hơn con người? Vì sao?");
themTL(3,"Cho ví dụ có đủ bốn bước: thu nhận, lưu trữ, xử lí, truyền thông tin.");
themTL(3,"Máy tính giúp việc học của em như thế nào?");
(P[1].h=P[1].h||[]).push('b02-1');
(P[2].h=P[2].h||[]).push('b02-2');
