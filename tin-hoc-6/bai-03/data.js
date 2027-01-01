const BAI_HOC={"khoi": 6, "so": 3, "ten": "Thông tin trong máy tính", "khoa": "tin6-bai03-v5", "muctieu": ["Giải thích được việc biểu diễn thông tin chỉ với hai kí hiệu 0 và 1.", "Biết bit là đơn vị nhỏ nhất trong lưu trữ thông tin.", "Nêu được tên và độ lớn các đơn vị đo dung lượng.", "Ước lượng được khả năng lưu trữ của các thiết bị nhớ."]};
const c=(t,q,o,a,h,ok)=>({k:'c',t,q,o,a:[].concat(a),h,ok});
const m=(t,q,cols,r,h,ok)=>({k:'m',t,q,cols,r,h,ok});
const f=(t,q,mau,tu)=>({k:'f',t,q,mau,tu});
const L='Phân biệt: vật em cầm, ký hiệu em thấy, điều em hiểu ra.',NHIN='Nhìn kỹ đồ vật đi cùng con số rồi chọn lại.',D='Chính xác! Con số đã cho em biết thêm một điều.';
const so=(t,o)=>c(t,'<span class="big">39</span> nghĩa là gì?',o,0,NHIN,D);
const DS=['Đúng','Sai'];
const H=t=>`<h3 class="muccon">${t}</h3>`,TTDL=['Thông tin','Dữ liệu'];
const bang=[['Hà Nội','43,8 11,2 73,2 39,0 157,2 200,7 438,6 298,3 248,3 177,1 23,8 65,9'],['Huế','201,0 126,6 34,1 119,2 127,9 134,2 258,7 78,2 216,6 325,9 484,5 560,5'],['Đà Nẵng','78,9 36,1 24,5 89,5 40,9 92,2 216,3 117,1 168,8 308,5 518,6 163,5']];
const DV=['B','KB','MB','GB','TB'];
const P=[
{n:'1',t:'Khởi động',b:['<p class="big">💡 ⚫⚪</p><p>Quan sát công tắc đèn.</p>',c('Công tắc','Công tắc đèn có mấy trạng thái?',['1','2','3','10'],1,'Bật và…'),f('Dự đoán','Máy tính làm sao hiểu chữ, hình, âm thanh ta đưa vào?','Máy tính dùng hai kí hiệu 0 và 1.')],chot:['Máy tính thông dụng chỉ làm việc với hai kí hiệu 0 và 1, giống công tắc có hai trạng thái tắt và bật.']},
{n:'2.1',t:'Biểu diễn thông tin trong máy tính',b:[H('2.1.1. Hoạt động 1: Mã hoá'),'<p>Chia đôi dãy số 0–7: nửa trái ghi 0, nửa phải ghi 1. Số 4 → <b>100</b>.</p>',
c('Số 3','Số 3 được mã hoá thành',['011','110','101','010'],0,'Chia đôi ba lần.'),c('Số 6','Số 6 được mã hoá thành',['011','110','101','001'],1,'Chia đôi ba lần.'),
'§Mỗi số được chuyển thành một dãy bit; mỗi kí hiệu 0 hoặc 1 là một bit.',H('2.1.2. Văn bản, hình ảnh, âm thanh'),
m('Cách số hoá','Đọc mục 1.',[['Chuyển từng kí tự','Chia thành điểm ảnh','Ghi tốc độ rung thành số']],[['Văn bản','Chuyển từng kí tự'],['Hình ảnh','Chia thành điểm ảnh'],['Âm thanh','Ghi tốc độ rung thành số']],'Đọc lại Bảng 1.2, Hình 1.4, 1.5.'),
f('CAFE','Dùng Bảng 1.2, chuyển từ CAFE thành dãy bit.','01000011 01000001 01000110 01000101'),
H('2.1.3. Hoạt động 2 và câu hỏi'),f('Hình trái tim','Chuyển từng dòng Hình 1.6 thành dãy bit (từ trên xuống).','01100110, 10011001, 10000001, 01000010, 01000010, 00100100, 00111100, 00011000'),
c('Câu 1','Dãy bit là gì?',['Dãy kí hiệu 0 và 1','Âm thanh từ máy tính','Dãy chỉ gồm chữ số 2','Dãy chữ số 0–9'],0,'Bit nhận hai giá trị.'),c('Câu 2','Máy tính dùng dãy bit để biểu diễn gì?',['Số','Văn bản','Hình ảnh, âm thanh','Số, văn bản, hình ảnh, âm thanh'],3,'Chọn đáp án đầy đủ nhất.')],
chot:['Thông tin được biểu diễn trong máy tính bằng dãy các <b>bit</b>. Mỗi bit là một kí hiệu 0 hoặc 1, còn gọi là chữ số nhị phân.','Bit là đơn vị đo nhỏ nhất trong lưu trữ thông tin.','Số, văn bản, hình ảnh, âm thanh đều được chuyển thành dãy bit.']},
{n:'2.2',t:'Đơn vị đo thông tin',b:[H('2.2.1. Các đơn vị đo'),
m('Sắp xếp từ nhỏ đến lớn','',[DV],[['Thứ 1','B'],['Thứ 2','KB'],['Thứ 3','MB'],['Thứ 4','GB'],['Thứ 5','TB']],'Xem Bảng 1.3.'),
c('1 byte','1 byte bằng bao nhiêu bit?',['2','8','10','1024'],1,'Xem Bảng 1.3.'),f('Thiết bị nhớ','Đĩa CD, DVD, ổ cứng, thẻ nhớ chứa khoảng bao nhiêu?','CD khoảng 700 MB; DVD 4,7–17 GB; ổ cứng vài trăm GB đến vài TB; thẻ nhớ hàng trăm GB.'),
H('2.2.2. Câu hỏi SGK trang 15'),f('Ổ đĩa','Quan sát hình, cho biết dung lượng tổng và còn trống của từng ổ đĩa.','C: 109 / 37,9 GB; E: 111 / 48,2 GB; F: 169 / 153 GB; G: 186 / 27,2 GB.'),f('Tệp ảnh','Cho biết dung lượng mỗi tệp ảnh trong hình.','(KB) 0013: 372; 0014: 408; 0023: 482; 0024: 512; 0038: 1 095; 0039: 1 100; 0041: 846; 0046: 488.')],
chot:['Đo dung lượng bằng byte (B) và các bội KB, MB, GB, TB.','1 byte = 8 bit.','1 KB = 1024 B; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB.']},
{n:'3',t:'Luyện tập',b:[c('Câu 1','Một GB xấp xỉ',['một nghìn byte','một triệu byte','một tỉ byte','một nghìn tỉ byte'],2,'1024 × 1024 × 1024.'),c('Câu 2','Một ảnh khoảng 12 MB. Thẻ nhớ 16 GB chứa được khoảng bao nhiêu ảnh?',['133','1 365','16 384','196 608'],1,'Đổi 16 GB ra MB rồi chia.')],chot:['Muốn ước lượng số tệp: đổi về cùng đơn vị rồi chia. 16 × 1024 = 16 384 MB; 16 384 : 12 ≈ 1 365 ảnh.']},
{n:'4',t:'Vận dụng',b:[f('1. Máy em dùng','Kiểm tra và ghi lại dung lượng các ổ đĩa của máy em đang dùng.'),f('2. Mã hoá 8–15','Mã hoá các số 8 đến 15 (dãy 0–15) và nêu nhận xét.','1000, 1001, 1010, 1011, 1100, 1101, 1110, 1111: đều 4 bit, bắt đầu bằng 1.'),f('3. AI','Ảnh, giọng nói cần chuyển thành gì để AI xử lí được?','Phải số hoá thành dãy bit.')],chot:['Mọi dữ liệu đưa vào máy tính và AI đều được số hoá thành dãy bit.']}];

