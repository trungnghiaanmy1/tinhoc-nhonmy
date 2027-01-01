const BAI_HOC={"khoi": 6, "so": 12, "ten": "Trình bày thông tin ở dạng bảng", "khoa": "tin6-bai12-v5", "muctieu": ["Trình bày được thông tin ở dạng bảng.", "Tạo và chỉnh sửa được bảng."]};
const c=(t,q,o,a,h,ok)=>({k:'c',t,q,o,a:[].concat(a),h,ok});
const m=(t,q,cols,r,h,ok)=>({k:'m',t,q,cols,r,h,ok});
const f=(t,q,mau,tu)=>({k:'f',t,q,mau,tu});
const L='Phân biệt: vật em cầm, ký hiệu em thấy, điều em hiểu ra.',NHIN='Nhìn kỹ đồ vật đi cùng con số rồi chọn lại.',D='Chính xác! Con số đã cho em biết thêm một điều.';
const so=(t,o)=>c(t,'<span class="big">39</span> nghĩa là gì?',o,0,NHIN,D);
const DS=['Đúng','Sai'];
const H=t=>`<h3 class="muccon">${t}</h3>`,TTDL=['Thông tin','Dữ liệu'];
const bang=[['Hà Nội','43,8 11,2 73,2 39,0 157,2 200,7 438,6 298,3 248,3 177,1 23,8 65,9'],['Huế','201,0 126,6 34,1 119,2 127,9 134,2 258,7 78,2 216,6 325,9 484,5 560,5'],['Đà Nẵng','78,9 36,1 24,5 89,5 40,9 92,2 216,3 117,1 168,8 308,5 518,6 163,5']];
const C=(t,q,o,k=1)=>c(t,q,o.split('|'),k>1?[...Array(k).keys()]:0,''),M=(t,q,cols,d)=>m(t,q,[cols.split('|')],d.split(';').map(x=>x.split('=')),''),F=q=>f('Chia sẻ ý kiến',q),K=s=>canh(s.split(';').map(x=>x.split('~'))),S=(n,t,b,g)=>({n,t,b,chot:g.split('|')});
const P=[S('1','Khởi động',[K('📜~Danh sách dài;▦~Cùng nội dung dạng bảng'),F('Em chọn cách liệt kê hay bảng cho danh sách lớp? Vì sao?')],'Bảng giúp trình bày gọn, khoa học.'),
S('2.1','Thông tin dạng bảng',['<div class="kv cuon"><table><tr><th>Trò chơi</th><th>Nam</th><th>Nữ</th><th>Cả lớp</th></tr><tr><th>Kéo co</th><td>19</td><td>16</td><td>35</td></tr><tr><th>Lò cò tiếp sức</th><td>16</td><td>18</td><td>34</td></tr></table></div>',C('Đọc bảng','Cả lớp thích trò nào nhất?','Kéo co|Lò cò tiếp sức'),C('Kích thước','Bảng trên có','4 cột, 3 hàng|3 cột, 4 hàng|2 cột, 2 hàng'),C('Ưu điểm','Bảng giúp em (chọn nhiều)','Tìm kiếm dễ|So sánh nhanh|Tổng hợp thông tin|Tự sửa lỗi chính tả',3)],'Bảng trình bày thông tin cô đọng; dễ tìm kiếm, so sánh, tổng hợp.'),
S('2.2','Tạo bảng',[K('➕~Insert;▦~Table;🖱️~Kéo chọn ô'),C('Lệnh tạo','Tạo bảng bằng','Insert → Table|Home → Find|File → Print')],'Insert → Table: chọn số cột, số hàng.|Ô có thể chứa văn bản, hình ảnh.'),
S('2.3','Định dạng bảng',[K('➕~Chèn;❌~Xoá;🔗~Gộp;✂️~Tách'),M('Lệnh','','Merge Cells|Split Cells|Delete Rows|Insert Above','Gộp ô=Merge Cells;Tách ô=Split Cells;Xoá hàng=Delete Rows;Chèn hàng phía trên=Insert Above')],'Dùng thẻ Layout để thêm, xoá, gộp, tách, căn lề ô.'),
S('2.4','Thực hành danh sách lớp',[K('▦~4 cột 4 hàng;🔗~Gộp 4 ô;👩‍🏫~Giáo viên'),C('Ảnh bạn bè','Khi đưa ảnh bạn vào bảng, em phải','Được bạn đồng ý|Cứ đưa vào|Đăng lên mạng trước')],'Chỉ dùng ảnh khi được đồng ý.'),
S('3','Luyện tập',[C('Thêm cột','Thêm cột “Tổng số” bên phải cột cuối dùng','Insert Right|Insert Left|Delete Columns')],'Chọn đúng vị trí trước khi chèn.'),
S('4','Vận dụng',[C('AI lập bảng','AI lập bảng giúp em, cần kiểm tra (chọn nhiều)','Số liệu|Đủ hàng, cột|Màu áo của em',2),f('Thời khoá biểu','Nội dung nào trong sổ lưu niệm nên trình bày dạng bảng?')],'Bảng giúp so sánh, tra cứu.')];
hoanThien();
bo(`1 O Xếp các bước lập bảng danh sách.|Xác định các cột|Tạo bảng|Nhập dữ liệu|Kiểm tra lại
2.1 C Thông tin nào hợp trình bày dạng bảng?|Thời khoá biểu|Một bài thơ|Một lá thư
2.2 C Bảng 3 cột, 4 hàng có số ô là|12|7|34
2.3 C Chọn nhiều ô rồi Merge Cells sẽ|gộp thành một ô|tách ra|xoá bảng
3 M Muốn làm gì thì dùng lệnh nào?|Bỏ một cột thừa=Delete Columns|Thêm hàng dưới cùng=Insert Below|Chia ô làm hai=Split Cells`);
// Chốt kiến thức viết đầy đủ
P[0].chot[0]="Trình bày thông tin dạng bảng giúp nội dung gọn gàng, khoa học và người đọc nhìn là hiểu.";
P[2].chot[0]="Muốn tạo bảng, em chọn Insert → Table rồi kéo chuột để chọn số cột và số hàng cần dùng.";
P[2].chot[1]="Trong mỗi ô của bảng, em có thể gõ chữ, nhập số hoặc chèn hình ảnh tuỳ theo nội dung.";
P[3].chot[0]="Khi đang chọn bảng, thẻ Layout cho phép thêm, xoá, gộp, tách và căn lề các ô theo ý em.";
P[4].chot[0]="Em chỉ đưa ảnh của bạn vào sản phẩm khi bạn đã đồng ý, đó là cách tôn trọng quyền riêng tư.";
P[5].chot[0]="Trước khi chèn hàng hoặc cột, em đặt con trỏ đúng ô và chọn đúng hướng cần thêm vào.";
P[6].chot[0]="Bảng giúp ta so sánh các số liệu và tra cứu thông tin nhanh hơn nhiều so với viết thành đoạn dài.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Lớp trưởng ghi thông tin của hơn ba mươi bạn thành một đoạn dài. Cô hỏi ngày sinh của một bạn, lớp trưởng dò mãi chưa ra.";
themTL(1,"Khi nào nên trình bày thông tin dưới dạng bảng? Cho ví dụ.");
themTL(2,"Nêu cách tạo một bảng gồm 4 cột, 5 hàng.");
themTL(3,"Vì sao nên định dạng hàng tiêu đề khác các hàng còn lại?");
themTL(5,"Bảng thiếu một cột, em làm thế nào?");
(P[3].h=P[3].h||[]).push('b12');
P[4].th={"b": ["Mở Word, chọn Insert → Table, tạo bảng 4 cột, 4 hàng", "Chọn 4 ô góc trên trái, vào Layout → Merge Cells", "Kéo đường biên để chỉnh độ rộng cột, độ cao hàng", "Nhập ảnh, họ tên, ngày sinh vào từng ô", "Lưu tệp"], "d": "Tạo bảng danh sách thành viên tổ em kèm giáo viên chủ nhiệm, có gộp ô.", "h": true};
themTL(4,"Bảng của em có mấy cột, mấy hàng?");
themTL(4,"Lệnh nào gộp ô?");
themTL(4,"Muốn thêm một hàng em làm thế nào?");
themTL(4,"Trình bày bằng bảng có lợi gì?");
P[1].chot=P[1].kt=["Bảng trình bày thông tin cô đọng, thường dùng ghi dữ liệu thống kê, khảo sát.", "Từ bảng, em dễ tìm kiếm, so sánh, tổng hợp."];
P[2].chot=P[2].kt=["Insert → Table rồi kéo chuột chọn số cột, số hàng (tối đa 10 cột, 8 hàng).", "Bảng lớn hơn: Insert → Table → Insert Table rồi nhập số cột, số hàng.", "Ô có thể chứa chữ, số, hình ảnh."];
P[3].chot=P[3].kt=["Đặt con trỏ trong bảng, chọn thẻ Layout (nhóm Table Tools).", "Thêm, xoá hàng cột; gộp, tách ô; chỉnh kích thước; căn lề trong ô."];
P[4].chot=P[4].kt=["Tạo bảng danh sách gồm họ tên, ngày sinh, ảnh của giáo viên chủ nhiệm và các bạn.", "Gộp 4 ô làm ô lớn cho giáo viên; kéo đường biên để chỉnh kích thước."];
themTN(P.findIndex(p=>p.n==='3'),"Kéo thả chuột ở Insert → Table tạo được tối đa","10 cột, 8 hàng|8 cột, 10 hàng|10 cột, 10 hàng");
gonCau(["0.1", "4.2", "4.3", "4.4", "4.5", "6.1", "1.1", "1.3", "2.1", "3.1", "3.2", "4.1", "5.0", "5.1", "5.3"],["Thử tìm ngày sinh của một bạn theo mỗi cách.", "Đếm theo chiều dọc và chiều ngang.", "Xem nhóm Merge trên thẻ Layout.", "Xem nhóm Rows & Columns: thêm ở trên hay dưới?", "Nghĩ đến việc tìm kiếm và so sánh.", "Phần nào có nhiều mục giống nhau lặp lại?"]);
