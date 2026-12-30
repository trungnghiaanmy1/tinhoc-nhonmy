const BAI_HOC={"khoi": 7, "so": 1, "ten": "Thiết bị vào – ra", "khoa": "tin7-bai01-v5", "muctieu": ["Phân biệt được thiết bị vào, thiết bị ra và chức năng của chúng.", "Thực hiện đúng thao tác kết nối, sử dụng thiết bị.", "Nêu được ví dụ thao tác sai gây lỗi cho thiết bị."]};
const c=(t,q,o,a,h,ok)=>({k:'c',t,q,o,a:[].concat(a),h,ok});
const m=(t,q,cols,r,h,ok)=>({k:'m',t,q,cols,r,h,ok});
const f=(t,q,mau,tu)=>({k:'f',t,q,mau,tu});
const L='Phân biệt: vật em cầm, ký hiệu em thấy, điều em hiểu ra.',NHIN='Nhìn kỹ đồ vật đi cùng con số rồi chọn lại.',D='Chính xác! Con số đã cho em biết thêm một điều.';
const so=(t,o)=>c(t,'<span class="big">39</span> nghĩa là gì?',o,0,NHIN,D);
const DS=['Đúng','Sai'];
const H=t=>`<h3 class="muccon">${t}</h3>`,TTDL=['Thông tin','Dữ liệu'];
const bang=[['Hà Nội','43,8 11,2 73,2 39,0 157,2 200,7 438,6 298,3 248,3 177,1 23,8 65,9'],['Huế','201,0 126,6 34,1 119,2 127,9 134,2 258,7 78,2 216,6 325,9 484,5 560,5'],['Đà Nẵng','78,9 36,1 24,5 89,5 40,9 92,2 216,3 117,1 168,8 308,5 518,6 163,5']];
const V=['Vào','Ra','Cả hai'];
const P=[
{n:'1',t:'Khởi động',b:[canh([['👦🎤','An nói trong lớp trực tuyến'],['🔇','Cả lớp không nghe'],['👀','An vẫn thấy mọi người'],['❓','Lỗi ở đâu?']]),
f('Dự đoán','Theo em, thiết bị nào có thể đang gặp vấn đề? Vì sao?'),
m('Máy tính giao tiếp bằng gì?','Xếp mỗi thiết bị vào một nhóm.',[['Đưa vào máy','Máy đưa ra']],[['⌨️ Bàn phím','Đưa vào máy'],['🖱️ Chuột','Đưa vào máy'],['🎤 Micro','Đưa vào máy'],['📷 Camera','Đưa vào máy'],['🔊 Loa','Máy đưa ra'],['🖥️ Màn hình','Máy đưa ra'],['🖨️ Máy in','Máy đưa ra'],['🎧 Tai nghe','Máy đưa ra']],'')],chot:['Máy tính cần thiết bị vào, thiết bị ra, bộ xử lí và bộ nhớ.','Thiết bị vào – ra giúp máy tính trao đổi dữ liệu với bên ngoài.']},
{n:'2.1',t:'Thiết bị vào – ra',b:[H('2.1.1. Âm thanh đi đường nào?'),canh([['🗣️','Giọng nói'],['🎤','Micro'],['💻','Máy tính'],['🔊','Loa'],['👂','Tai người nghe']]),
c('Dạng thông tin','Micro và loa làm việc với dạng thông tin nào?',['Âm thanh','Hình ảnh','Con số','Văn bản'],0,''),
m('Vai trò','',[['Tiếp nhận vào máy','Đưa ra ngoài']],[['Micro','Tiếp nhận vào máy'],['Loa','Đưa ra ngoài']],''),
'§Thiết bị vào đưa thông tin vào máy tính (bàn phím, chuột, micro…). Thiết bị ra đưa dữ liệu ra ngoài (màn hình, máy in, loa…).',
H('2.1.2. Sự đa dạng của thiết bị'),canh([['📽️','Máy chiếu'],['🎮','Tay cầm chơi game'],['📱👆','Màn hình cảm ứng']]),
m('Vào, ra hay cả hai?','',[V],[['Máy chiếu','Ra'],['Tay cầm chơi game','Vào'],['Màn hình cảm ứng','Cả hai'],['Máy quét ảnh','Vào']],''),
H('2.1.3. Câu hỏi củng cố'),c('Máy ảnh','Máy ảnh nhập dữ liệu dạng nào vào máy tính?',['Con số','Văn bản','Hình ảnh','Âm thanh'],2,''),
c('Xuất âm thanh','Thiết bị nào chuyển âm thanh từ máy tính ra ngoài?',['Máy ảnh','Micro','Màn hình','Loa'],3,'')],
chot:['Thiết bị vào dùng để nhập dữ liệu và mệnh lệnh vào máy tính.','Thiết bị ra gửi thông tin từ máy tính ra để con người nhận biết được.','Thiết bị vào – ra có nhiều loại, công dụng và hình dạng khác nhau.']},
{n:'2.2',t:'An toàn thiết bị',b:[H('2.2.1. Kết nối thiết bị'),canh([['🔌','Cắm đúng cổng'],['✅','Kiểm tra chắc chắn'],['⚡','Sau đó mới cấp điện']]),
m('Đầu nối nào, cổng nào?','Chọn cổng phù hợp.',[['Cổng USB','Cổng mạng LAN','Cổng HDMI','Lỗ tai nghe']],[['🖱️ Chuột có dây','Cổng USB'],['🌐 Dây mạng','Cổng mạng LAN'],['🖥️ Cáp màn hình','Cổng HDMI'],['🎧 Tai nghe','Lỗ tai nghe']],''),
c('Cấp nguồn','Nên cấp điện cho máy khi nào?',['Trước khi kết nối thiết bị','Sau khi đã kết nối xong','Khi nào cũng được'],1,''),
H('2.2.2. Nên và không nên'),m('Đèn xanh, đèn đỏ','',[['🟢 Nên','🔴 Không nên']],[['Đọc hướng dẫn trước khi dùng','🟢 Nên'],['Rút điện khi máy đang chạy','🔴 Không nên'],['Ăn uống cạnh bàn phím','🔴 Không nên'],['Giữ bàn máy khô ráo','🟢 Nên']],''),
c('Tắt máy','Thao tác nào tắt máy tính an toàn?',['Nút lệnh Restart','Nút lệnh Shut down','Nhấn giữ nút nguồn','Rút dây nguồn'],1,'')],
chot:['Đọc kĩ hướng dẫn của nhà sản xuất trước khi sử dụng.','Kết nối các thiết bị đúng cách, cấp nguồn sau khi đã kết nối.','Giữ nơi làm việc gọn gàng, ngăn nắp, vệ sinh, khô ráo.']},
{n:'3',t:'Luyện tập',b:[c('Tai nghe có micro','Bộ tai nghe gắn micro là loại thiết bị gì?',['Thiết bị vào','Thiết bị ra','Vừa vào vừa ra','Không phải thiết bị vào – ra'],2,''),
m('Ngắt thẻ nhớ rồi tắt máy','Chọn thứ tự cho mỗi việc.',[['Bước 1','Bước 2','Bước 3','Bước 4']],[['💾 Lưu nội dung tệp','Bước 1'],['❎ Đóng tệp trên thẻ nhớ','Bước 2'],['⏏️ Safely Remove Hardware','Bước 3'],['⏻ Shut down','Bước 4']],'')],chot:['Trước khi tắt máy: Lưu → Đóng tệp → Ngắt thẻ nhớ an toàn → Shut down.']},
{n:'4',t:'Vận dụng',b:[canh([['📹','Camera an ninh'],['🚶','Người đi ngang'],['🖥️','Em xem ở màn hình']]),
c('Camera','Người đứng trước camera có biết em đang xem không?',['Không, vì camera chỉ là thiết bị vào ở phía họ','Có, camera tự báo cho họ','Có, vì họ nhìn thấy màn hình của em'],0,''),
c('Máy in lạ','Máy in in kí hiệu lạ do virus. Cần diệt virus ở đâu?',['Ở máy tính gửi lệnh in','Ở tờ giấy','Ở dây điện'],0,''),
f('Quy tắc phòng máy','Đề xuất 2 quy tắc sử dụng phòng máy an toàn.')],chot:['Thiết bị vào đưa dữ liệu, mệnh lệnh vào; thiết bị ra đưa thông tin ra.','Kết nối đúng cách và sử dụng an toàn để tránh hỏng thiết bị, mất dữ liệu.']}];
hoanThien();
// Chốt kiến thức viết đầy đủ
P[2].chot[0]="Trước khi dùng thiết bị mới, em đọc kĩ hướng dẫn của nhà sản xuất để dùng đúng và an toàn.";
P[2].chot[2]="Nơi đặt máy cần gọn gàng, sạch sẽ, khô ráo để thiết bị bền và tránh chập điện.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Đang học trực tuyến, An hăng hái phát biểu nhưng cô và các bạn chỉ thấy miệng An mấp máy. Em hãy giúp An tìm lỗi.";
