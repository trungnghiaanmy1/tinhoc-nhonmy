const BAI_HOC={"khoi": 6, "so": 14, "ten": "Hoàn thiện sổ lưu niệm", "khoa": "tin6-bai14-v5", "muctieu": ["Ghép được các nội dung đã có.", "Bổ sung nội dung, tạo trang bìa và trình bày sản phẩm."]};
const c=(t,q,o,a,h,ok)=>({k:'c',t,q,o,a:[].concat(a),h,ok});
const m=(t,q,cols,r,h,ok)=>({k:'m',t,q,cols,r,h,ok});
const f=(t,q,mau,tu)=>({k:'f',t,q,mau,tu});
const L='Phân biệt: vật em cầm, ký hiệu em thấy, điều em hiểu ra.',NHIN='Nhìn kỹ đồ vật đi cùng con số rồi chọn lại.',D='Chính xác! Con số đã cho em biết thêm một điều.';
const so=(t,o)=>c(t,'<span class="big">39</span> nghĩa là gì?',o,0,NHIN,D);
const DS=['Đúng','Sai'];
const H=t=>`<h3 class="muccon">${t}</h3>`,TTDL=['Thông tin','Dữ liệu'];
const bang=[['Hà Nội','43,8 11,2 73,2 39,0 157,2 200,7 438,6 298,3 248,3 177,1 23,8 65,9'],['Huế','201,0 126,6 34,1 119,2 127,9 134,2 258,7 78,2 216,6 325,9 484,5 560,5'],['Đà Nẵng','78,9 36,1 24,5 89,5 40,9 92,2 216,3 117,1 168,8 308,5 518,6 163,5']];
const C=(t,q,o,k=1)=>c(t,q,o.split('|'),k>1?[...Array(k).keys()]:0,''),M=(t,q,cols,d)=>m(t,q,[cols.split('|')],d.split(';').map(x=>x.split('=')),''),F=q=>f('Chia sẻ ý kiến',q),K=s=>canh(s.split(';').map(x=>x.split('~'))),S=(n,t,b,g)=>({n,t,b,chot:g.split('|')});
const P=[S('1','Khởi động',[K('🧠~Sơ đồ;📝~Cảm nghĩ;▦~Danh sách;📔~Sổ'),F('Nhóm em đã có sản phẩm nào và ai phụ trách việc gì?')],'Sổ lưu niệm được ghép từ các sản phẩm đã làm.'),
S('2.1','Tập hợp nội dung',[K('📄📄📄~Nhiều tệp;📥~Text from File;📔~Một tệp'),C('Ghép tệp','Lệnh ghép nội dung tệp khác vào là','Insert → Object → Text from File|File → Print|Home → Replace')],'Ghép tệp nhanh hơn gõ lại hay chép từng đoạn.'),
S('2.2','Bổ sung nội dung',[K('👨‍👩‍👧~Thành viên;👩‍🏫~Giáo viên;🎉~Hoạt động;💌~Cảm nghĩ'),C('Đủ phần','Sổ cần những phần nào? (chọn nhiều)','Giới thiệu thành viên|Giáo viên|Hoạt động, sự kiện|Quảng cáo',3),M('Công cụ','','Chèn hình|Chèn bảng|Find and Replace','Thêm ảnh lớp=Chèn hình;Lập danh sách=Chèn bảng;Sửa một từ lặp lại=Find and Replace')],'Dùng định dạng, hình, bảng, tìm và thay thế để hoàn thiện.'),
S('2.3','Tạo trang bìa',[K('➕~Insert;📕~Cover Page;🖼️~Thay hình'),C('Lệnh','Tạo trang bìa bằng','Insert → Cover Page|Insert → Table|File → New')],'Trang bìa thể hiện nội dung cuốn sổ.'),
S('3','Hoàn thiện và báo cáo',[M('Điểm chấm','Theo phiếu đánh giá.','4 điểm|3 điểm|2 điểm|1 điểm','Đủ nội dung=4 điểm;Trình bày, định dạng=3 điểm;Hợp tác=2 điểm;Thuyết trình=1 điểm'),f('Giới thiệu','Vì sao nhóm em đưa nội dung này vào sổ?')],'Cả lớp góp ý, thống nhất bản chung.'),
S('4','Vận dụng',[C('Chia sẻ','Chia sẻ sổ lưu niệm thế nào cho an toàn?','Chỉ gửi cho lớp, thầy cô, phụ huynh|Đăng công khai|Kèm địa chỉ, ngày sinh'),C('Ảnh và AI','Đưa ảnh bạn vào công cụ AI khi','Được bạn và người lớn đồng ý|Lúc nào cũng được|Bạn không biết')],'Tôn trọng thông tin cá nhân của người khác.')];
hoanThien();
bo(`1 O Xếp quy trình làm sổ lưu niệm.|Lên ý tưởng|Thu thập nội dung|Ghép và định dạng|Trình bày trước lớp
2.1 C Trước khi ghép, các tệp nên|đặt tên rõ ràng, cùng thư mục|nằm rải rác|bị xoá
2.2 X Ảnh trong sổ nên (chọn nhiều)|Rõ nét|Được bạn đồng ý|!Che kín chữ
2.3 X Trang bìa nên có (chọn nhiều)|Tên sổ|Tên lớp, năm học|!Mật khẩu email
3 C Nhận góp ý của nhóm bạn, em nên|lắng nghe và chỉnh sửa|bỏ qua hết|giận bạn
4 C Gửi sổ bản mềm cho cả lớp nên dùng|thư điện tử của lớp|trang công khai lạ|tin rác`);
// Chốt kiến thức viết đầy đủ
P[0].chot[0]="Sổ lưu niệm của lớp được ghép từ những sản phẩm mà các nhóm đã làm ở các bài trước.";
P[1].chot[0]="Dùng lệnh ghép nội dung từ tệp khác sẽ nhanh hơn và ít sai hơn so với gõ lại từng đoạn.";
P[2].chot[0]="Để cuốn sổ hoàn chỉnh, em vận dụng định dạng, chèn hình, lập bảng và công cụ tìm, thay thế.";
P[3].chot[0]="Trang bìa là phần người đọc thấy đầu tiên, cần cho biết cuốn sổ nói về điều gì, của lớp nào.";
P[4].chot[0]="Cả lớp cùng xem, góp ý và chỉnh sửa để thống nhất một bản sổ lưu niệm chung.";
P[5].chot[0]="Khi làm và chia sẻ sản phẩm, em phải giữ gìn thông tin cá nhân của thầy cô và bạn bè.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Nhóm em đã có sơ đồ, bài cảm nghĩ và danh sách lớp, nhưng mỗi thứ nằm một tệp riêng. Làm sao ghép thành một cuốn sổ hoàn chỉnh?";
themTL(1,"Nhóm em sẽ chọn những nội dung nào cho sổ lưu niệm? Vì sao?");
themTL(2,"Khi đưa ảnh bạn bè vào sổ, em cần lưu ý gì?");
themTL(3,"Trang bìa nên có những thông tin gì?");
(P[3].h=P[3].h||[]).push('b14');
P[4].th={"b": ["Tạo tệp Soluuniem.docx", "Insert → Object → Text from File để gộp các tệp đã làm", "Bổ sung nội dung, ảnh, bảng", " định dạng chữ và trang", "Insert → Cover Page, chọn mẫu bìa, sửa nội dung", "Lưu tệp và trình bày trước lớp"], "d": "Nhóm 3–5 em hoàn thiện sổ lưu niệm của lớp có trang bìa, danh sách và bài cảm nghĩ.", "h": false};
themTL(4,"Lệnh nào gộp nội dung từ tệp khác?");
themTL(4,"Lệnh tạo trang bìa nằm ở thẻ nào?");
themTL(4,"Nhóm em đã phân công thế nào?");
themTL(4,"Em thích nhất trang nào trong sổ? Vì sao?");
P[1].chot=P[1].kt=["Gộp các tệp đã làm vào Soluuniem.docx: Insert → Object → Text from File."];
P[2].chot=P[2].kt=["Rà soát theo sơ đồ tư duy ở Bài 10, phân công bổ sung thông tin, hình ảnh.", "Định dạng chữ, đoạn, trang; chèn ảnh, bảng; dùng Tìm kiếm và Thay thế khi cần."];
P[3].chot=P[3].kt=["Insert → Cover Page, chọn mẫu, sửa nội dung và thay hình.", "Chia sẻ sản phẩm với cả lớp để góp ý, hoàn thiện."];
gonCau(["0.1", "2.4", "4.3", "4.4", "4.5", "4.6", "0.2", "1.1", "2.1", "2.2", "3.1", "3.2", "4.0", "5.0", "5.1"],["Liệt kê tệp đã làm ở Bài 10, 11, 12 và người làm.", "Người trong ảnh có quyền gì?", "Lệnh này nằm ở thẻ Insert, nhóm Text.", "Xem lại hình hướng dẫn tạo bìa.", "Kể từng bạn và việc bạn ấy nhận.", "Chọn một trang và nói điều nó gợi cho em."]);