P[0].b[0]=canh([["💡", "Đèn bật"], ["🌑", "Đèn tắt"], ["0️⃣1️⃣", "Hai trạng thái"], ["💻❓", "Máy tính hiểu sao?"]]);
truoc(1,"CAFE","<div class=\"cuon\"><table><tr><th>Kí tự</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr><tr><th>Dãy bit</th><td>01000001</td><td>01000010</td><td>01000011</td><td>01000100</td><td>01000101</td><td>01000110</td></tr></table></div>");
thay(1,"CAFE",c("Mã hoá chữ","Từ CAB được mã hoá thành dãy bit nào?",["01000011 01000001 01000010", "01000001 01000010 01000011", "01000011 01000010 01000001"],[0],''));
truoc(1,"Hình trái tim","<div class=\"luoi\"><u></u><u class=\"d\"></u><u class=\"d\"></u><u></u><u></u><u class=\"d\"></u><u class=\"d\"></u><u></u><u class=\"d\"></u><u></u><u></u><u class=\"d\"></u><u class=\"d\"></u><u></u><u></u><u class=\"d\"></u><u class=\"d\"></u><u></u><u></u><u></u><u></u><u></u><u></u><u class=\"d\"></u><u></u><u class=\"d\"></u><u></u><u></u><u></u><u></u><u class=\"d\"></u><u></u><u></u><u class=\"d\"></u><u></u><u></u><u></u><u></u><u class=\"d\"></u><u></u><u></u><u></u><u class=\"d\"></u><u></u><u></u><u class=\"d\"></u><u></u><u></u><u></u><u></u><u class=\"d\"></u><u class=\"d\"></u><u class=\"d\"></u><u class=\"d\"></u><u></u><u></u><u></u><u></u><u></u><u class=\"d\"></u><u class=\"d\"></u><u></u><u></u><u></u></div><p style=\"text-align:center\">Ô tô màu = 1, ô trắng = 0</p>");
thay(1,"Hình trái tim",c("Mã hoá hình","Dòng đầu tiên của hình trái tim là dãy bit nào?",["01100110", "10011001", "00111100", "11111111"],[0],''));
thay(2,"Thiết bị nhớ",c("Thiết bị nhớ","Đĩa CD chứa được khoảng bao nhiêu?",["700 MB", "700 KB", "700 GB", "700 TB"],[0],''));
truoc(2,"Ổ đĩa","<p>💽 C: tổng 109 GB, trống 37,9 GB<br>💽 E: tổng 111 GB, trống 48,2 GB<br>💽 F: tổng 169 GB, trống 153 GB<br>💽 G: tổng 186 GB, trống 27,2 GB</p>");
thay(2,"Ổ đĩa",c("Ổ đĩa","Ổ nào còn trống nhiều nhất?",["C", "E", "F", "G"],[2],''));
truoc(2,"Tệp ảnh","<p>🖼️ 0013: 372 KB · 🖼️ 0023: 482 KB · 🖼️ 0039: 1 100 KB · 🖼️ 0041: 846 KB</p>");
thay(2,"Tệp ảnh",c("Tệp ảnh","Ảnh nào chiếm dung lượng lớn hơn 1 MB?",["0013", "0023", "0039", "0041"],[2],''));
thay(4,"2. Mã hoá 8–15",c("Mã hoá số","Số 9 trong dãy 0–15 được mã hoá thành",["1001", "1010", "0110", "1100"],[0],''));
thay(4,"3. AI",c("Dữ liệu cho AI","Ảnh và giọng nói phải chuyển thành gì để máy xử lí?",["Dãy bit", "Giấy in", "Âm thanh to hơn"],[0],''));
hoanThien();
// Chốt kiến thức viết đầy đủ
P[1].chot[1]="Bit là đơn vị đo nhỏ nhất dùng khi lưu trữ; mỗi bit chỉ nhận một trong hai kí hiệu là 0 hoặc 1.";
P[1].chot[2]="Dù là số, chữ, hình ảnh hay âm thanh, máy tính đều phải chuyển thành dãy bit thì mới lưu và xử lí được.";
P[2].chot[0]="Dung lượng thông tin được đo bằng byte (B), lớn hơn nữa thì dùng các đơn vị KB, MB, GB và TB.";
P[2].chot[1]="Cứ 8 bit ghép lại thì được 1 byte, đây là đơn vị cơ bản để tính dung lượng của tệp và thiết bị nhớ.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Em gõ một chữ, chụp một bức ảnh, nghe một bài hát trên máy tính. Thế nhưng bên trong máy chỉ toàn mạch điện. Làm sao mạch điện “hiểu” được những thứ đó?";
themTL(1,"Vì sao thông tin phải chuyển thành dãy bit để máy tính xử lí?");
themTL(2,"Thẻ nhớ 2 GB chứa được khoảng bao nhiêu ảnh 1 MB? Trình bày cách tính.");
themTL(3,"Dùng dãy bit để mã hoá bốn hướng Đông, Tây, Nam, Bắc.");
themTL(3,"Khi điện thoại báo đầy bộ nhớ, em sẽ làm gì?");
(P[1].h=P[1].h||[]).push('b03-1');
(P[2].h=P[2].h||[]).push('b03-2');
