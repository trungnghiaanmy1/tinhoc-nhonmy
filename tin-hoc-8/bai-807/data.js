const BAI_HOC={"khoi": 8, "so": 7, "ten": "Trình bày dữ liệu bằng biểu đồ", "khoa": "tin8-bai07-v5", "muctieu": ["Chọn được loại biểu đồ phù hợp.", "Tạo và hoàn thiện được biểu đồ."]};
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
const P=[S('1','Khởi động',[B('Câu lạc bộ|Đồ hoạ|Lập trình|Robot;Số bạn|30|18|12'),K('🔢~Bảng số;📊~Biểu đồ;👀~Nhìn là thấy'),F('Nhìn biểu đồ khác gì so với nhìn bảng số?')],'Biểu đồ giúp thấy nhanh sự so sánh.'),
S('2.1','Chọn biểu đồ phù hợp',[K('📊~Cột;📈~Đoạn thẳng;🥧~Hình quạt'),M('Mục đích','','Cột|Đoạn thẳng|Quạt tròn','So sánh số bạn các câu lạc bộ=Cột;Xu hướng nhiệt độ qua các tháng=Đoạn thẳng;Tỉ lệ từng phần so với tổng=Quạt tròn'),C('Tỉ lệ','Theo bảng trên, Đồ hoạ chiếm','50%|30%|18%')],'Cột: so sánh. Đoạn thẳng: xu hướng. Quạt tròn: tỉ lệ so với tổng thể.'),
S('2.2','Tạo biểu đồ',[K('🖱️~Chọn dữ liệu;➕~Insert;📊~Charts;🏷️~Tiêu đề, nhãn'),M('Thứ tự','','Bước 1|Bước 2|Bước 3|Bước 4','Chọn vùng dữ liệu=Bước 1;Mở thẻ Insert=Bước 2;Chọn loại trong Charts=Bước 3;Bổ sung tiêu đề, nhãn=Bước 4'),C('Thành phần','Nút Chart Elements giúp thêm (chọn nhiều)','Tiêu đề|Nhãn dữ liệu|Chú giải|Âm thanh',3)],'Chọn dữ liệu → Insert → Charts; dùng Chart Elements để hoàn thiện.'),
S('3','Luyện tập',[C('Tính tổng','Tổng số bạn trong bảng được tính bằng hàm','SUM|MAX|COUNTIF')],'Tính trước, vẽ sau.'),
S('4','Vận dụng',[C('Đọc xu hướng','Đường biểu đồ doanh thu đi lên liên tục cho thấy','Doanh thu tăng|Doanh thu giảm|Không đổi'),f('Dữ liệu của em','Em muốn vẽ biểu đồ cho dữ liệu nào? Chọn loại gì?')],'Chọn biểu đồ theo điều muốn trình bày.')];
hoanThien();
bo(`1 O Xếp việc làm báo cáo câu lạc bộ.|Thu thập số liệu|Lập bảng|Vẽ biểu đồ|Nhận xét
2.1 C Muốn so sánh số sách của 4 lớp, chọn biểu đồ|cột|đoạn thẳng|không cần
2.1 C Muốn thấy chiều cao thay đổi theo năm, chọn|đoạn thẳng|quạt tròn|bảng màu
2.2 C Chú giải (Legend) giúp|biết màu nào ứng với gì|tính tổng|sắp xếp
3 X Biểu đồ rõ ràng cần (chọn nhiều)|Tiêu đề|Nhãn dữ liệu|!Thật nhiều hiệu ứng
3 C Đổi số liệu trong bảng thì biểu đồ|tự cập nhật|giữ nguyên|bị xoá
4 C Phần lớn nhất trên biểu đồ quạt là|phần chiếm tỉ lệ cao nhất|phần đầu tiên|phần màu đỏ`);
// Chốt kiến thức viết đầy đủ
P[0].chot[0]="Nhìn vào biểu đồ, ta thấy ngay giá trị nào lớn, nhỏ mà không phải đọc từng con số.";
P[2].chot[0]="Em chọn dữ liệu, vào Insert → Charts, rồi dùng Chart Elements để thêm tiêu đề và nhãn.";
P[3].chot[0]="Cần tính toán đầy đủ các số liệu trước, sau đó mới dùng chúng để vẽ biểu đồ.";
P[4].chot[0]="Tuỳ điều muốn trình bày là so sánh, xu hướng hay tỉ lệ mà em chọn loại biểu đồ cho phù hợp.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Chủ nhiệm câu lạc bộ cần báo cáo số thành viên trước toàn trường. Người nghe chỉ có vài giây để nhìn mỗi trang chiếu.";
