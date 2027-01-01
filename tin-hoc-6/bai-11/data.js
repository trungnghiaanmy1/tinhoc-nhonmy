const BAI_HOC={"khoi": 6, "so": 11, "ten": "Định dạng văn bản", "khoa": "tin6-bai11-v5", "muctieu": ["Định dạng được đoạn văn và trang.", "In được văn bản."]};
const c=(t,q,o,a,h,ok)=>({k:'c',t,q,o,a:[].concat(a),h,ok});
const m=(t,q,cols,r,h,ok)=>({k:'m',t,q,cols,r,h,ok});
const f=(t,q,mau,tu)=>({k:'f',t,q,mau,tu});
const L='Phân biệt: vật em cầm, ký hiệu em thấy, điều em hiểu ra.',NHIN='Nhìn kỹ đồ vật đi cùng con số rồi chọn lại.',D='Chính xác! Con số đã cho em biết thêm một điều.';
const so=(t,o)=>c(t,'<span class="big">39</span> nghĩa là gì?',o,0,NHIN,D);
const DS=['Đúng','Sai'];
const H=t=>`<h3 class="muccon">${t}</h3>`,TTDL=['Thông tin','Dữ liệu'];
const bang=[['Hà Nội','43,8 11,2 73,2 39,0 157,2 200,7 438,6 298,3 248,3 177,1 23,8 65,9'],['Huế','201,0 126,6 34,1 119,2 127,9 134,2 258,7 78,2 216,6 325,9 484,5 560,5'],['Đà Nẵng','78,9 36,1 24,5 89,5 40,9 92,2 216,3 117,1 168,8 308,5 518,6 163,5']];
const C=(t,q,o,k=1)=>c(t,q,o.split('|'),k>1?[...Array(k).keys()]:0,''),M=(t,q,cols,d)=>m(t,q,[cols.split('|')],d.split(';').map(x=>x.split('=')),''),F=q=>f('Chia sẻ ý kiến',q),K=s=>canh(s.split(';').map(x=>x.split('~'))),S=(n,t,b,g)=>({n,t,b,chot:g.split('|')});
const P=[S('1','Khởi động',[K('✍️~Viết tay;💻~Làm trên máy;📔~Sổ lưu niệm'),F('Làm sổ lưu niệm, em chọn viết tay hay làm trên máy? Vì sao?')],'Máy tính giúp làm sổ lưu niệm thuận tiện.'),
S('2.1','Phần mềm soạn thảo',[K('📝~Tạo;🎨~Định dạng;💾~Lưu;🖨️~In'),C('Chức năng','Chức năng cơ bản của phần mềm soạn thảo? (chọn nhiều)','Tạo và định dạng|Biên tập|In văn bản|Nấu ăn',3),C('Sản phẩm','Phần mềm soạn thảo KHÔNG phù hợp nhất để làm','Một bộ phim hoạt hình|Báo cáo|Bản tin')],'Chức năng cơ bản: tạo, định dạng, biên tập, lưu trữ, in văn bản.'),
S('2.2','Định dạng và in',[K('⬅️~Căn trái;↔️~Căn giữa;➡️~Căn phải;☰~Đều hai lề'),M('Phím tắt','','Ctrl + L|Ctrl + E|Ctrl + R|Ctrl + J','Căn trái=Ctrl + L;Căn giữa=Ctrl + E;Căn phải=Ctrl + R;Đều hai lề=Ctrl + J'),M('Đoạn hay trang?','','Định dạng đoạn|Định dạng trang','Căn lề=Định dạng đoạn;Khoảng cách dòng=Định dạng đoạn;Hướng trang=Định dạng trang;Khổ giấy=Định dạng trang'),C('In','Tổ hợp phím mở lệnh in là','Ctrl + P|Ctrl + S|Ctrl + C')],'Định dạng đoạn: căn lề, thụt lề, khoảng cách dòng và đoạn.|Định dạng trang: hướng, lề, khổ giấy. In: File → Print.'),
S('2.3','Thực hành',[K('⌨️~Nhập bài;🖼️~Insert Picture;🎨~Căn chỉnh;💾~Lưu'),C('Chèn hình','Chèn hình vào văn bản bằng','Insert → Picture|File → Print|Home → Find')],'Chọn lệnh định dạng phù hợp loại văn bản.'),
S('3','Luyện tập',[C('Hướng trang','Đơn xin nghỉ học nên chọn hướng trang','Đứng (Portrait)|Ngang (Landscape)'),C('Thơ','Bài thơ lục bát trình bày cân đối nên','Căn giữa hoặc thụt lề đều|Căn lề phải|Viết liền một dòng')],'Trình bày đúng thể thức.'),
S('4','Vận dụng',[C('AI và riêng tư','Nhờ AI gợi ý bài cảm nghĩ, em cần (chọn nhiều)','Viết bằng cảm xúc thật, sửa lại|Không đưa thông tin cá nhân cho AI|Nộp nguyên bài AI viết',2),f('Trang sổ','Em sẽ định dạng trang sổ lưu niệm của mình thế nào?')],'Không đưa thông tin cá nhân cho AI.')];
hoanThien();
bo(`2.1 X Đâu là thao tác biên tập văn bản? (chọn nhiều)|Sửa lỗi chính tả|Sao chép đoạn văn|!Tắt máy
2.2 O Xếp các bước in văn bản.|Mở File|Chọn Print|Đặt số bản|Nhấn Print
2.3 C Trước khi định dạng một đoạn, em cần|chọn đoạn đó|đóng tệp|in trước
3 M Trình bày phần nào thế nào?|Tiêu đề bài=Căn giữa|Nội dung đoạn văn=Căn đều hai lề|Chữ kí cuối đơn=Căn phải`);
// Chốt kiến thức viết đầy đủ
P[0].chot[0]="Làm sổ lưu niệm trên máy tính giúp em dễ chỉnh sửa, chèn thêm ảnh và in ra nhiều bản đẹp.";
P[2].chot[0]="Định dạng đoạn văn gồm căn lề, thụt lề dòng đầu và chỉnh khoảng cách giữa các dòng, các đoạn.";
P[2].chot[1]="Định dạng trang là chọn hướng giấy, lề, khổ giấy; khi đã vừa ý thì vào File → Print để in.";
P[3].chot[0]="Mỗi loại văn bản có cách trình bày riêng, nên em cần chọn lệnh định dạng cho đúng với loại đó.";
P[4].chot[0]="Văn bản trình bày đúng thể thức sẽ gọn gàng, dễ đọc và thể hiện sự nghiêm túc của người viết.";
P[5].chot[0]="Khi nhờ AI hỗ trợ viết, em không đưa họ tên, địa chỉ hay chuyện riêng của mình và bạn bè vào.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Lớp quyết định làm sổ lưu niệm. Bạn thì muốn viết tay, bạn lại muốn làm trên máy tính cho đẹp. Em đứng về phía nào?";
themTL(1,"Phần mềm soạn thảo hơn viết tay ở những điểm nào?");
themTL(2,"Vì sao cần xem trước khi in?");
themTL(3,"Em định dạng tiêu đề và nội dung khác nhau thế nào?");
themTL(4,"Trình bày một văn bản đẹp cần chú ý gì?");
(P[2].h=P[2].h||[]).push('b11');
P[3].th={"b": ["Mở Word, nhập nội dung bài viết", "Chọn Insert → Picture để chèn ảnh", "Chọn tiêu đề, ảnh, tên", " ở thẻ Home bấm Căn giữa (Center)", "Chọn các đoạn còn lại, bấm Căn đều hai bên (Justify)", "Page Layout → Orientation → Portrait", " Margins → Normal", "File → Save, lưu tên CamNghiVeBan.docx"], "d": "Soạn một bài khoảng 5 câu “Cảm nghĩ về nhóm bạn thân”, chèn một ảnh, định dạng như hướng dẫn.", "h": true};
themTL(3,"Lệnh chèn ảnh nằm ở thẻ nào?");
themTL(3,"Đoạn văn của em được căn lề kiểu gì? Vì sao?");
themTL(3,"Em chọn hướng trang nào?");
themTL(3,"Vì sao nên xem trước khi in?");
P[1].chot=P[1].kt=["Chức năng cơ bản: tạo và định dạng, biên tập, lưu trữ, in văn bản.", "Chức năng nâng cao: theo dõi thay đổi, lưu trên đám mây, cộng tác."];
P[2].chot=P[2].kt=["Định dạng đoạn (thẻ Home, nhóm Paragraph): căn lề, tăng giảm lề, khoảng cách dòng và đoạn.", "Định dạng trang (Page Layout, nhóm Page Setup): hướng trang, lề trang, khổ giấy (thường A4).", "In: File → Print, xem trước rồi mới in."];
P[3].chot=P[3].kt=["Bài viết mẫu: tiêu đề, ảnh, tên căn giữa; các đoạn còn lại căn đều hai bên.", "Trang đứng (Portrait), lề Normal; lưu tệp CamNghiVeBan.docx."];
themTN(P.findIndex(p=>p.n==='3'),"Các đoạn văn bản được phân cách bởi","Dấu ngắt đoạn khi nhấn Enter|Dấu chấm cuối câu|Dấu cách giữa hai chữ");
gonCau(["0.1", "3.4", "3.5", "3.6", "3.7", "5.1", "1.1", "2.1", "2.2", "2.4", "3.1", "4.0", "4.2", "4.4", "5.0"],["Nghĩ đến việc sửa, in nhiều bản và lưu giữ.", "Tìm thẻ có chữ “chèn” trong tiếng Anh.", "Nhìn hai mép đoạn văn rồi nêu cảm nhận.", "Trang giấy em đang dựng hay đang nằm ngang?", "Điều gì xảy ra nếu in xong mới thấy lỗi?", "Nghĩ đến tiêu đề, ảnh, đoạn văn và lề."]);
