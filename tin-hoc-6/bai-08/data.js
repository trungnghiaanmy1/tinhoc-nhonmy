const BAI_HOC={"khoi": 6, "so": 8, "ten": "Thư điện tử", "khoa": "tin6-bai08-v5", "muctieu": ["Biết thư điện tử, tài khoản, địa chỉ thư.", "Nêu được ưu, nhược điểm; đăng nhập, soạn, gửi, đăng xuất được."]};
const c=(t,q,o,a,h,ok)=>({k:'c',t,q,o,a:[].concat(a),h,ok});
const m=(t,q,cols,r,h,ok)=>({k:'m',t,q,cols,r,h,ok});
const f=(t,q,mau,tu)=>({k:'f',t,q,mau,tu});
const L='Phân biệt: vật em cầm, ký hiệu em thấy, điều em hiểu ra.',NHIN='Nhìn kỹ đồ vật đi cùng con số rồi chọn lại.',D='Chính xác! Con số đã cho em biết thêm một điều.';
const so=(t,o)=>c(t,'<span class="big">39</span> nghĩa là gì?',o,0,NHIN,D);
const DS=['Đúng','Sai'];
const H=t=>`<h3 class="muccon">${t}</h3>`,TTDL=['Thông tin','Dữ liệu'];
const bang=[['Hà Nội','43,8 11,2 73,2 39,0 157,2 200,7 438,6 298,3 248,3 177,1 23,8 65,9'],['Huế','201,0 126,6 34,1 119,2 127,9 134,2 258,7 78,2 216,6 325,9 484,5 560,5'],['Đà Nẵng','78,9 36,1 24,5 89,5 40,9 92,2 216,3 117,1 168,8 308,5 518,6 163,5']];
const P=[
{n:'1',t:'Khởi động',b:[canh([['🕊️','Bồ câu đưa thư'],['📮','Gửi bưu điện'],['📧','Gửi bằng máy tính']]),f('Nhận xét','Theo em, việc gửi thư đã thay đổi điều gì?')],chot:['Thư điện tử là cách trao đổi thông tin hiện đại.']},
{n:'2.1',t:'Thư điện tử và tài khoản',b:[canh([['✍️','Soạn thư'],['📤','Gửi'],['🌐','Máy chủ thư'],['📥','Hộp thư người nhận']]),
c('Thư bưu điện','Gửi thư qua bưu điện cần gì? (chọn nhiều)',['Địa chỉ người nhận','Phong bì, tem','Mật khẩu','Giấy viết'],[0,1,3],''),
c('Địa chỉ sai','Địa chỉ thư nào KHÔNG đúng?',['khoa123@gmail.com','minhtuan.gmail.com','nmha@hnmu.edu.vn','thuyk39@yahoo.com'],1,''),
m('Cấu tạo địa chỉ','Xét địa chỉ haiha1704@gmail.com.',[['Tên đăng nhập','Kí hiệu ngăn cách','Máy chủ thư']],[['haiha1704','Tên đăng nhập'],['@','Kí hiệu ngăn cách'],['gmail.com','Máy chủ thư']],'')],
chot:['<b>Thư điện tử</b> được gửi và nhận bằng phương tiện điện tử.','Địa chỉ có dạng: tên đăng nhập@địa chỉ máy chủ, mỗi địa chỉ là duy nhất.','Dịch vụ thư: soạn, gửi, nhận, chuyển tiếp, lưu trữ, quản lí thư.']},
{n:'2.2',t:'Ưu điểm và nhược điểm',b:[canh([['⚡','Gửi rất nhanh'],['📎','Kèm tệp'],['🦠','Virus'],['🗑️','Thư rác']]),m('Phân loại','',[['Ưu điểm','Nhược điểm']],[['Chi phí thấp','Ưu điểm'],['Gửi được cho nhiều người','Ưu điểm'],['Cần có mạng','Nhược điểm'],['Có thể gặp thư lừa đảo','Nhược điểm']],'')],chot:['Ưu: nhanh, rẻ, thuận tiện.','Nhược: cần mạng, có nguy cơ virus, thư rác, thư giả mạo.']},
{n:'2.3',t:'Thực hành gửi thư',b:[canh([['🔑','Đăng nhập'],['📝','Compose'],['📤','Send'],['🚪','Sign out']]),
m('Nút lệnh','',[['Compose','Subject','Send','Sign out']],[['Soạn thư mới','Compose'],['Ghi chủ đề','Subject'],['Gửi thư','Send'],['Đăng xuất','Sign out']],''),c('Mật khẩu','Với mật khẩu thư, em nên',['Ghi nhớ và giữ kín','Cho bạn thân biết','Dán lên màn hình'],0,'')],chot:['Đăng nhập → đọc hoặc soạn thư → gửi → đăng xuất.','Trẻ vị thành niên cần phụ huynh đồng ý và hỗ trợ khi tạo tài khoản.']},
{n:'3',t:'Luyện tập',b:[c('Hạn chế','Hạn chế của thư điện tử là',['Không gửi được cho nhiều người','Gửi rất lâu','Phải phòng tránh virus, thư rác','Chi phí cao'],2,''),c('Thông tin đăng kí','Tạo tài khoản thường KHÔNG cần khai báo',['Họ tên','Ngày sinh','Địa chỉ nhà'],2,''),f('Nhiều tài khoản','Một người có thể mở nhiều tài khoản thư không? Vì sao em nghĩ vậy?')],chot:['Một người có thể có nhiều tài khoản, mỗi địa chỉ là duy nhất.']},
{n:'4',t:'Vận dụng',b:[canh([['📧','“Bạn trúng thưởng!”'],['🔗','Bấm vào đây'],['⚠️','Người gửi lạ']]),c('Thư lạ','Nhận được thư như trên, em nên',['Không mở liên kết, xoá thư','Bấm xem ngay','Chuyển cho bạn bè'],0,''),f('Viết thư','Viết chủ đề và 2 câu nội dung thư chúc mừng bạn.')],chot:['Cảnh giác với thư lạ và tệp đính kèm.']}];
P[3].b.push('<h3>Câu 3. THỰC HÀNH THỰC TẾ CÁCH TẠO THƯ ĐIỆN TỬ</h3>'.replace('<h3>','<b style="font-size:1.2em">').replace('</h3>','</b>')+'<p>Em vào trang thực hành để tập tạo tài khoản và gửi thư.</p><p><a class="nut" href="https://trungnghiaanmy1.github.io/tao_email/" target="_blank" rel="noopener">🚀 Vào trang thực hành</a></p>');
hoanThien();
bo(`1 O Xếp các cách gửi thư từ cũ đến mới.|Bồ câu đưa thư|Gửi qua bưu điện|Thư điện tử
2.2 C Thư quảng cáo gửi hàng loạt ngoài ý muốn gọi là|thư rác|bản nháp|thư đã gửi
2.3 O Xếp các bước gửi thư.|Đăng nhập|Soạn thư|Gửi thư|Đăng xuất`);
// Chốt kiến thức viết đầy đủ
P[0].chot[0]="Thư điện tử là cách trao đổi thông tin hiện đại, gửi đi gần như ngay lập tức qua mạng máy tính.";
P[1].chot[0]="Thư điện tử là thư được soạn, gửi và nhận bằng các thiết bị điện tử như máy tính hoặc điện thoại.";
P[1].chot[2]="Dịch vụ thư điện tử cho phép em soạn, gửi, nhận, chuyển tiếp thư, đồng thời lưu trữ và sắp xếp thư.";
P[2].chot[0]="Ưu điểm của thư điện tử là gửi rất nhanh, chi phí thấp và dùng được ở bất cứ nơi nào có mạng.";
P[2].chot[1]="Nhược điểm là phải có mạng mới dùng được và dễ gặp virus, thư rác hoặc thư giả mạo để lừa đảo.";
P[3].chot[0]="Khi dùng thư, em đăng nhập, đọc hoặc soạn thư, gửi đi và nhớ đăng xuất nếu dùng máy chung.";
P[5].chot[0]="Gặp thư lạ hoặc tệp đính kèm không rõ nguồn gốc, em đừng mở vì chúng có thể chứa mã độc.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Ngày xưa muốn báo tin cho người ở xa phải chờ nhiều ngày, có khi nhiều tuần. Hôm nay Nam cần gửi ảnh cho cô ở nước ngoài ngay trong buổi tối.";
themTL(1,"Địa chỉ thư điện tử gồm những phần nào? Cho ví dụ.");
themTL(2,"Khi nào em chọn thư điện tử thay vì thư giấy?");
themTL(3,"Em cần lưu ý gì trước khi bấm Gửi một bức thư?");
(P[1].h=P[1].h||[]).push('b08');
P[3].th={"b": ["Vào mail.google.com, đăng nhập (chưa có tài khoản thì nhờ phụ huynh giúp tạo)", "Bấm Soạn thư (Compose)", "Nhập Người nhận (To), Chủ đề (Subject), nội dung", "Bấm biểu tượng kẹp giấy để đính kèm tệp", "Bấm Gửi (Send), rồi Đăng xuất (Sign out)"], "d": "Gửi cho một bạn trong lớp thư chúc mừng có kèm một ảnh. Chủ đề: “Lời chúc của …”.", "h": true};
themTL(3,"Để gửi được thư em cần nhập những gì?");
themTL(3,"Nút nào dùng để đính kèm tệp?");
themTL(3,"Vì sao dùng xong phải đăng xuất?");
themTL(3,"Em làm gì khi nhận thư lạ có tệp đính kèm?");
P[1].chot=P[1].kt=["Thư điện tử (email) là thư gửi và nhận bằng phương tiện điện tử.", "Đăng kí với nhà cung cấp dịch vụ (Google, Yahoo, Microsoft…) để có tài khoản, hộp thư, mật khẩu.", "Địa chỉ có dạng tên đăng nhập@địa chỉ máy chủ thư; tên đăng nhập do em chọn, địa chỉ máy chủ do nhà cung cấp quy định.", "Dịch vụ thư điện tử giúp soạn, gửi, nhận, chuyển tiếp, lưu trữ và quản lí thư."];
P[2].chot=P[2].kt=["Ưu điểm: nhanh; gửi cùng lúc cho nhiều người; kèm được tệp; dễ lưu và tìm lại; chi phí thấp.", "Nhược điểm: phải có mạng; có thể kèm virus, gặp thư rác, thư giả mạo lừa đảo."];
P[3].chot=P[3].kt=["Tạo tài khoản tại mail.google.com; trẻ vị thành niên cần phụ huynh đồng ý, hỗ trợ.", "Đăng nhập → xem thư trong Hộp thư đến hoặc Soạn thư → Gửi → Đăng xuất."];
themTN(P.findIndex(p=>p.n==='3'),"Tệp đính kèm nào em có thể mở?","Tệp từ người em biết và tin tưởng, đúng nội dung chờ nhận|Mọi tệp được gửi đến|Tệp trong thư báo trúng thưởng");
gonCau(["0.1", "3.6", "3.7", "3.8", "3.9", "5.2", "0.2", "1.2", "1.3", "2.1", "3.1", "3.4", "4.0", "4.3", "5.1"],["So sánh thời gian, chi phí và cách gửi của ba hình.", "Nghĩ xem thư cần đến ai, nói về điều gì, viết gì.", "Quan sát các biểu tượng ở cuối khung soạn thư.", "Nghĩ đến người dùng máy tính sau em.", "Hãy xét người gửi và điều có thể ẩn trong tệp.", "Viết: gửi ai, dịp gì, em muốn chúc điều gì."]);
