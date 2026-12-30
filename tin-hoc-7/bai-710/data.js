const BAI_HOC={"khoi": 7, "so": 10, "ten": "Hoàn thiện bảng tính", "khoa": "tin7-bai10-v5", "muctieu": ["Kẻ viền, quản lí trang tính.", "Đặt thông số và in được bảng tính."]};
const c=(t,q,o,a,h,ok)=>({k:'c',t,q,o,a:[].concat(a),h,ok});
const m=(t,q,cols,r,h,ok)=>({k:'m',t,q,cols,r,h,ok});
const f=(t,q,mau,tu)=>({k:'f',t,q,mau,tu});
const L='Phân biệt: vật em cầm, ký hiệu em thấy, điều em hiểu ra.',NHIN='Nhìn kỹ đồ vật đi cùng con số rồi chọn lại.',D='Chính xác! Con số đã cho em biết thêm một điều.';
const so=(t,o)=>c(t,'<span class="big">39</span> nghĩa là gì?',o,0,NHIN,D);
const DS=['Đúng','Sai'];
const H=t=>`<h3 class="muccon">${t}</h3>`,TTDL=['Thông tin','Dữ liệu'];
const bang=[['Hà Nội','43,8 11,2 73,2 39,0 157,2 200,7 438,6 298,3 248,3 177,1 23,8 65,9'],['Huế','201,0 126,6 34,1 119,2 127,9 134,2 258,7 78,2 216,6 325,9 484,5 560,5'],['Đà Nẵng','78,9 36,1 24,5 89,5 40,9 92,2 216,3 117,1 168,8 308,5 518,6 163,5']];
const C=(t,q,o,k=1)=>c(t,q,o.split('|'),k>1?[...Array(k).keys()]:0,''),M=(t,q,cols,d)=>m(t,q,[cols.split('|')],d.split(';').map(x=>x.split('=')),''),F=q=>f('Chia sẻ ý kiến',q),K=s=>canh(s.split(';').map(x=>x.split('~'))),S=(n,t,b,g)=>({n,t,b,chot:g.split('|')});
const B=s=>'<div class="kv cuon"><table>'+s.split(';').map((r,i)=>'<tr>'+r.split('|').map(x=>i?`<td>${x}</td>`:`<th>${x}</th>`).join('')+'</tr>').join('')+'</table></div>',O=(t,q,o)=>({k:'o',t,q,o:o.split('|')});
const P=[S('1','Khởi động',[K('🖥️~Màn hình có đường lưới;🖨️~In ra giấy;📄~Mất hết đường kẻ;😕~Khó đọc'),C('Quan sát','Đường lưới xám trên màn hình khi in mặc định','Không được in|Được in đậm'),C('Cách khắc phục','Để giấy in có đường kẻ, em cần','Kẻ viền cho bảng|Phóng to màn hình|Đổi tên tệp'),F('Theo em vì sao tờ giấy không có đường kẻ?')],'Đường lưới trên màn hình chỉ để dễ nhìn khi làm việc.|Muốn in ra có đường kẻ phải kẻ viền.'),
S('2.1','Kẻ viền và trang tính',[C('Nút viền','Nút kẻ viền (Borders) nằm ở thẻ','Home|Review|Data'),M('Trang tính','','New sheet|Rename|Move or Copy|Delete','Thêm trang mới=New sheet;Đổi tên=Rename;Sao chép trang=Move or Copy;Xoá trang=Delete'),C('Mở lệnh','Các lệnh về trang tính hiện ra khi','Nháy chuột phải vào tên trang|Nhấn Ctrl + P|Nháy ô A1'),C('Xoá trang','Trước khi xoá trang tính, em nên','Kiểm tra vì dữ liệu sẽ mất|Cứ xoá ngay'),C('Tên trang','Tên trang nào rõ nghĩa nhất?','DiemHK1|Sheet1|abc')],'Kẻ viền, khung giúp bảng in ra rõ ràng.|Một tệp bảng tính có thể có nhiều trang tính; ta có thể thêm, đổi tên, sao chép, di chuyển, xoá.'),
S('2.2','In bảng tính',[O('Quy trình in','Xếp đúng các bước.','Mở File|Chọn Print|Đặt thông số|Xem trước|Nhấn nút Print'),M('Thông số','','Orientation|Paper size|Margins|Copies','Giấy dọc hay ngang=Orientation;Khổ A4=Paper size;Lề trang=Margins;Số bản in=Copies'),C('Bảng rộng','Bảng có nhiều cột nên in','Ngang|Dọc'),C('Xem trước','Xem trước khi in giúp','Phát hiện lỗi, tiết kiệm giấy|In nhanh gấp đôi'),C('Phím tắt','Mở lệnh in bằng','Ctrl + P|Ctrl + S|Ctrl + N')],'File → Print, chọn hướng giấy, khổ giấy, lề, số bản rồi xem trước.|Chỉ in khi bản xem trước đã đúng.'),
S('3','Luyện tập',[M('Đúng hay sai?','','Đúng|Sai','Đường lưới luôn được in=Sai;Một tệp có nhiều trang tính=Đúng;Sao chép trang làm mất trang gốc=Sai'),C('Hoàn thiện','Sản phẩm đạt yêu cầu khi (chọn nhiều)','Số liệu đúng|Định dạng rõ|Có đường viền|Tên trang để trống',3)],'Số liệu đúng, trình bày rõ, có viền.'),
S('4','Vận dụng',[C('Tiết kiệm','Cách in tiết kiệm giấy là','Xem trước và chỉnh cho vừa trang|In thử nhiều lần'),f('Ứng dụng','Em sẽ dùng bảng tính để làm và in loại bảng nào cho lớp?')],'Bảng tính giúp tính, trình bày và in dữ liệu cho công việc thực tế.')];
hoanThien();
// Chốt kiến thức viết đầy đủ
P[0].chot[0]="Đường lưới mờ trên màn hình chỉ giúp em dễ làm việc, mặc định không xuất hiện khi in.";
P[0].chot[1]="Nếu muốn bản in có đường kẻ, em phải kẻ viền cho vùng dữ liệu trước khi in.";
P[1].chot[0]="Kẻ viền và đóng khung đúng chỗ giúp bảng in ra rõ ràng, dễ theo dõi từng hàng, từng cột.";
P[2].chot[1]="Em chỉ bấm in khi bản xem trước đã đúng ý, như vậy sẽ không lãng phí giấy mực.";
P[3].chot[0]="Một bảng tính hoàn chỉnh cần số liệu đúng, trình bày rõ ràng và có đường viền khi in.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Trên màn hình, bảng của em có đường lưới rất rõ. Nhưng khi in ra giấy để dán lên bảng lớp thì các đường kẻ biến mất.";
