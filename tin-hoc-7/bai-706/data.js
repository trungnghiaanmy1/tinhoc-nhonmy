const BAI_HOC={"khoi": 7, "so": 6, "ten": "Làm quen với phần mềm bảng tính", "khoa": "tin7-bai06-v5", "muctieu": ["Nhận biết trang tính, ô, vùng.", "Nhập, sửa, định dạng dữ liệu đơn giản."]};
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
const P=[S('1','Khởi động',[K('🌳~Lớp 7A trồng cây;📝~Ghi số cây từng tổ trên giấy;➕~Cộng tay, sai phải tẩy;❓~Có cách nào hay hơn?'),O('Kế hoạch của lớp trưởng','Xếp các việc cần làm theo thứ tự hợp lí.','Thu số liệu các tổ|Lập bảng và nhập số liệu|Tính tổng|Báo cáo cô giáo'),F('Ghi số liệu trên giấy bất tiện ở điểm nào?')],'Khi có nhiều số liệu cần ghi và tính, ghi tay mất thời gian và dễ sai.|Phần mềm bảng tính giúp ta ghi, trình bày và tính toán dữ liệu dạng bảng.'),
S('2.1','Màn hình bảng tính',[B('|A|B|C;1|Tổ|Số cây|;2|1|12|;3|2|15|'),C('Phần mềm','Đâu là phần mềm bảng tính?','Excel|Paint|Word'),C('Cột và hàng','Trong trang tính, cột được đặt tên bằng','Chữ cái|Số|Màu'),M('Gọi tên','','Cột|Hàng|Ô','Chữ B ở phía trên=Cột;Số 3 ở bên trái=Hàng;B3=Ô'),C('Đọc ô','Ở bảng trên, ô B3 chứa','15|12|2'),C('Địa chỉ','Ô giao của cột C và hàng 5 có địa chỉ','C5|5C|C:5'),C('Vùng','Vùng từ ô A1 đến ô B3 được viết là','A1:B3|A1-B3|B3+A1'),C('Đếm ô','Vùng A1:B3 gồm mấy ô?','6|5|3')],'Trang tính gồm các hàng đánh số 1, 2, 3… và các cột đặt tên A, B, C… Chỗ giao nhau của một cột và một hàng gọi là ô.|Địa chỉ ô ghép từ tên cột và tên hàng, ví dụ B3. Ô đang chọn gọi là ô hiện thời.|Một nhóm ô liền nhau thành hình chữ nhật gọi là vùng, viết bằng ô góc trên trái, dấu hai chấm, ô góc dưới phải.'),
S('2.2','Nhập và định dạng dữ liệu',[K('🖱️~Chọn ô;⌨️~Gõ dữ liệu;↩️~Nhấn Enter'),O('Cách nhập','Xếp đúng thao tác nhập dữ liệu vào một ô.','Nháy chọn ô|Gõ dữ liệu|Nhấn Enter'),M('Tự căn lề','Máy tự căn thế nào?','Căn trái|Căn phải','Chữ Tổ Một=Căn trái;Số 125=Căn phải;Ngày 20/11/2026=Căn phải'),C('Sửa ô','Muốn sửa một phần nội dung trong ô, em','Nháy đúp vào ô|Đóng tệp|Xoá cả trang'),C('Định dạng','Lệnh định dạng phông chữ, căn lề nằm ở thẻ','Home|Insert|View')],'Muốn nhập dữ liệu: chọn ô, gõ nội dung rồi nhấn Enter.|Văn bản tự căn trái; số và ngày tháng tự căn phải. Nhờ đó ta dễ phát hiện số bị nhập thành chữ.|Dùng nhóm lệnh Font và Alignment trong thẻ Home để định dạng.'),
S('3','Luyện tập',[C('Đổi tên','Đổi tên trang tính bằng cách','Nháy đúp vào tên trang tính|Gõ vào ô A1|Nhấn phím cách'),M('Phím tắt','','Ctrl + S|Delete|Ctrl + Z','Lưu tệp=Ctrl + S;Xoá nhanh nội dung ô=Delete;Hoàn tác=Ctrl + Z')],'Lưu tệp thường xuyên bằng Ctrl + S.'),
S('4','Vận dụng',[C('Tìm lỗi','Số 25 trong ô lại nằm sát lề trái. Có thể do','Ô đang lưu nó dạng văn bản|Máy hỏng|Số quá nhỏ'),f('Bảng của em','Em muốn lập bảng theo dõi việc gì? Nêu tên 3 cột.')],'Bảng tính dùng cho nhiều việc: điểm số, chi tiêu, lịch trực.')];
hoanThien();
// Chốt kiến thức viết đầy đủ
P[2].chot[0]="Muốn nhập dữ liệu, em chọn một ô, gõ nội dung vào rồi nhấn Enter để hoàn tất.";
P[2].chot[2]="Các lệnh chỉnh phông chữ, màu sắc và căn lề nằm trong nhóm Font và Alignment của thẻ Home.";
P[3].chot[0]="Em nên nhấn Ctrl + S thường xuyên để lưu tệp, phòng khi mất điện hoặc máy bị lỗi.";
P[4].chot[0]="Bảng tính giúp ích cho nhiều việc hằng ngày như theo dõi điểm số, chi tiêu hay lịch trực.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Lớp 7A tham gia trồng cây. Lớp trưởng ghi số cây từng tổ ra giấy, cộng tay, sai lại tẩy xoá. Có công cụ nào đỡ vất vả hơn?";
