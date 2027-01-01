const BAI_HOC={"khoi": 6, "so": 6, "ten": "Mạng thông tin toàn cầu", "khoa": "tin6-bai06-v5", "muctieu": ["Trình bày sơ lược WWW, website, địa chỉ website, trình duyệt.", "Xem và nêu được thông tin chính trên trang web.", "Khai thác được thông tin trên một số trang web thông dụng."]};
const c=(t,q,o,a,h,ok)=>({k:'c',t,q,o,a:[].concat(a),h,ok});
const m=(t,q,cols,r,h,ok)=>({k:'m',t,q,cols,r,h,ok});
const f=(t,q,mau,tu)=>({k:'f',t,q,mau,tu});
const L='Phân biệt: vật em cầm, ký hiệu em thấy, điều em hiểu ra.',NHIN='Nhìn kỹ đồ vật đi cùng con số rồi chọn lại.',D='Chính xác! Con số đã cho em biết thêm một điều.';
const so=(t,o)=>c(t,'<span class="big">39</span> nghĩa là gì?',o,0,NHIN,D);
const DS=['Đúng','Sai'];
const H=t=>`<h3 class="muccon">${t}</h3>`,TTDL=['Thông tin','Dữ liệu'];
const bang=[['Hà Nội','43,8 11,2 73,2 39,0 157,2 200,7 438,6 298,3 248,3 177,1 23,8 65,9'],['Huế','201,0 126,6 34,1 119,2 127,9 134,2 258,7 78,2 216,6 325,9 484,5 560,5'],['Đà Nẵng','78,9 36,1 24,5 89,5 40,9 92,2 216,3 117,1 168,8 308,5 518,6 163,5']];
const P=[
{n:'1',t:'Khởi động',b:['<p class="big">🕸️🌐</p>',f('Liên tưởng','Các trang thông tin trên Internet nối với nhau giống hình ảnh gì?','Giống mạng nhện khổng lồ: World Wide Web.')],chot:['WWW (mạng thông tin toàn cầu) là một dịch vụ trên Internet.']},
{n:'2.1',t:'Tổ chức thông tin trên Internet',b:[H('2.1.1. Hoạt động 1'),f('Câu 1','Thông tin trong một cuốn sách được tổ chức thế nào?','Theo trang, mục, thứ tự.'),f('Câu 2','Trên Internet có những dạng thông tin gì?','Văn bản, hình ảnh, âm thanh, video, liên kết.'),
H('2.1.2. Đọc hiểu và câu hỏi'),c('Câu 1','Trang siêu văn bản là',['Trang văn bản không chứa liên kết','Trang đặc biệt tích hợp nhiều dạng dữ liệu và chứa liên kết','Trang nhiều dạng dữ liệu nhưng không có liên kết'],1,'Siêu văn bản có liên kết.'),f('Câu 2','Nêu địa chỉ một số website phục vụ học tập.','https://vi.wikipedia.org, https://vtv7.vtv.vn')],
chot:['Thông tin trên Internet gồm nhiều trang web kết nối bởi các liên kết; mỗi trang có địa chỉ riêng.','<b>Website</b> là tập hợp các trang web liên quan, truy cập qua một địa chỉ (địa chỉ trang chủ).','<b>World Wide Web</b> là mạng thông tin toàn cầu, liên kết các website trên Internet.']},
{n:'2.2',t:'Trình duyệt',b:[f('Câu 1','Kể tên một số trình duyệt.','Google Chrome, Mozilla Firefox, Safari, Cốc Cốc, Microsoft Edge.'),f('Câu 2','Để truy cập một trang web ta làm thế nào? Làm sao nhận ra một liên kết?','Mở trình duyệt, nhập địa chỉ, nhấn Enter. Con trỏ thường thành hình bàn tay.')],chot:['Trình duyệt là phần mềm giúp truy cập các trang web trên Internet.','Di chuyển theo các liên kết để khai thác thông tin gọi là duyệt web.']},
{n:'2.3',t:'Thực hành: Khai thác thông tin',b:[H('2.3.1. Truy cập trang web'),'<p>Mở trình duyệt, vào <a href="https://vi.wikipedia.org" target="_blank">vi.wikipedia.org</a>.</p>',f('Ghi nhận','Nêu tên, biểu tượng, các mục chính của trang. Tra cứu một từ khoá và ghi kết quả.'),
H('2.3.2. Thời tiết, thời sự, đánh dấu trang'),'<p>Xem thời tiết tại khituongvietnam.gov.vn, thời sự tại vtvgo.vn. Dùng Back, Forward, Home; lưu trang bằng Bookmark (dấu ngôi sao).</p>',f('Ghi lại','Ghi dự báo thời tiết, một tin thời sự và tên trang em đã đánh dấu.')],chot:['Nhập địa chỉ vào ô địa chỉ rồi nhấn Enter; nháy vào liên kết để xem tin.','Dùng Bookmark (đánh dấu trang) để lưu địa chỉ và truy cập lại nhanh.']},
{n:'3',t:'Luyện tập',b:[c('Câu 1','Thông tin trên Internet được tổ chức',['Như trong sách','Thành văn bản rời rạc','Thành các trang siêu văn bản nối bởi liên kết','Tuỳ ý'],2,'Xem 2.1.'),
m('Câu 2: Ghép','',[['sử dụng trình duyệt','website trên Internet','các trang web liên quan truy cập qua một địa chỉ','liên kết trỏ đến đó']],[['Website là tập hợp','các trang web liên quan truy cập qua một địa chỉ'],['Muốn chuyển đến trang khác ta nháy vào','liên kết trỏ đến đó'],['Để truy cập trang web cần','sử dụng trình duyệt'],['WWW là hệ thống các','website trên Internet']],'Xem 2.1 và 2.2.')],chot:['Website gồm các trang web; WWW gồm các website.']},
{n:'4',t:'Vận dụng',b:[f('1. So sánh','Cách tổ chức thông tin trong sách và trên Internet khác nhau thế nào?','Sách theo thứ tự trang; web nối bằng liên kết.'),f('2. Về nhà','Truy cập hoahoctro.tienphong.vn và vtv7.vtv.vn, nêu các mục chính, lưu trang em thích.'),f('3. AI','Phần tóm tắt do AI tạo trên trang tìm kiếm có chắc đúng không? Em kiểm tra thế nào?','Không chắc; mở nguồn gốc, so với website uy tín, hỏi thầy cô.')],chot:['Luôn kiểm tra nguồn trước khi tin và chia sẻ.']}];

