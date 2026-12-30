const BAI_HOC={"khoi": 8, "so": 6, "ten": "Sắp xếp và lọc dữ liệu", "khoa": "tin8-bai06-v5", "muctieu": ["Sắp xếp được dữ liệu theo tiêu chí.", "Lọc được dữ liệu theo điều kiện."]};
const c=(t,q,o,a,h,ok)=>({k:'c',t,q,o,a:[].concat(a),h,ok});
const m=(t,q,cols,r,h,ok)=>({k:'m',t,q,cols,r,h,ok});
const f=(t,q,mau,tu)=>({k:'f',t,q,mau,tu});
const L='Phân biệt: vật em cầm, ký hiệu em thấy, điều em hiểu ra.',NHIN='Nhìn kỹ đồ vật đi cùng con số rồi chọn lại.',D='Chính xác! Con số đã cho em biết thêm một điều.';
const so=(t,o)=>c(t,'<span class="big">39</span> nghĩa là gì?',o,0,NHIN,D);
const DS=['Đúng','Sai'];
const H=t=>`<h3 class="muccon">${t}</h3>`,TTDL=['Thông tin','Dữ liệu'];
const bang=[['Hà Nội','43,8 11,2 73,2 39,0 157,2 200,7 438,6 298,3 248,3 177,1 23,8 65,9'],['Huế','201,0 126,6 34,1 119,2 127,9 134,2 258,7 78,2 216,6 325,9 484,5 560,5'],['Đà Nẵng','78,9 36,1 24,5 89,5 40,9 92,2 216,3 117,1 168,8 308,5 518,6 163,5']];
const C=(t,q,o,k=1)=>c(t,q,o.split('|'),k>1?[...Array(k).keys()]:0,''),M=(t,q,cols,d)=>m(t,q,[cols.split('|')],d.split(';').map(x=>x.split('=')),''),F=q=>f('Chia sẻ ý kiến',q),K=s=>canh(s.split(';').map(x=>x.split('~'))),S=(n,t,b,g)=>({n,t,b,chot:g.split('|')});
const B=s=>'<div class="kv cuon"><table>'+s.split(';').map((r,i)=>'<tr>'+r.split('|').map(x=>i?`<td>${x}</td>`:`<th>${x}</th>`).join('')+'</tr>').join('')+'</table></div>';
const P=[S('1','Khởi động',[K('📋~Phiếu khảo sát;📚~Hàng trăm câu trả lời;🔍~Cần tìm nhanh'),F('Muốn biết lớp nào đọc sách nhiều nhất, em làm thế nào?')],'Dữ liệu cần tổ chức để khai thác.'),
S('2.1','Tổ chức dữ liệu khảo sát',[B('Họ tên|Lớp|Số sách;Minh|8A1|5;Lan|8A8|9;Hà|8A4|3'),C('Hàng và cột','Trong bảng trên, mỗi hàng là','Dữ liệu của một học sinh|Một tiêu chí|Tên bảng'),C('Tiêu đề','Hàng tiêu đề dùng để','Ghi tên từng cột dữ liệu|Trang trí|Tính tổng')],'Mỗi cột một loại thông tin, mỗi hàng một đối tượng, có hàng tiêu đề.'),
S('2.2','Sắp xếp dữ liệu',[K('🔀~Data → Sort;⬆️~Tăng;⬇️~Giảm'),C('Sắp giảm','Sắp Số sách giảm dần ở bảng trên, người đứng đầu là','Lan|Minh|Hà'),M('Lệnh','','A to Z|Z to A|Add Level','Sắp tăng dần=A to Z;Sắp giảm dần=Z to A;Thêm tiêu chí thứ hai=Add Level')],'Data → Sort: chọn cột và thứ tự; Add Level để sắp theo nhiều tiêu chí.'),
S('2.3','Lọc dữ liệu',[K('🔽~Data → Filter;✅~Chọn giá trị;🙈~Ẩn hàng khác'),C('Hàng bị ẩn','Khi lọc, hàng không thoả điều kiện sẽ','Bị ẩn, không bị xoá|Bị xoá|Đổi màu'),C('Lọc','Lọc Số sách lớn hơn 4 ở bảng trên còn (chọn nhiều)','Minh|Lan|Hà',2)],'Data → Filter: chọn giá trị cần hiển thị.'),
S('3','Luyện tập',[C('Chọn công cụ','Chỉ muốn xem học sinh lớp 8A1, em dùng','Lọc|Sắp xếp|In')],'Sắp xếp đổi thứ tự; lọc chỉ hiển thị.'),
S('4','Vận dụng',[C('Lọc số','Muốn lọc các giá trị lớn hơn 5, chọn','Number Filters|Merge Cells|Spelling'),f('Ứng dụng','Nêu một việc ở lớp, trường cần sắp xếp hoặc lọc dữ liệu.')],'Ứng dụng: xếp điểm thi đua, lọc sách thư viện.')];
hoanThien();
bo(`1 O Xếp các bước xử lí khảo sát.|Thu thập phiếu|Nhập vào bảng|Sắp xếp hoặc lọc|Rút ra kết luận
2.1 X Bảng dữ liệu tốt cần (chọn nhiều)|Có hàng tiêu đề|Mỗi cột một loại dữ liệu|!Nhiều ô gộp lộn xộn
2.2 C Sắp tên theo A to Z, đứng đầu là|An|Minh|Hà
3 M Dùng công cụ nào?|Xếp hạng điểm thi đua=Sắp xếp|Chỉ xem sách khoa học=Lọc
4 C Bỏ lọc để xem lại toàn bộ, em|chọn Clear ở Data|xoá bảng|đóng máy`);
// Chốt kiến thức viết đầy đủ
P[0].chot[0]="Dữ liệu cần được tổ chức thành hàng, cột rõ ràng thì mới khai thác và phân tích được.";
P[3].chot[0]="Muốn lọc dữ liệu, em chọn Data → Filter rồi đánh dấu những giá trị cần hiển thị.";
P[4].chot[0]="Sắp xếp làm thay đổi thứ tự các hàng, còn lọc chỉ giữ lại những hàng em muốn xem.";
P[5].chot[0]="Sắp xếp và lọc được dùng khi xếp điểm thi đua, tìm sách thư viện và nhiều việc khác.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Thư viện phát phiếu khảo sát thói quen đọc sách và thu về hàng trăm câu trả lời. Cô thủ thư cần biết kết quả thật nhanh.";
