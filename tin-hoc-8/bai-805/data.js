const BAI_HOC={"khoi": 8, "so": 5, "ten": "Sử dụng bảng tính giải quyết bài toán thực tế", "khoa": "tin8-bai05-v5", "muctieu": ["Phân biệt địa chỉ tương đối và tuyệt đối.", "Sao chép công thức đúng để tính toán."]};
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
const P=[S('1','Khởi động',[B('Hàng|Đơn giá|Số lượng|Thành tiền;Vở|7000|10|?;Bút|5000|20|?;Thước|4000|5|?'),F('Làm sao tính cột Thành tiền nhanh cho hàng trăm mặt hàng?')],'Viết công thức một lần rồi sao chép.'),
S('2.1','Địa chỉ tương đối',[B('|A|B|C;2|7000|10|=A2*B2;3|5000|20|?'),C('Sao chép','Sao chép công thức =A2*B2 từ C2 xuống C3 được','=A3*B3|=A2*B2|=A3*B2'),C('Sang phải','Công thức =A1+1 ở B1 sao chép sang C1 thành','=B1+1|=A1+1|=A2+1')],'Địa chỉ tương đối tự thay đổi khi sao chép, giữ nguyên vị trí tương đối.'),
S('2.2','Địa chỉ tuyệt đối',[K('📌~$E$1;📋~Sao chép;🔒~Vẫn là E1'),C('Cú pháp','Địa chỉ tuyệt đối của ô E1 là','$E$1|E1$|E$|$E1$'),C('Tỉ lệ','Ô E1 chứa thuế. Công thức ở D2 sao chép xuống cần viết','=C2*$E$1|=C2*E1|=$C$2*E1'),M('Loại địa chỉ','','Tương đối|Tuyệt đối|Hỗn hợp','B3=Tương đối;$B$3=Tuyệt đối;B$3=Hỗn hợp')],'Địa chỉ tuyệt đối không đổi khi sao chép, có dấu $ trước tên cột và tên hàng.'),
S('3','Thực hành và luyện tập',[C('Tính toán','A2 = 7000, B2 = 10, A3 = 5000, B3 = 20. Tổng của =A2*B2 và =A3*B3 là','170000|70000|100000'),M('Đúng hay sai?','','Đúng|Sai','Địa chỉ tương đối đổi khi sao chép=Đúng;$A$1 đổi khi sao chép=Sai')],'Kiểm tra kết quả sau khi sao chép.'),
S('4','Vận dụng',[C('Lỗi thường gặp','Sao chép công thức tính phần trăm ra lỗi chia cho 0, nguyên nhân thường là','Ô tổng chưa dùng địa chỉ tuyệt đối|Máy hết pin|Chữ quá nhỏ'),f('Bài toán của em','Nêu một bài toán thực tế em muốn tính bằng bảng tính.')],'Bảng tính giúp giải bài toán thực tế.')];
hoanThien();
bo(`1 O Xếp cách tính cột Thành tiền.|Nhập đơn giá, số lượng|Viết công thức ở ô đầu|Sao chép xuống dưới|Kiểm tra kết quả
2.1 C Sao chép =B2+C2 xuống 2 hàng được|=B4+C4|=B2+C2|=D2+E2
2.2 C Phím đổi nhanh kiểu địa chỉ khi sửa công thức là|F4|F1|Esc
3 C Sao chép =$A$1*B1 xuống 1 hàng được|=$A$1*B2|=$A$2*B2|=$A$1*B1
4 M Cần loại địa chỉ nào?|Đơn giá từng hàng=Tương đối|Tỉ giá chung một ô=Tuyệt đối`);
// Chốt kiến thức viết đầy đủ
P[0].chot[0]="Với bảng nhiều hàng, em chỉ cần viết công thức một lần rồi sao chép cho các hàng còn lại.";
P[3].chot[0]="Sau khi sao chép công thức, em xem lại vài ô để chắc địa chỉ và kết quả đều đúng.";
P[4].chot[0]="Bảng tính giúp ta giải quyết nhiều bài toán thực tế như tính tiền hàng hay tổng kết số liệu.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Căng tin trường có hàng trăm mặt hàng. Cuối ngày cô bán hàng phải tính tiền từng món bằng máy tính cầm tay, rất dễ nhầm.";
