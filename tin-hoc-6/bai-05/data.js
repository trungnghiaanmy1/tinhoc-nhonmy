const BAI_HOC={"khoi": 6, "so": 5, "ten": "Internet", "khoa": "tin6-bai05-v5", "muctieu": ["Biết Internet là gì.", "Nêu được một số đặc điểm chính của Internet.", "Nêu được một số lợi ích chính của Internet."]};
const c=(t,q,o,a,h,ok)=>({k:'c',t,q,o,a:[].concat(a),h,ok});
const m=(t,q,cols,r,h,ok)=>({k:'m',t,q,cols,r,h,ok});
const f=(t,q,mau,tu)=>({k:'f',t,q,mau,tu});
const L='Phân biệt: vật em cầm, ký hiệu em thấy, điều em hiểu ra.',NHIN='Nhìn kỹ đồ vật đi cùng con số rồi chọn lại.',D='Chính xác! Con số đã cho em biết thêm một điều.';
const so=(t,o)=>c(t,'<span class="big">39</span> nghĩa là gì?',o,0,NHIN,D);
const DS=['Đúng','Sai'];
const H=t=>`<h3 class="muccon">${t}</h3>`,TTDL=['Thông tin','Dữ liệu'];
const bang=[['Hà Nội','43,8 11,2 73,2 39,0 157,2 200,7 438,6 298,3 248,3 177,1 23,8 65,9'],['Huế','201,0 126,6 34,1 119,2 127,9 134,2 258,7 78,2 216,6 325,9 484,5 560,5'],['Đà Nẵng','78,9 36,1 24,5 89,5 40,9 92,2 216,3 117,1 168,8 308,5 518,6 163,5']];
const P=[
{n:'1',t:'Khởi động',b:['<p class="big">✈️🎫</p><p>Đọc hội thoại đặt vé máy bay (SGK trang 20).</p>',f('Gợi ý','Mẹ An bận, chưa đến phòng vé được. Em gợi ý cách nào?','Tìm chuyến bay, đặt vé, thanh toán qua Internet.')],chot:['Internet giúp làm nhiều việc mà không cần đến tận nơi.']},
{n:'2.1',t:'Internet',b:[H('2.1.1. Hoạt động 1'),f('Câu 1','Em hiểu Internet là gì?','Mạng toàn cầu liên kết các mạng máy tính.'),f('Câu 2','Người dùng làm được gì khi truy cập Internet?','Tìm kiếm, chia sẻ, lưu trữ, trao đổi thông tin; gửi thư, xem truyền hình.'),
H('2.1.2. Đọc hiểu và câu hỏi'),f('Truy cập','Muốn truy cập Internet cần làm gì?','Đăng kí với nhà cung cấp dịch vụ Internet (ISP).'),
m('Điền từ','Chọn từ phù hợp.',[['chia sẻ','liên kết','thông tin','dịch vụ','mạng']],[['Internet là mạng … (1)','liên kết'],['các … máy tính trên khắp thế giới (2)','mạng'],['Truy cập để tìm kiếm, … (3)','chia sẻ'],['lưu trữ và trao đổi … (4)','thông tin'],['Có nhiều … thông tin khác nhau (5)','dịch vụ']],'Đọc lại mục 1.')],
chot:['Internet là mạng liên kết các mạng máy tính trên khắp thế giới.','Máy tính kết nối Internet thông qua một nhà cung cấp dịch vụ Internet.','Người dùng truy cập Internet để tìm kiếm, chia sẻ, lưu trữ và trao đổi thông tin.','Có nhiều dịch vụ: WWW, tìm kiếm, thư điện tử…']},
{n:'2.2',t:'Đặc điểm của Internet',b:[H('Hoạt động 2'),c('Câu 1','Đâu là đặc điểm chính của Internet? (chọn nhiều)',['Tính toàn cầu','Tính tương tác','Tính lưu trữ','Tính dễ tiếp cận','Tính đa dạng','Tính không chủ sở hữu'],[0,1,3,5],'Đọc mục 2.'),f('Câu 2','Em thích đặc điểm nào nhất? Vì sao?')],chot:['Đặc điểm chính: tính toàn cầu, tính tương tác, tính dễ tiếp cận, tính không chủ sở hữu.','Đặc điểm khác: cập nhật, lưu trữ, đa dạng, ẩn danh. Vì có tính ẩn danh nên cần thận trọng với người lạ trên mạng.']},
{n:'2.3',t:'Một số lợi ích của Internet',b:[H('Hoạt động 3'),f('Thói quen','Em thường truy cập Internet để làm gì?'),c('Chọn việc làm','Việc nào làm được với Internet? (chọn nhiều)',['Học ngoại ngữ trực tuyến','Nghe nhạc, xem phim','Chơi đá bóng để nâng cao sức khoẻ','Tìm tài liệu học tập','Gửi thư điện tử'],[0,1,3,4],'Việc nào cần ra sân?')],chot:['Trao đổi thông tin nhanh chóng, hiệu quả.','Học tập và làm việc trực tuyến.','Cung cấp tài liệu phong phú, tiện ích đời sống; vui chơi, giải trí.','Không nên truy cập Internet liên tục nhiều giờ.']},
{n:'3',t:'Luyện tập',b:[c('Câu 1','Internet là mạng',['Nối hai máy tính','Nối máy tính trong một nước','Nối nhiều mạng máy tính trên phạm vi toàn cầu','Nối máy tính trong một thành phố'],2,'Xem 2.1.'),f('Câu 2','Để máy tính kết nối được Internet cần làm gì?','Đăng kí với nhà cung cấp dịch vụ Internet để được cài đặt, cấp quyền truy cập.')],chot:['Internet có phạm vi toàn cầu.']},
{n:'4',t:'Vận dụng',b:[f('1. Ví dụ','Lấy ví dụ Internet có lợi cho học tập và giải trí.','Học trực tuyến, nghe nhạc.'),f('2. Phát triển','Vì sao Internet được dùng rộng rãi và ngày càng phát triển?','Nhiều dịch vụ, tiện lợi, dễ tiếp cận.'),f('3. AI','Công cụ AI em biết có cần Internet không? Câu trả lời của AI có luôn đúng không?','Nhiều công cụ cần Internet; cần kiểm chứng và dùng khi người lớn đồng ý.')],chot:['Dùng Internet và AI có chọn lọc, đúng mục đích.']}];

