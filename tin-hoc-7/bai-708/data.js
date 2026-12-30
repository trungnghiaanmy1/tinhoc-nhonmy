const BAI_HOC={"khoi": 7, "so": 8, "ten": "Công cụ hỗ trợ tính toán", "khoa": "tin7-bai08-v5", "muctieu": ["Sử dụng được SUM, AVERAGE, MIN, MAX, COUNT."]};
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
const P=[S('1','Khởi động',[K('🌳~9 ô số cây;⌨️~=C2+C3+C4+…;😵~Sót mất một ô;❓~Có cách nào gọn hơn?'),B('Lớp|7A|7B|7C|7D;Số cây|83|100|104|84'),C('Cộng tay','Tổng 4 lớp trên là','371|361|381'),C('Lớp trồng nhiều nhất','Lớp nào trồng nhiều cây nhất?','7C|7B|7D'),F('Nếu có 100 ô, cộng từng ô sẽ gặp khó khăn gì?')],'Cộng từng ô dài dòng và dễ sót.|Bảng tính có sẵn các hàm để tính nhanh trên cả một vùng.'),
S('2.1','Hàm trong bảng tính',[C('Hàm là gì','Hàm là','Công thức được định nghĩa sẵn|Một ô đặc biệt|Một trang tính'),C('Cú pháp','Cách viết đúng là','=SUM(C2:C10)|SUM=C2:C10|=C2:C10(SUM)'),C('Tham số','Trong =SUM(C2:C10), C2:C10 là','Tham số|Tên hàm|Kết quả'),O('Nhập hàm','Xếp đúng thứ tự gõ.','=|SUM|(C2:C10)')],'Hàm là công thức được định nghĩa sẵn, có tên và tham số đặt trong ngoặc.|Nhập hàm giống nhập công thức: bắt đầu bằng dấu =, gõ đúng tên hàm rồi đến vùng dữ liệu.'),
S('2.2','Một số hàm thường dùng',[M('Hàm nào?','','SUM|AVERAGE|MIN|MAX|COUNT','Tính tổng=SUM;Trung bình=AVERAGE;Nhỏ nhất=MIN;Lớn nhất=MAX;Đếm ô chứa số=COUNT'),B('|A;1|8;2|6;3|10'),C('Thử SUM','=SUM(A1:A3) là','24|8|3'),C('Thử AVERAGE','=AVERAGE(A1:A3) là','8|24|10'),C('Thử MIN','=MIN(A1:A3) là','6|8|10'),C('Thử COUNT','=COUNT(A1:A3) là','3|24|10'),C('Ô trống','Ô trống trong vùng tính trung bình thì','Không được tính vào|Tính là 0|Gây lỗi')],'SUM tính tổng, AVERAGE tính trung bình, MIN tìm số nhỏ nhất, MAX tìm số lớn nhất, COUNT đếm số ô có chứa số.|Ô trống và ô chữ không được tính vào trung bình.'),
S('3','Luyện tập',[C('Chọn cách viết','Hai công thức cho cùng kết quả với =SUM(A1:A3) là (chọn nhiều)','=A1+A2+A3|=SUM(A1,A2,A3)|=A1:A3',2),C('Sao chép hàm','Sao chép =SUM(A1:A3) sang cột B được','=SUM(B1:B3)|=SUM(A1:A3)')],'Có nhiều cách viết cho cùng một kết quả.'),
S('4','Vận dụng',[C('Điểm cao nhất','Muốn biết điểm cao nhất lớp ở vùng D2:D40, em dùng','=MAX(D2:D40)|=SUM(D2:D40)|=COUNT(D2:D40)'),f('Chọn hàm','Trong việc theo dõi chi tiêu, em sẽ dùng hàm nào và để làm gì?')],'Hàm giúp tính nhanh, chính xác và tự cập nhật.')];
hoanThien();
// Chốt kiến thức viết đầy đủ
P[0].chot[0]="Cộng từng ô một vừa làm công thức dài dòng vừa dễ bỏ sót khi có nhiều dữ liệu.";
P[0].chot[1]="Bảng tính có sẵn nhiều hàm giúp tính nhanh trên cả một vùng dữ liệu rộng.";
P[2].chot[1]="Khi tính trung bình, ô trống và ô chứa chữ được bỏ qua, chỉ những ô có số mới được tính.";
P[3].chot[0]="Cùng một kết quả có thể viết công thức theo nhiều cách, em nên chọn cách ngắn gọn nhất.";
P[4].chot[0]="Hàm giúp ta tính nhanh, chính xác và tự cập nhật kết quả khi dữ liệu thay đổi.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Bạn lớp trưởng gõ công thức cộng từng ô một. Danh sách càng dài công thức càng rối, chỉ sót một ô là sai cả bảng.";
