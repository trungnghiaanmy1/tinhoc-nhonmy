const BAI_HOC={"khoi": 6, "so": 9, "ten": "An toàn thông tin trên Internet", "khoa": "tin6-bai09-v5", "muctieu": ["Biết tác hại, nguy cơ khi dùng Internet.", "Nêu và thực hiện được quy tắc an toàn.", "Bảo vệ và chia sẻ thông tin an toàn."]};
const c=(t,q,o,a,h,ok)=>({k:'c',t,q,o,a:[].concat(a),h,ok});
const m=(t,q,cols,r,h,ok)=>({k:'m',t,q,cols,r,h,ok});
const f=(t,q,mau,tu)=>({k:'f',t,q,mau,tu});
const L='Phân biệt: vật em cầm, ký hiệu em thấy, điều em hiểu ra.',NHIN='Nhìn kỹ đồ vật đi cùng con số rồi chọn lại.',D='Chính xác! Con số đã cho em biết thêm một điều.';
const so=(t,o)=>c(t,'<span class="big">39</span> nghĩa là gì?',o,0,NHIN,D);
const DS=['Đúng','Sai'];
const H=t=>`<h3 class="muccon">${t}</h3>`,TTDL=['Thông tin','Dữ liệu'];
const bang=[['Hà Nội','43,8 11,2 73,2 39,0 157,2 200,7 438,6 298,3 248,3 177,1 23,8 65,9'],['Huế','201,0 126,6 34,1 119,2 127,9 134,2 258,7 78,2 216,6 325,9 484,5 560,5'],['Đà Nẵng','78,9 36,1 24,5 89,5 40,9 92,2 216,3 117,1 168,8 308,5 518,6 163,5']];
const P=[
{n:'1',t:'Khởi động',b:[canh([['🎮','Minh tải trò chơi lạ'],['⚠️','Máy cảnh báo'],['🙈','Minh bỏ qua'],['💻❌','Máy bị treo']]),f('Dự đoán','Vì sao máy của Minh bị hỏng?')],chot:['Cần thận trọng khi tải và cài phần mềm.']},
{n:'2.1',t:'Tác hại và nguy cơ trên Internet',b:[canh([['🕵️','Lộ thông tin'],['🦠','Mã độc'],['🎣','Lừa đảo'],['📰','Tin sai'],['🎮','Nghiện mạng']]),
c('Nguy cơ','Dùng Internet có thể gặp gì? (chọn nhiều)',['Bị lộ thông tin cá nhân','Máy nhiễm virus','Bị bắt nạt trên mạng','Máy tính tự cao thêm'],[0,1,2],''),
c('Phương án sai','Tìm phương án SAI. Khi dùng Internet, em có thể',['Bị lôi kéo vào việc không lành mạnh','Gặp virus','Tin mọi nguồn thông tin trên mạng','Bị lợi dụng'],2,''),
c('Nên làm','Việc nào được khuyến khích?',['Mở thư người lạ','Tải phần mềm không kiểm duyệt','Liên tục vào mạng xã hội','Tìm tư liệu làm bài'],3,'')],
chot:['Thông tin cá nhân bị lộ; máy nhiễm virus, mã độc.','Bị lừa đảo, dụ dỗ, bắt nạt; tiếp nhận thông tin sai; nghiện Internet.']},
{n:'2.2',t:'Quy tắc an toàn',b:[canh([['🛡️','Giữ an toàn'],['🚫🤝','Không gặp gỡ'],['✋','Đừng chấp nhận'],['✅','Kiểm tra'],['🗣️','Nói ra']]),
m('Tình huống và quy tắc','',[['Giữ an toàn','Không gặp gỡ','Đừng chấp nhận','Kiểm tra độ tin cậy','Hãy nói ra']],[['Người lạ xin địa chỉ nhà','Giữ an toàn'],['Bạn trên mạng rủ đi chơi riêng','Không gặp gỡ'],['Nhận lời mời của tài khoản lạ','Đừng chấp nhận'],['Đọc một tin giật gân','Kiểm tra độ tin cậy'],['Bị đe doạ trên mạng','Hãy nói ra']],'')],chot:['Năm quy tắc: Giữ an toàn – Không gặp gỡ – Đừng chấp nhận – Kiểm tra độ tin cậy – Hãy nói ra.']},
{n:'2.3',t:'An toàn thông tin',b:[canh([['📖','Minh quên đăng xuất'],['👤','Người khác dùng'],['✉️','Gửi nội dung xấu']]),
c('Hậu quả','Chuyện gì có thể xảy ra với Minh? (chọn nhiều)',['Bị hiểu lầm','Mất uy tín','Lộ thông tin','Được thưởng'],[0,1,2],''),
c('Mật khẩu mạnh','Mật khẩu nào mạnh nhất?',['123456','minh2014','Mi#7nh_Qx9!'],2,''),c('Chia sẻ','Bạn quen trên mạng xin ảnh và số điện thoại của bạn em. Em nên',['Không gửi, hỏi người lớn','Gửi ngay','Gửi một nửa'],0,'')],chot:['Cài phần mềm diệt virus, dùng mật khẩu mạnh, đăng xuất khi xong, không mở liên kết lạ.','Thông tin cá nhân, tập thể được pháp luật bảo vệ.']},
{n:'3',t:'Luyện tập',b:[m('An toàn hay không?','',[['An toàn','Không an toàn']],[['Đăng ảnh thẻ học sinh lên mạng','Không an toàn'],['Đăng xuất ở máy dùng chung','An toàn'],['Hỏi cha mẹ khi gặp tin lạ','An toàn'],['Dùng một mật khẩu cho mọi nơi','Không an toàn']],''),f('Giữ bí mật','Nêu một cách giữ bí mật thông tin cá nhân.')],chot:['Nghĩ kĩ trước khi chia sẻ.']},
{n:'4',t:'Vận dụng',b:[canh([['📱','Tin nhắn lạ'],['💰','Đòi mã xác nhận']]),c('Mã xác nhận','Có người xin mã xác nhận gửi về điện thoại, em',['Không cung cấp, báo người lớn','Đọc cho họ','Gửi ảnh chụp màn hình'],0,''),f('Quy tắc của em','Viết 2 quy tắc em sẽ thực hiện khi dùng Internet.')],chot:['Khi gặp chuyện trên mạng, hãy nói với người lớn tin cậy.']}];
hoanThien();
bo(`1 M Máy của Minh có dấu hiệu gì?|Tự mở trang lạ=Nhiễm mã độc|Đòi nạp tiền để mở tệp=Tống tiền|Tin báo trúng thưởng=Lừa đảo
2.3 X Ở máy dùng chung em cần (chọn nhiều)|Đăng xuất|Không lưu mật khẩu|!Để lại trang cá nhân đang mở
3 C Nhận tệp lạ từ người không quen, em|không mở|mở xem thử|gửi cho bạn`);
// Chốt kiến thức viết đầy đủ
P[0].chot[0]="Trước khi tải hay cài một phần mềm, em cần xem nguồn có tin cậy không để tránh làm hỏng máy.";
P[1].chot[0]="Dùng Internet thiếu cẩn thận có thể khiến em bị lộ thông tin cá nhân hoặc máy bị nhiễm virus, mã độc.";
P[3].chot[1]="Thông tin của mỗi người và của tập thể được pháp luật bảo vệ, không ai được tự ý lấy hay phát tán.";
P[4].chot[0]="Trước khi chia sẻ điều gì lên mạng, em hãy dừng lại nghĩ xem nó có đúng và có làm ai tổn thương không.";
P[5].chot[0]="Khi gặp chuyện khiến em lo sợ trên mạng, hãy kể ngay với bố mẹ, thầy cô hoặc người lớn tin cậy.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Thấy một trò chơi lạ quảng cáo “miễn phí”, Minh tải về ngay. Máy hiện cảnh báo nhưng bạn bấm bỏ qua. Chuyện gì đã xảy ra sau đó?";
themTL(1,"Kể một nguy cơ trên Internet mà em hoặc người quen từng gặp.");
themTL(1,"Vì sao không nên tin ngay mọi thông tin trên mạng?");
themTL(3,"Em đặt mật khẩu thế nào để an toàn?");
(P[2].h=P[2].h||[]).push('b09');
P[1].chot=P[1].kt=["Thông tin cá nhân bị lộ hoặc bị đánh cắp.", "Máy tính nhiễm virus, mã độc.", "Bị lừa đảo, dụ dỗ, đe doạ, bắt nạt trên mạng.", "Tiếp nhận thông tin không chính xác.", "Nghiện Internet, nghiện trò chơi."];
P[2].chot=P[2].kt=["Giữ an toàn: không tiết lộ thông tin cá nhân, gia đình.", "Không gặp gỡ một mình người chỉ quen qua mạng.", "Đừng chấp nhận thư, tin nhắn, lời mời từ người không biết.", "Kiểm tra độ tin cậy của thông tin.", "Hãy nói ra với người tin cậy khi gặp chuyện."];
P[3].chot=P[3].kt=["Thông tin cá nhân và tập thể được pháp luật bảo vệ.", "Cài và cập nhật phần mềm chống virus; đặt mật khẩu mạnh; đăng xuất khi dùng xong; tránh mạng công cộng.", "Không mở liên kết, tệp lạ; cảnh giác thư và tin nhắn giả mạo.", "Chỉ chia sẻ thông tin đã kiểm chứng, không lan truyền tin giả."];
themTN(P.findIndex(p=>p.n==='3'),"Bạn thân muốn mượn mật khẩu tài khoản của em, em nên","Không cho mượn, hướng dẫn bạn tạo tài khoản riêng|Cho mượn ngay|Cho mượn rồi đổi lại sau một tháng");
themTN(P.findIndex(p=>p.n==='3'),"Khi bị bạn nhắn tin đe doạ trên mạng, em nên","Lưu lại tin nhắn và nói với thầy cô, cha mẹ|Nhắn lại lời đe doạ|Giấu kín một mình");
gonCau(null,["Nhớ lại Minh đã làm gì và bỏ qua điều gì.", "Xem lại các nhóm nguy cơ, chọn một chuyện gần gũi.", "Ai viết thông tin đó? Có ai kiểm tra chưa?", "Nghĩ về độ dài, loại kí tự và độ khó đoán.", "Thông tin nào của em không nên cho người lạ biết?", "Chọn trong năm quy tắc và nêu việc làm cụ thể."]);