P[0].b[0]=canh([["👩‍💼", "Mẹ An bận việc"], ["✈️", "Cần mua vé máy bay"], ["🏢", "Phòng vé ở xa"], ["💻❓", "Làm cách nào?"]]);
thay(1,"Câu 1",c("Internet","Internet là gì?",["Mạng liên kết các mạng máy tính toàn cầu", "Một chiếc máy tính lớn", "Một phần mềm vẽ"],[0],''));
thay(1,"Câu 2",c("Truy cập","Truy cập Internet em làm được gì? (chọn nhiều)",["Tìm kiếm thông tin", "Gửi thư", "Trồng cây thật", "Xem truyền hình"],[0, 1, 3],''));
thay(1,"Truy cập",c("Kết nối","Muốn dùng Internet ở nhà cần đăng kí với ai?",["Nhà cung cấp dịch vụ Internet", "Bưu điện phát thư giấy", "Cửa hàng sách"],[0],''));
thay(2,"Câu 2",c("Ẩn danh","Vì sao cần thận trọng với người lạ trên mạng?",["Họ có thể giấu danh tính", "Mạng không có điện", "Vì máy tính nặng"],[0],''));
thay(3,"Thói quen",c("Dùng đúng mực","Thói quen nào tốt?",["Dùng vừa đủ, đúng mục đích", "Lướt mạng suốt đêm", "Gửi mật khẩu cho bạn mới quen"],[0],''));
thay(5,"1. Ví dụ",c("Lợi ích","Việc nào là lợi ích cho học tập?",["Học trực tuyến", "Chơi game quên làm bài", "Chia sẻ tin chưa kiểm tra"],[0],''));
thay(5,"2. Phát triển",c("Phát triển","Vì sao Internet được dùng rộng rãi? (chọn nhiều)",["Nhiều dịch vụ", "Dễ tiếp cận", "Không cần thiết bị nào", "Tiện lợi"],[0, 1, 3],''));
hoanThien();
bo(`1 O Xếp các bước đặt vé qua mạng.|Truy cập trang bán vé|Chọn chuyến bay|Điền thông tin|Thanh toán`);
// Chốt kiến thức viết đầy đủ
P[0].chot[0]="Có Internet, ta mua vé, học bài, chuyển tiền và làm nhiều việc khác mà không cần phải đến tận nơi.";
P[1].chot[0]="Internet là mạng lớn nối các mạng máy tính ở khắp nơi trên thế giới lại với nhau để trao đổi thông tin.";
P[1].chot[3]="Trên Internet có nhiều dịch vụ quen thuộc như trang web (WWW), máy tìm kiếm, thư điện tử và nhiều dịch vụ khác.";
P[3].chot[0]="Internet giúp mọi người gửi và nhận thông tin với nhau nhanh chóng, dù đang ở rất xa nhau.";
P[3].chot[1]="Nhờ Internet, em có thể học trực tuyến, còn nhiều người có thể làm việc từ xa ngay tại nhà.";
P[3].chot[3]="Em không nên lên mạng liên tục nhiều giờ, vì dễ mỏi mắt, mệt người và ảnh hưởng đến việc học.";
P[4].chot[0]="Internet có phạm vi toàn cầu, nghĩa là người ở bất cứ nước nào có kết nối đều có thể tham gia.";
P[5].chot[0]="Khi dùng Internet và công cụ AI, em nên chọn lọc thông tin và chỉ dùng cho những mục đích đúng đắn.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Sắp đến Tết, mẹ An cần mua vé máy bay nhưng bận việc, phòng vé lại ở rất xa. Nếu là An, em giúp mẹ thế nào?";
themTL(1,"Internet khác mạng máy tính trong phòng Tin ở điểm nào?");
themTL(2,"Đặc điểm nào của Internet em thấy quan trọng nhất? Vì sao?");
themTL(3,"Internet giúp em học tập ra sao? Nêu hai ví dụ.");
(P[3].h=P[3].h||[]).push('b05');
