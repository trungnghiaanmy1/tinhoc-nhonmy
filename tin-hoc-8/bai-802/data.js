const BAI_HOC={"khoi": 8, "so": 2, "ten": "Thông tin trong môi trường số", "khoa": "tin8-bai02-v5", "muctieu": ["Nêu được đặc điểm của thông tin số.", "Nhận biết thông tin đáng tin cậy."]};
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
const P=[S('1','Khởi động',[K('📷~Ảnh giấy;📱~Ảnh số;🌍~Gửi đi xa'),F('Ảnh số có gì tiện hơn ảnh giấy?')],'Thông tin số dễ sao chép, lan truyền, chỉnh sửa.'),
S('2.1','Đặc điểm của thông tin số',[K('📄~1 bản;📄📄📄~Sao chép;🌐~Lan truyền'),C('Đặc điểm','Thông tin số có đặc điểm (chọn nhiều)','Dễ sao chép|Lan truyền nhanh|Có thể bị chỉnh sửa|Luôn luôn đúng',3),C('Xoá hẳn','Ảnh đã đăng và được chia sẻ thì','Khó xoá hoàn toàn|Xoá một lần là hết|Tự biến mất'),C('Quyền tác giả','Dùng ảnh của người khác cần','Được phép và ghi nguồn|Không cần gì|Cắt bỏ tên tác giả')],'Thông tin số được nhân bản, lan truyền nhanh, khó xoá hết và được pháp luật bảo hộ quyền tác giả.'),
S('2.2','Thông tin đáng tin cậy',[K('🔍~Kiểm tra nguồn;⚖️~Ý kiến hay sự kiện;📅~Còn mới?'),M('Phán quyết','','Đáng tin cậy|Cần nghi ngờ','Thông báo trên trang của trường=Đáng tin cậy;Blog mách mẹo chữa bách bệnh=Cần nghi ngờ;Quảng cáo bút giúp được điểm 10=Cần nghi ngờ'),C('Cách kiểm tra','Để kiểm tra thông tin em nên (chọn nhiều)','Xem nguồn|Tìm chứng cứ|Xem thời gian đăng|Đếm số biểu tượng cảm xúc',3)],'Kiểm tra nguồn, phân biệt ý kiến với sự kiện, kiểm tra chứng cứ, tính thời sự.'),
S('3','Luyện tập',[M('Ý kiến hay sự kiện?','','Sự kiện|Ý kiến','Trường khai giảng ngày 5/9=Sự kiện;Phim này hay nhất=Ý kiến;Nước sôi ở 100 °C (áp suất thường)=Sự kiện')],'Phân biệt sự kiện và ý kiến.'),
S('4','Vận dụng',[C('Tin sốc','Gặp tin gây sốc, em','Kiểm tra trước khi chia sẻ|Chia sẻ ngay|Thêm chi tiết'),f('Tìm nguồn','Nêu một nguồn em tin cậy khi tìm thông tin và lí do.')],'Thông tin đúng giúp quyết định đúng.')];
hoanThien();
bo(`1 O Xếp hành trình một bức ảnh.|Chụp ảnh|Lưu vào máy|Đăng lên mạng|Người khác sao chép
2.1 C Gửi ảnh cho bạn, bản trên máy em|vẫn còn|biến mất|bị mờ
2.2 M Ý kiến hay sự kiện?|Theo tôi món này ngon=Ý kiến|Trường có 20 lớp (theo thống kê)=Sự kiện
3 X Dấu hiệu tin đáng ngờ (chọn nhiều)|Không rõ tác giả|Giục chia sẻ gấp|!Có nguồn chính thức
4 C Thông tin y tế nên tra ở|trang của cơ quan y tế|lời đồn|quảng cáo
4 C Ảnh do AI tạo|có thể giống thật, cần kiểm chứng|luôn là thật|không lan truyền được`);
// Chốt kiến thức viết đầy đủ
P[0].chot[0]="Thông tin số rất dễ sao chép, lan truyền và chỉnh sửa, nên cần cẩn thận khi sử dụng.";
P[3].chot[0]="Sự kiện là điều có thể kiểm chứng được, còn ý kiến là suy nghĩ riêng của mỗi người.";
P[4].chot[0]="Khi dựa trên thông tin đúng và đáng tin cậy, ta mới đưa ra được quyết định đúng đắn.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Bà ngoại cất một tấm ảnh giấy cũ đã ố vàng. Cậu ở xa cũng muốn có tấm ảnh ấy. Em giúp gia đình bằng cách nào?";
