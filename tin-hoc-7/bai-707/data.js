const BAI_HOC={"khoi": 7, "so": 7, "ten": "Tính toán tự động trên bảng tính", "khoa": "tin7-bai07-v5", "muctieu": ["Nhập được công thức dùng địa chỉ ô.", "Sao chép công thức."]};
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
const P=[S('1','Khởi động',[B('Lớp|Số cây đợt 1|Số cây đợt 2|Tổng;7A|40|43|?;7B|52|48|?'),C('Thử tính','Tổng số cây của lớp 7A là','83|73|93'),C('Số liệu thay đổi','Nếu 7A trồng thêm 5 cây và em tính bằng tay, em phải','Tính và ghi lại tổng|Không làm gì|Xoá cả bảng'),F('Em mong máy tính giúp gì khi số liệu thay đổi?')],'Tính tay phải làm lại mỗi khi số liệu đổi.|Bảng tính có thể tự tính và tự cập nhật nhờ công thức.'),
S('2.1','Kiểu dữ liệu và công thức',[M('Kiểu dữ liệu','','Văn bản|Số|Ngày|Công thức','Lớp 7A=Văn bản;83=Số;20/11/2026=Ngày;＝40+43=Công thức'),C('Dấu mở đầu','Công thức bắt đầu bằng dấu','=|+|:'),M('Kí hiệu','','*|/|^','Nhân=*;Chia=/;Luỹ thừa=^'),C('Thứ tự','=2+3*4 cho kết quả','14|20|24'),C('Ngoặc','=(2+3)*4 cho kết quả','20|14|24')],'Ô tính có thể chứa văn bản, số, ngày tháng hoặc công thức.|Công thức luôn bắt đầu bằng dấu =, dùng + (cộng), - (trừ), * (nhân), / (chia), ^ (luỹ thừa) và ngoặc tròn.|Máy tính theo đúng thứ tự: trong ngoặc trước, rồi luỹ thừa, nhân chia, cuối cùng là cộng trừ.'),
S('2.2','Công thức dùng địa chỉ ô',[B('|A|B|C;2|40|43|=A2+B2'),C('Kết quả','Ô C2 ở bảng trên hiện','83|=A2+B2|4043'),C('Tự cập nhật','Đổi A2 thành 45 thì C2','Tự đổi thành 88|Vẫn là 83|Báo lỗi'),C('Nên viết','Nên viết công thức nào?','=A2+B2|=40+43')],'Trong công thức nên dùng địa chỉ ô thay vì gõ số.|Khi dữ liệu trong ô thay đổi, kết quả tự được tính lại.'),
S('2.3','Sao chép công thức',[K('📋~Copy C2;⬇️~Paste C3;✨~Công thức tự đổi'),C('Sao chép xuống','Sao chép =A2+B2 từ C2 xuống C3 được','=A3+B3|=A2+B2|=A3+B2'),O('Thao tác','Xếp đúng các bước.','Chọn ô có công thức|Nhấn Ctrl + C|Chọn ô đích|Nhấn Ctrl + V')],'Khi sao chép, địa chỉ ô trong công thức được điều chỉnh theo vị trí mới.|Chỉ cần viết công thức một lần rồi sao chép cho các hàng tương tự.'),
S('3','Luyện tập',[C('Diện tích','A1 là chiều dài, B1 là chiều rộng. Công thức diện tích là','=A1*B1|=A1+B1|A1*B1'),M('Đúng hay sai?','','Đúng|Sai','＝5+A1 là công thức=Đúng;5+A1 tự tính được=Sai;Sao chép làm địa chỉ tương đối đổi=Đúng')],'Kiểm tra dấu = và địa chỉ ô.'),
S('4','Vận dụng',[C('Tiền lớp','Thu 25 bạn, mỗi bạn ở ô B1 đóng. Số bạn ở A1. Tổng tiền là','=A1*B1|=A1-B1|=A1/B1'),f('Bài toán của em','Nêu một việc trong lớp em muốn bảng tính tự tính.')],'Công thức giúp tính nhanh, ít sai.')];
hoanThien();
// Chốt kiến thức viết đầy đủ
P[0].chot[0]="Nếu tính bằng tay, mỗi lần số liệu thay đổi ta lại phải tính và ghi lại từ đầu.";
P[0].chot[1]="Khi dùng công thức, bảng tính tự tính kết quả và tự cập nhật mỗi khi số liệu thay đổi.";
P[1].chot[0]="Mỗi ô tính có thể chứa chữ, số, ngày tháng hoặc một công thức để máy tính toán.";
P[2].chot[0]="Trong công thức, em nên ghi địa chỉ ô thay vì gõ số, để kết quả luôn đúng với dữ liệu.";
P[2].chot[1]="Khi số trong các ô thay đổi, máy lập tức tính lại kết quả mà em không phải sửa công thức.";
P[4].chot[0]="Nếu công thức không chạy, em kiểm tra xem đã có dấu = ở đầu và địa chỉ ô đã đúng chưa.";
P[5].chot[0]="Công thức giúp tính toán nhanh, hạn chế nhầm lẫn khi làm việc với nhiều số liệu.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Sau đợt trồng cây thứ hai, cô cần biết ngay tổng số cây của mỗi lớp. Số liệu còn có thể thay đổi bất cứ lúc nào.";
