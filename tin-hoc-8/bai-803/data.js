const BAI_HOC={"khoi": 8, "so": 3, "ten": "Khai thác thông tin số", "khoa": "tin8-bai03-v5", "muctieu": ["Tìm và đánh giá được thông tin.", "Xử lí, trình bày thông tin phục vụ chủ đề."]};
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
const P=[S('1','Khởi động',[K('💡~Đề tài tiết kiệm điện;🔎~Rất nhiều kết quả;🤯~Chọn gì?'),F('Em sẽ bắt đầu từ đâu khi làm bài trình chiếu?')],'Cần xác định mục đích trước khi tìm.'),
S('2.1','Ý tưởng và cấu trúc',[K('🎯~Chủ đề;🧩~Dàn ý;🖼️~Trang chiếu'),M('Cấu trúc bài','','Phần 1|Phần 2|Phần 3','Trang tiêu đề, giới thiệu=Phần 1;Nội dung chính=Phần 2;Kết luận=Phần 3'),C('Dàn ý','Đề tài tiết kiệm điện nên có (chọn nhiều)','Thực trạng dùng điện|Lợi ích tiết kiệm|Giải pháp|Truyện cười không liên quan',3)],'Xác định chủ đề, mục đích, người xem rồi lập dàn ý.'),
S('2.2','Tìm kiếm và đánh giá',[K('⌨️~Từ khoá;🔗~Nguồn;📅~Thời gian'),M('Độ tin cậy','','Tin cậy cao|Cần kiểm tra','moit.gov.vn=Tin cậy cao;evn.com.vn=Tin cậy cao;Diễn đàn mua bán=Cần kiểm tra;Trang cá nhân=Cần kiểm tra'),C('Ghi nguồn','Khi lấy thông tin cần ghi (chọn nhiều)','Địa chỉ trang|Tên nguồn|Thời gian|Mật khẩu của em',3)],'Dùng từ khoá phù hợp; ghi lại địa chỉ, nguồn, thời gian.'),
S('2.3','Xử lí và trao đổi',[K('✂️~Chọn lọc;📊~Trình bày;📤~Chia sẻ'),C('Chọn lọc','Nên đưa vào bài thông tin','Phù hợp mục đích, đáng tin, còn thời sự|Dài nhất|Nhiều màu nhất')],'Chọn thông tin phù hợp, đáng tin, còn tính thời sự.'),
S('3','Luyện tập',[C('Từ khoá','Từ khoá tốt nhất cho đề tài là','biện pháp tiết kiệm điện ở trường học|điện|hay')],'Từ khoá càng cụ thể càng sát.'),
S('4','Vận dụng',[C('Hai nguồn lệch nhau','Hai nguồn đưa số liệu khác nhau, em','Tìm thêm nguồn chính thức để đối chiếu|Chọn số lớn hơn|Cộng lại'),f('Sản phẩm','Nêu chủ đề em muốn trình bày và hai nguồn sẽ dùng.')],'Đối chiếu nhiều nguồn.')];
hoanThien();
bo(`1 O Xếp quy trình làm bài tìm hiểu.|Xác định chủ đề|Tìm thông tin|Chọn lọc, đánh giá|Trình bày
2.1 C Trước khi tìm kiếm cần biết|mục đích và người xem|màu trang chiếu|cỡ chữ
2.2 C Thông tin từ 10 năm trước về giá điện|có thể đã lỗi thời|luôn đúng|mới nhất
2.3 M Trình bày dạng nào?|Số liệu so sánh=Biểu đồ|Cách làm từng bước=Danh sách|Cảnh thực tế=Ảnh
3 X Dấu hiệu nguồn tốt (chọn nhiều)|Có tác giả rõ|Có ngày đăng|!Đầy quảng cáo giật gân
4 C Dùng nội dung AI gợi ý cần|kiểm tra lại với nguồn chính thức|chép nguyên|không cần đọc`);
// Chốt kiến thức viết đầy đủ
P[0].chot[0]="Trước khi tìm kiếm, em cần biết rõ mình tìm để làm gì thì mới chọn được thông tin phù hợp.";
P[1].chot[0]="Khi làm sản phẩm, em xác định chủ đề, mục đích và người xem trước rồi mới lập dàn ý.";
P[2].chot[0]="Em tìm bằng từ khoá phù hợp và ghi lại địa chỉ trang, tên nguồn cùng thời gian đăng.";
P[3].chot[0]="Chỉ đưa vào sản phẩm những thông tin phù hợp chủ đề, đáng tin và chưa bị lỗi thời.";
P[4].chot[0]="Từ khoá nêu càng rõ điều cần tìm thì kết quả nhận được càng sát với nhu cầu.";
P[5].chot[0]="Em nên so sánh thông tin từ nhiều nguồn khác nhau trước khi tin và sử dụng.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Nhóm em được giao làm bài trình chiếu về tiết kiệm điện. Gõ từ khoá xong, hàng triệu kết quả hiện ra, mỗi nơi nói một kiểu.";
