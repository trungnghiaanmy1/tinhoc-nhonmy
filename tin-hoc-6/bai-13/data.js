const BAI_HOC={"khoi": 6, "so": 13, "ten": "Tìm kiếm và thay thế", "khoa": "tin6-bai13-v5", "muctieu": ["Biết lợi ích của tìm kiếm và thay thế.", "Thực hiện được tìm kiếm, thay thế."]};
const c=(t,q,o,a,h,ok)=>({k:'c',t,q,o,a:[].concat(a),h,ok});
const m=(t,q,cols,r,h,ok)=>({k:'m',t,q,cols,r,h,ok});
const f=(t,q,mau,tu)=>({k:'f',t,q,mau,tu});
const L='Phân biệt: vật em cầm, ký hiệu em thấy, điều em hiểu ra.',NHIN='Nhìn kỹ đồ vật đi cùng con số rồi chọn lại.',D='Chính xác! Con số đã cho em biết thêm một điều.';
const so=(t,o)=>c(t,'<span class="big">39</span> nghĩa là gì?',o,0,NHIN,D);
const DS=['Đúng','Sai'];
const H=t=>`<h3 class="muccon">${t}</h3>`,TTDL=['Thông tin','Dữ liệu'];
const bang=[['Hà Nội','43,8 11,2 73,2 39,0 157,2 200,7 438,6 298,3 248,3 177,1 23,8 65,9'],['Huế','201,0 126,6 34,1 119,2 127,9 134,2 258,7 78,2 216,6 325,9 484,5 560,5'],['Đà Nẵng','78,9 36,1 24,5 89,5 40,9 92,2 216,3 117,1 168,8 308,5 518,6 163,5']];
const C=(t,q,o,k=1)=>c(t,q,o.split('|'),k>1?[...Array(k).keys()]:0,''),M=(t,q,cols,d)=>m(t,q,[cols.split('|')],d.split(';').map(x=>x.split('=')),''),F=q=>f('Chia sẻ ý kiến',q),K=s=>canh(s.split(';').map(x=>x.split('~'))),S=(n,t,b,g)=>({n,t,b,chot:g.split('|')});
const P=[S('1','Khởi động',[K('🍉~Kem dưa hấu;➡️~An muốn đổi;🥭~Kem xoài'),F('Em sẽ đổi công thức thành kem xoài bằng cách nào?')],'Có thể sửa tay hoặc dùng công cụ.'),
S('2.1','Tại sao phải tìm và thay thế?',['<div class="kv">🍧 <b>Kem sữa chua dưa hấu</b><br>Nguyên liệu: dưa hấu, sữa chua.<br>Bước 1: cắt dưa hấu. Bước 2: xay dưa hấu với sữa chua.</div>',C('Đếm','“dưa hấu” xuất hiện mấy lần trong khung trên?','4|2|3'),C('Sửa tay','Sửa tay tài liệu hàng trăm trang dễ gặp (chọn nhiều)','Mất thời gian|Bỏ sót|Tự động chính xác',2)],'Công cụ Find and Replace giúp làm nhanh, chính xác.'),
S('2.2','Thực hành',[K('🔎~Find;🔁~Replace;✅~Kiểm tra lại'),M('Phím tắt','','Ctrl + F|Ctrl + H','Tìm kiếm=Ctrl + F;Thay thế=Ctrl + H'),M('Hộp Replace','','Find what|Replace with','dưa hấu=Find what;xoài=Replace with'),C('Replace All','Replace All sẽ','Thay tất cả các chỗ tìm được|Chỉ thay một chỗ|Xoá cả tệp')],'Home → Find để tìm; Home → Replace để thay.|Replace All thay tất cả, nên kiểm tra lại.'),
S('3','Luyện tập',[M('Thứ tự thay thế','','Bước 1|Bước 2|Bước 3|Bước 4|Bước 5','Nháy thẻ Home=Bước 1;Chọn Replace=Bước 2;Gõ từ cần tìm=Bước 3;Gõ từ thay thế=Bước 4;Nháy nút Replace=Bước 5'),C('Xem kết quả','Muốn xem lần lượt các kết quả tìm được, em','Nháy mũi tên lên, xuống ở khung Navigation|Đóng tệp|In tệp')],'Thực hiện đúng thứ tự.'),
S('4','Vận dụng',[C('AI sửa lỗi','Gợi ý sửa lỗi của AI em nên','Đọc lại rồi mới chấp nhận|Chấp nhận hết|Không bao giờ xem'),f('Sổ lưu niệm','Nêu một trường hợp em cần thay thế từ trong sổ lưu niệm.')],'Đọc kĩ trước khi chấp nhận.')];
hoanThien();
bo(`1 O Xếp các việc khi đổi công thức kem.|Mở tệp|Tìm “dưa hấu”|Thay bằng “xoài”|Đọc kiểm tra lại
2.1 C Công cụ Find giúp em|tìm vị trí từ cần tìm|vẽ hình|in ảnh
2.2 C Chỉ muốn thay một số chỗ, em dùng|Replace từng chỗ|Replace All|Delete
3 M Phím nào cho việc gì?|Ctrl + F=Tìm|Ctrl + H=Thay thế|Ctrl + Z=Hoàn tác
4 C Thay “an” bằng “bình” bằng Replace All có thể|đổi nhầm cả chữ trong từ khác|luôn đúng|không đổi gì`);
// Chốt kiến thức viết đầy đủ
P[0].chot[0]="Muốn đổi một từ trong văn bản, em có thể tự tìm sửa từng chỗ hoặc dùng công cụ có sẵn.";
P[1].chot[0]="Công cụ Find and Replace giúp tìm và thay từ trong cả tài liệu nhanh chóng, hạn chế bỏ sót.";
P[2].chot[0]="Vào Home → Find để tìm một từ, còn Home → Replace để thay từ đó bằng từ khác.";
P[2].chot[1]="Replace All thay mọi chỗ cùng lúc, nên em cần đọc kiểm tra lại để tránh đổi nhầm.";
P[3].chot[0]="Em thực hiện lần lượt từng bước: mở lệnh, gõ từ cần tìm, gõ từ thay thế rồi mới bấm thay.";
P[4].chot[0]="Gợi ý sửa lỗi của máy không phải lúc nào cũng đúng, em hãy đọc kĩ trước khi chấp nhận.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="An đã gõ xong công thức kem dưa hấu rất dài. Đến lúc làm thì nhà chỉ có xoài, mà chữ “dưa hấu” lại xuất hiện ở khắp nơi.";
themTL(1,"Tìm và thay thế giúp em tiết kiệm thời gian ra sao?");
themTL(2,"Khi nào không nên dùng “Thay thế tất cả”?");
themTL(3,"Muốn đổi “lớp 5” thành “lớp 6” trong văn bản dài, em làm thế nào?");
themTL(4,"Nêu một rủi ro khi thay thế tự động và cách khắc phục.");
(P[2].h=P[2].h||[]).push('b13');
P[2].th={"b": ["Mở Word, nhập công thức kem sữa chua dưa hấu, lưu kemsuachua-duahau.docx", "Home → Find, gõ “dưa hấu”, nhấn Enter", "Home → Replace: ô Find what gõ “dưa hấu”, ô Replace with gõ “xoài”", "Bấm Replace (từng từ) hoặc Replace All (tất cả)", "Lưu tên mới kemsuachua-xoai.docx"], "d": "Đổi công thức kem dưa hấu thành kem xoài bằng công cụ Tìm kiếm và Thay thế.", "h": true};
themTL(2,"Lệnh Find dùng để làm gì?");
themTL(2,"Replace và Replace All khác nhau thế nào?");
themTL(2,"Em tìm thấy bao nhiêu cụm từ “dưa hấu”?");
themTL(2,"Khi nào không nên bấm Replace All?");
P[1].chot=P[1].kt=["Với văn bản dài, tự tìm và sửa từng chỗ dễ mất thời gian, bỏ sót.", "Công cụ Tìm kiếm và Thay thế (Find and Replace) làm việc này nhanh, chính xác."];
P[2].chot=P[2].kt=["Tìm: Home → Editing → Find, gõ từ cần tìm, nhấn Enter.", "Thay: Home → Editing → Replace, nhập Find what và Replace with.", "Replace thay từng chỗ; Replace All thay tất cả."];
themTN(P.findIndex(p=>p.n==='3'),"Trong hộp thoại Replace, muốn bỏ qua từ đang được chọn, em bấm","Find Next|Replace|Replace All");
gonCau(["0.1", "2.6", "2.7", "2.8", "2.9", "4.1", "0.2", "1.2", "2.1", "2.2", "2.3", "3.0", "3.1", "3.4", "4.2"],["Có bao nhiêu chỗ cần đổi? Làm sao không sót?", "Tên tiếng Anh của lệnh này nghĩa là gì?", "Chú ý số chỗ được thay sau mỗi lần bấm.", "Nhìn số kết quả ở khung Navigation.", "Có khi nào từ cần tìm nằm trong từ hay cụm khác?", "Nghĩ đến từ viết tắt hoặc tên viết sai."]);
