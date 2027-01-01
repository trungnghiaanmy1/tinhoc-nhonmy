const BAI_HOC={"khoi": 6, "so": 10, "ten": "Sơ đồ tư duy", "khoa": "tin6-bai10-v5", "muctieu": ["Biết sắp xếp ý tưởng bằng sơ đồ tư duy.", "Tạo được sơ đồ tư duy bằng tay và bằng phần mềm."]};
const c=(t,q,o,a,h,ok)=>({k:'c',t,q,o,a:[].concat(a),h,ok});
const m=(t,q,cols,r,h,ok)=>({k:'m',t,q,cols,r,h,ok});
const f=(t,q,mau,tu)=>({k:'f',t,q,mau,tu});
const L='Phân biệt: vật em cầm, ký hiệu em thấy, điều em hiểu ra.',NHIN='Nhìn kỹ đồ vật đi cùng con số rồi chọn lại.',D='Chính xác! Con số đã cho em biết thêm một điều.';
const so=(t,o)=>c(t,'<span class="big">39</span> nghĩa là gì?',o,0,NHIN,D);
const DS=['Đúng','Sai'];
const H=t=>`<h3 class="muccon">${t}</h3>`,TTDL=['Thông tin','Dữ liệu'];
const bang=[['Hà Nội','43,8 11,2 73,2 39,0 157,2 200,7 438,6 298,3 248,3 177,1 23,8 65,9'],['Huế','201,0 126,6 34,1 119,2 127,9 134,2 258,7 78,2 216,6 325,9 484,5 560,5'],['Đà Nẵng','78,9 36,1 24,5 89,5 40,9 92,2 216,3 117,1 168,8 308,5 518,6 163,5']];
const C=(t,q,o,k=1)=>c(t,q,o.split('|'),k>1?[...Array(k).keys()]:0,''),M=(t,q,cols,d)=>m(t,q,[cols.split('|')],d.split(';').map(x=>x.split('=')),''),F=q=>f('Chia sẻ ý kiến',q),K=s=>canh(s.split(';').map(x=>x.split('~'))),S=(n,t,b,g)=>({n,t,b,chot:g.split('|')});
const P=[S('1','Khởi động',[K('👵~50 tuổi;📔~Mở sổ lưu niệm;🥹~Xúc động'),F('Sổ lưu niệm của lớp nên có những gì để sau này em thấy xúc động?')],'Cần sắp xếp thông tin rõ ràng.'),
S('2.1','Sơ đồ tư duy',[K('⭕~Chủ đề chính;🌿~Nhánh;🖼️~Từ khoá, hình'),C('Khái niệm','Sơ đồ tư duy trình bày thông tin bằng gì? (chọn nhiều)','Văn bản|Hình ảnh|Đường nối|Mùi hương',3),C('Lợi ích','Vì sao sơ đồ tư duy dễ nhớ?','Tận dụng khả năng ghi nhận hình ảnh của não|Vì viết thật dài|Vì chỉ dùng một màu')],'Sơ đồ tư duy trình bày thông tin trực quan bằng văn bản, hình ảnh và đường nối.|Giúp ghi nhớ, tổng hợp, phân tích vấn đề.'),
S('2.2','Cách tạo sơ đồ tư duy',[K('✏️~Giấy, bút màu;🎯~Viết ở giữa;🌿~Vẽ nhánh'),M('Thứ tự vẽ','','Bước 1|Bước 2|Bước 3','Viết chủ đề chính ở giữa=Bước 1;Vẽ các chủ đề nhánh=Bước 2;Thêm ý chi tiết=Bước 3'),C('Vẽ tay','Ưu điểm của vẽ tay là gì?','Làm ở đâu cũng được, thể hiện phong cách riêng|Dễ sắp xếp, thêm bớt|Dễ đưa vào bài trình chiếu|Dễ gửi đi xa')],'Chủ đề chính ở giữa → chủ đề nhánh → ý chi tiết bằng từ khoá, hình ảnh.'),
S('2.3','Thực hành bằng phần mềm',[K('💻~Mở phần mềm;📄~New;➕~Subtopic;💾~Save'),M('Nút lệnh','','New|Subtopic|Save','Tạo sơ đồ mới=New;Thêm chủ đề con=Subtopic;Lưu sơ đồ=Save')],'Phần mềm giúp tạo nhanh, dễ sửa, dễ chia sẻ.'),
S('3','Luyện tập',[C('Nhánh an toàn','Sơ đồ “An toàn thông tin” gồm những nhánh nào? (chọn nhiều)','Nguy cơ|Quy tắc an toàn|Cách bảo vệ tài khoản|Món ăn',3),C('Chủ đề chính','Chủ đề chính nên đặt ở đâu?','Ở giữa|Góc dưới|Ngoài trang')],'Xác định chủ đề trước khi thêm nhánh.'),
S('4','Vận dụng',[C('AI gợi ý','AI gợi ý các nhánh, em nên','Xem lại, chọn lọc ý đúng và phù hợp|Chép hết|Bỏ hết không đọc'),f('Ôn tập','Em sẽ vẽ sơ đồ tư duy cho môn nào? Nêu 3 nhánh.')],'Sơ đồ tư duy giúp ôn tập hiệu quả.')];
hoanThien();
bo(`1 X Trang sổ lưu niệm dễ xem khi (chọn nhiều)|Có chủ đề rõ|Chia thành nhóm ý|!Viết liền một đoạn
2.1 M Thành phần trong sơ đồ tư duy.|Tên lớp em ở giữa=Chủ đề chính|Thầy cô=Nhánh|Cô chủ nhiệm=Ý chi tiết
2.2 C Trên mỗi nhánh nên viết|từ khoá ngắn gọn|cả đoạn văn|không viết gì
2.3 O Xếp thao tác dùng phần mềm.|Mở phần mềm|Đặt chủ đề chính|Thêm nhánh|Lưu tệp
3 C Muốn thêm ý nhỏ cho một nhánh, em|chọn nhánh đó rồi thêm chủ đề con|tạo tệp mới|xoá nhánh`);
// Chốt kiến thức viết đầy đủ
P[0].chot[0]="Khi có nhiều ý tưởng và thông tin, ta cần sắp xếp rõ ràng thì mới dễ theo dõi và ghi nhớ.";
P[1].chot[1]="Sơ đồ tư duy giúp em nhớ lâu, tổng hợp được các ý chính và nhìn thấy mối liên hệ giữa chúng.";
P[3].chot[0]="Vẽ sơ đồ bằng phần mềm giúp tạo nhanh, thêm bớt nhánh dễ dàng và gửi cho bạn bè thuận tiện.";
P[4].chot[0]="Em nên xác định chủ đề chính trước, rồi mới lần lượt thêm các nhánh và ý chi tiết.";
P[5].chot[0]="Dùng sơ đồ tư duy để hệ thống lại bài học sẽ giúp việc ôn tập nhẹ nhàng và hiệu quả hơn.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Một người 50 tuổi mở cuốn sổ lưu niệm thời đi học và xúc động khi nhớ lại bạn bè. Lớp mình cũng muốn làm một cuốn sổ như thế.";
themTL(1,"Sơ đồ tư duy giúp ích gì so với cách ghi chép thông thường?");
themTL(2,"Nêu các bước vẽ một sơ đồ tư duy.");
themTL(3,"Em sẽ dùng sơ đồ tư duy cho môn học nào? Vì sao?");
themTL(4,"So sánh vẽ sơ đồ trên giấy và bằng phần mềm.");
(P[1].h=P[1].h||[]).push('b10');
P[3].th={"b": ["Mở MindMaple Lite, chọn File → New, chọn mẫu, bấm Create", "Bấm vào khung giữa, nhập tên chủ đề chính", "Chọn chủ đề chính, chọn Insert → Subtopic để thêm nhánh", "Bấm vào nhánh để nhập tên, đổi màu, thêm hình", "Chọn File → Save, lưu tên SoLuuNiem"], "d": "Tạo sơ đồ tư duy “Sổ lưu niệm lớp 6A” có ít nhất 4 nhánh, mỗi nhánh 2 ý.", "h": true};
themTL(3,"Lệnh nào tạo chủ đề nhánh?");
themTL(3,"Muốn tạo nhánh con em phải chọn gì trước?");
themTL(3,"Sơ đồ của em có những nhánh nào?");
themTL(3,"Vẽ trên máy hơn vẽ trên giấy ở điểm nào?");
P[1].chot=P[1].kt=["Sơ đồ tư duy trình bày thông tin trực quan bằng văn bản, hình ảnh và đường nối.", "Nó giúp ghi nhớ, tổng hợp, phân tích vấn đề và sáng tạo."];
P[2].chot=P[2].kt=["Viết chủ đề chính ở giữa → vẽ các chủ đề nhánh → phát triển ý chi tiết bằng từ khoá, hình ảnh → thêm nhánh con khi cần.", "Có thể vẽ trên giấy hoặc bằng phần mềm; nên dùng màu sắc."];
P[3].chot=P[3].kt=["Một số phần mềm: MindMaple Lite, FreeMind, iMindMap.", "Vẽ bằng phần mềm thì nhanh, dễ sửa, dễ chia sẻ và in."];
themTN(P.findIndex(p=>p.n==='3'),"Nhược điểm của vẽ sơ đồ tư duy trên giấy là","Khó sửa, khó mở rộng và chia sẻ|Không dùng được màu|Không thể vẽ khi thiếu máy tính");
gonCau(["0.1", "3.4", "3.5", "3.6", "3.7", "5.1", "1.1", "1.3", "2.1", "2.3", "3.1", "3.2", "4.0", "4.4", "5.0"],["Nhớ về những người, sự việc em muốn lưu giữ.", "Mở thẻ Insert và đọc tên các lệnh.", "Nhánh con phải gắn vào một chỗ nào đó.", "Nhìn các nhánh xuất phát từ khung giữa.", "Thử nghĩ khi em muốn sửa hoặc gửi cho bạn.", "Bắt đầu bằng các ý lớn của môn học em chọn."]);