P[0].b[0]=canh([["🕷️", "Nhện giăng tơ"], ["🕸️", "Các sợi nối nhau"], ["📄🔗📄", "Trang web liên kết"], ["🌐", "Toàn thế giới"]]);
thay(1,"Câu 1",c("Cuốn sách","Thông tin trong sách được tổ chức theo",["Mục lục và thứ tự trang", "Liên kết bấm được", "Ngẫu nhiên"],[0],''));
thay(1,"Câu 2",c("Dạng thông tin","Trang web có thể chứa gì? (chọn nhiều)",["Văn bản", "Video", "Liên kết", "Mùi hương"],[0, 1, 2],''));
thay(1,"Câu 2",c("Website học tập","Địa chỉ nào là website?",["vi.wikipedia.org", "Lớp 6A1", "0123456789"],[0],''));
thay(2,"Câu 1",c("Trình duyệt","Đâu là trình duyệt? (chọn nhiều)",["Google Chrome", "Cốc Cốc", "Microsoft Word", "Mozilla Firefox"],[0, 1, 3],''));
thay(2,"Câu 2",c("Liên kết","Làm sao nhận ra một liên kết?",["Con trỏ chuột thành hình bàn tay", "Màn hình tắt", "Máy phát tiếng to"],[0],''));
thay(3,"Ghi lại",c("Đánh dấu trang","Nút nào giúp lưu địa chỉ trang để xem lại?",["Dấu ngôi sao (Bookmark)", "Nút đóng cửa sổ", "Nút tải lại"],[0],''));
thay(5,"1. So sánh",c("So sánh","Trang web khác sách ở điểm nào?",["Nối với nhau bằng liên kết", "Có chữ", "Có hình"],[0],''));
thay(5,"3. AI",c("Kiểm chứng","Đọc tóm tắt do AI tạo, em nên làm gì?",["Mở nguồn gốc để kiểm tra", "Tin ngay", "Chia sẻ liền cho bạn"],[0],''));
hoanThien();
bo(`1 O Xếp từ nhỏ đến lớn.|Trang web|Website|World Wide Web`);
// Chốt kiến thức viết đầy đủ
P[0].chot[0]="Mạng thông tin toàn cầu (WWW) chỉ là một trong nhiều dịch vụ trên Internet, không phải là toàn bộ Internet.";
P[2].chot[0]="Trình duyệt là phần mềm giúp em mở và xem các trang web, ví dụ Google Chrome, Cốc Cốc hay Firefox.";
P[4].chot[0]="Nhiều trang web liên quan hợp thành một website, còn tất cả website liên kết với nhau tạo thành WWW.";
P[5].chot[0]="Trước khi tin hoặc chia sẻ một thông tin, em luôn cần xem nó đến từ đâu và có đáng tin cậy không.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Sáng sớm, em thấy mạng nhện đọng sương: từ một điểm có thể đi sang rất nhiều điểm khác. Trên Internet cũng có một “mạng nhện” như thế.";
themTL(1,"Website, trang web và siêu liên kết liên quan với nhau thế nào?");
themTL(2,"Nêu các bước mở một trang web bằng trình duyệt.");
themTL(3,"Vì sao chỉ nên khai thác thông tin từ trang web đáng tin cậy?");
(P[1].h=P[1].h||[]).push('b06');
