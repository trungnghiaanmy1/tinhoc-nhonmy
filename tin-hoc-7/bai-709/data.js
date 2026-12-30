const BAI_HOC={"khoi": 7, "so": 9, "ten": "Trình bày bảng tính", "khoa": "tin7-bai09-v5", "muctieu": ["Định dạng được số, ngày tháng.", "Chèn, xoá, ẩn, hiện hàng cột; gộp ô."]};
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
const P=[S('1','Khởi động',[B('Bảng|Tổng tiền|Trung bình;A|1250000|83.333333;B|1,250,000|83.3'),C('So sánh','Bảng nào dễ đọc hơn?','Bảng B|Bảng A'),C('Vì sao','Bảng đó dễ đọc nhờ (chọn nhiều)','Tách hàng nghìn|Bớt chữ số thập phân|Số bị đổi giá trị',2),F('Em muốn chỉnh gì thêm cho bảng dễ nhìn?')],'Cùng một số liệu, cách trình bày quyết định người xem đọc nhanh hay chậm.'),
S('2.1','Định dạng số và ngày',[M('Định dạng','','1,250,000|83.3|45%|20/11/2026','Tách hàng nghìn=1,250,000;Một chữ số thập phân=83.3;Phần trăm=45%;Ngày kiểu Việt Nam=20/11/2026'),C('Giá trị','Định dạng số có làm đổi giá trị không?','Không, chỉ đổi cách hiển thị|Có'),C('0,45','Định dạng phần trăm số 0,45 được','45%|0,45%|4500%'),C('Lệnh','Hộp thoại định dạng ô mở bằng','Format Cells|Print|Sort')],'Bảng tính cho phép chọn số chữ số thập phân, tách hàng nghìn, hiển thị phần trăm, ngày theo kiểu Việt Nam.|Định dạng chỉ đổi cách nhìn, giá trị trong ô giữ nguyên.'),
S('2.2','Hàng, cột và gộp ô',[M('Lệnh','','Insert|Delete|Hide|Merge & Center','Chèn thêm cột=Insert;Xoá hàng=Delete;Tạm ẩn cột=Hide;Gộp ô làm tiêu đề=Merge & Center'),C('Ẩn cột','Cột bị ẩn thì dữ liệu','Vẫn còn, hiện lại được|Mất hẳn'),C('Gộp ô','Gộp các ô đều có dữ liệu thì','Chỉ giữ dữ liệu ô đầu|Giữ tất cả|Cộng lại'),C('Địa chỉ ô gộp','Gộp vùng A2:B3, ô gộp có địa chỉ','A2|B3|A3'),O('Tạo tiêu đề','Xếp đúng thao tác.','Gõ tiêu đề vào ô đầu|Chọn vùng cần gộp|Nháy Merge & Center')],'Có thể chèn, xoá, ẩn, hiện hàng và cột. Ẩn không xoá dữ liệu.|Gộp ô (Merge & Center) hợp cho tiêu đề; lưu ý dữ liệu ở các ô còn lại sẽ bị mất.'),
S('3','Luyện tập',[C('Đếm','C6:I6 có 3 ô chứa số, 4 ô chữ. =COUNT(C6:I6) là','3|7|4'),M('Đúng hay sai?','','Đúng|Sai','Hàm bỏ qua ô chữ=Đúng;Cột ẩn đã bị xoá=Sai;Nên kiểm tra số liệu đã đủ chưa=Đúng')],'Kiểm tra số liệu trước khi kết luận.'),
S('4','Vận dụng',[C('Báo cáo','Trước khi nộp bảng báo cáo, nên (chọn nhiều)','Định dạng số thống nhất|Có tiêu đề rõ|Kiểm tra công thức|Dùng thật nhiều màu',3),f('Bảng của em','Em sẽ định dạng bảng chi tiêu của mình thế nào?')],'Trình bày tốt giúp đọc và so sánh nhanh, chính xác.')];
hoanThien();
// Chốt kiến thức viết đầy đủ
P[1].chot[1]="Định dạng chỉ làm đổi cách hiển thị cho dễ nhìn, còn giá trị thật trong ô vẫn giữ nguyên.";
P[3].chot[0]="Trước khi rút ra kết luận từ bảng, em cần kiểm tra số liệu đã đúng và đủ hay chưa.";
P[4].chot[0]="Bảng được trình bày tốt giúp người xem đọc và so sánh số liệu nhanh chóng, chính xác.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Hai bạn nộp hai bảng tiền quỹ có cùng số liệu. Cô chỉ nhìn lướt đã khen một bảng. Vì sao vậy?";
