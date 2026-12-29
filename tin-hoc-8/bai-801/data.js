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
const P=[S('1','Khởi động',[K('🖐️~Đếm ngón tay;🧮~Bàn tính;⚙️~Máy cơ;💻~Máy tính'),F('Vì sao con người muốn chế tạo máy để tính?')],'Con người muốn tính nhanh, đúng, được số lớn.'),
S('2.1','Máy tính cơ học',[K('⚙️~Bánh răng;🔄~Quay tay;🔢~Kết quả'),C('Pascal','Máy tính cơ khí của Pascal (1642) làm được chủ yếu','Cộng và trừ|Xem phim|Gửi thư'),C('Babbage','Ý tưởng lớn của Charles Babbage là','Máy tính toán tự động theo chương trình|Bàn phím cảm ứng|Mạng Internet')],'Máy tính cơ học dùng bánh răng; Babbage đặt nền móng cho máy tính tự động.'),
S('2.2','Máy tính điện tử',[K('💡~Đèn điện tử;🔹~Bán dẫn;▦~Mạch tích hợp;🧠~Vi xử lí'),M('Linh kiện theo thế hệ','','Thế hệ 1|Thế hệ 2|Thế hệ 3|Thế hệ 4','Đèn điện tử chân không=Thế hệ 1;Bóng bán dẫn=Thế hệ 2;Mạch tích hợp=Thế hệ 3;Mạch tích hợp cỡ rất lớn=Thế hệ 4'),C('Xu hướng','Qua các thế hệ, máy tính (chọn nhiều)','Nhỏ hơn|Nhanh hơn|Rẻ, phổ biến hơn|Tốn điện nhiều hơn',3),C('ENIAC','ENIAC là','Máy tính điện tử thời kì đầu, rất lớn|Một điện thoại|Một phần mềm')],'Máy tính điện tử phát triển qua các thế hệ theo linh kiện; ngày càng nhỏ, nhanh, rẻ.'),
S('2.3','Máy tính thay đổi thế giới',[K('🏥~Y tế;🎓~Giáo dục;💰~Kinh tế'),M('Ứng dụng','','Y tế|Giáo dục|Kinh tế','Chụp cắt lớp chẩn đoán=Y tế;Học trực tuyến=Giáo dục;Thanh toán điện tử=Kinh tế')],'Máy tính làm thay đổi cách học, làm việc, chữa bệnh, mua bán.'),
S('3','Luyện tập',[M('Đúng hay sai?','','Đúng|Sai','Máy của Pascal dùng đèn điện tử=Sai;Bán dẫn ra đời sau đèn điện tử=Đúng;Máy tính ngày nay to hơn ENIAC=Sai')],'Nắm đúng trình tự phát triển.'),
S('4','Vận dụng',[C('Thiết bị quanh em','Thiết bị nào cũng là máy tính?','Điện thoại thông minh|Thước kẻ|Bút chì'),f('Dự báo','Theo em, máy tính tương lai sẽ làm được gì? Dựa vào đâu em nghĩ vậy?')],'Công nghệ tiếp tục thay đổi cuộc sống.')];
hoanThien();
