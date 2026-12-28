const c=(t,q,o,a,h,ok)=>({k:'c',t,q,o,a:[].concat(a),h,ok});
const m=(t,q,cols,r,h,ok)=>({k:'m',t,q,cols,r,h,ok});
const f=(t,q,mau,tu)=>({k:'f',t,q,mau,tu});
const L='Phân biệt: vật em cầm, ký hiệu em thấy, điều em hiểu ra.',NHIN='Nhìn kỹ đồ vật đi cùng con số rồi chọn lại.',D='Chính xác! Con số đã cho em biết thêm một điều.';
const so=(t,o)=>c(t,'<span class="big">39</span> nghĩa là gì?',o,0,NHIN,D);
const DS=['Đúng','Sai'];
const H=t=>`<h3 class="muccon">${t}</h3>`,TTDL=['Thông tin','Dữ liệu'];
const bang=[['Hà Nội','43,8 11,2 73,2 39,0 157,2 200,7 438,6 298,3 248,3 177,1 23,8 65,9'],['Huế','201,0 126,6 34,1 119,2 127,9 134,2 258,7 78,2 216,6 325,9 484,5 560,5'],['Đà Nẵng','78,9 36,1 24,5 89,5 40,9 92,2 216,3 117,1 168,8 308,5 518,6 163,5']];
const C=(t,q,o,k=1)=>c(t,q,o.split('|'),k>1?[...Array(k).keys()]:0,''),M=(t,q,cols,d)=>m(t,q,[cols.split('|')],d.split(';').map(x=>x.split('=')),''),F=q=>f('Chia sẻ ý kiến',q),K=s=>canh(s.split(';').map(x=>x.split('~'))),S=(n,t,b,g)=>({n,t,b,chot:g.split('|')});
const P=[S('1','Khởi động',[K('✍️~Viết tay;💻~Làm trên máy;📔~Sổ lưu niệm'),F('Làm sổ lưu niệm, em chọn viết tay hay làm trên máy? Vì sao?')],'Máy tính giúp làm sổ lưu niệm thuận tiện.'),
S('2.1','Phần mềm soạn thảo',[K('📝~Tạo;🎨~Định dạng;💾~Lưu;🖨️~In'),C('Chức năng','Chức năng cơ bản của phần mềm soạn thảo? (chọn nhiều)','Tạo và định dạng|Biên tập|In văn bản|Nấu ăn',3),C('Sản phẩm','Phần mềm soạn thảo KHÔNG phù hợp nhất để làm','Một bộ phim hoạt hình|Báo cáo|Bản tin')],'Chức năng cơ bản: tạo, định dạng, biên tập, lưu trữ, in văn bản.'),
S('2.2','Định dạng và in',[K('⬅️~Căn trái;↔️~Căn giữa;➡️~Căn phải;☰~Đều hai lề'),M('Phím tắt','','Ctrl + L|Ctrl + E|Ctrl + R|Ctrl + J','Căn trái=Ctrl + L;Căn giữa=Ctrl + E;Căn phải=Ctrl + R;Đều hai lề=Ctrl + J'),M('Đoạn hay trang?','','Định dạng đoạn|Định dạng trang','Căn lề=Định dạng đoạn;Khoảng cách dòng=Định dạng đoạn;Hướng trang=Định dạng trang;Khổ giấy=Định dạng trang'),C('In','Tổ hợp phím mở lệnh in là','Ctrl + P|Ctrl + S|Ctrl + C')],'Định dạng đoạn: căn lề, thụt lề, khoảng cách dòng và đoạn.|Định dạng trang: hướng, lề, khổ giấy. In: File → Print.'),
S('2.3','Thực hành',[K('⌨️~Nhập bài;🖼️~Insert Picture;🎨~Căn chỉnh;💾~Lưu'),C('Chèn hình','Chèn hình vào văn bản bằng','Insert → Picture|File → Print|Home → Find')],'Chọn lệnh định dạng phù hợp loại văn bản.'),
S('3','Luyện tập',[C('Hướng trang','Đơn xin nghỉ học nên chọn hướng trang','Đứng (Portrait)|Ngang (Landscape)'),C('Thơ','Bài thơ lục bát trình bày cân đối nên','Căn giữa hoặc thụt lề đều|Căn lề phải|Viết liền một dòng')],'Trình bày đúng thể thức.'),
S('4','Vận dụng',[C('AI và riêng tư','Nhờ AI gợi ý bài cảm nghĩ, em cần (chọn nhiều)','Viết bằng cảm xúc thật, sửa lại|Không đưa thông tin cá nhân cho AI|Nộp nguyên bài AI viết',2),f('Trang sổ','Em sẽ định dạng trang sổ lưu niệm của mình thế nào?')],'Không đưa thông tin cá nhân cho AI.')];
hoanThien();
