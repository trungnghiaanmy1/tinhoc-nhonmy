const c=(t,q,o,a,h,ok)=>({k:'c',t,q,o,a:[].concat(a),h,ok});
const m=(t,q,cols,r,h,ok)=>({k:'m',t,q,cols,r,h,ok});
const f=(t,q,mau,tu)=>({k:'f',t,q,mau,tu});
const L='Phân biệt: vật em cầm, ký hiệu em thấy, điều em hiểu ra.',NHIN='Nhìn kỹ đồ vật đi cùng con số rồi chọn lại.',D='Chính xác! Con số đã cho em biết thêm một điều.';
const so=(t,o)=>c(t,'<span class="big">39</span> nghĩa là gì?',o,0,NHIN,D);
const DS=['Đúng','Sai'];
const H=t=>`<h3 class="muccon">${t}</h3>`,TTDL=['Thông tin','Dữ liệu'];
const bang=[['Hà Nội','43,8 11,2 73,2 39,0 157,2 200,7 438,6 298,3 248,3 177,1 23,8 65,9'],['Huế','201,0 126,6 34,1 119,2 127,9 134,2 258,7 78,2 216,6 325,9 484,5 560,5'],['Đà Nẵng','78,9 36,1 24,5 89,5 40,9 92,2 216,3 117,1 168,8 308,5 518,6 163,5']];
const C=(t,q,o,k=1)=>c(t,q,o.split('|'),k>1?[...Array(k).keys()]:0,''),M=(t,q,cols,d)=>m(t,q,[cols.split('|')],d.split(';').map(x=>x.split('=')),''),F=q=>f('Chia sẻ ý kiến',q),K=s=>canh(s.split(';').map(x=>x.split('~'))),S=(n,t,b,g)=>({n,t,b,chot:g.split('|')});
const P=[S('1','Khởi động',[K('🗣️~Bạn tả tranh;🙈~Không được nhìn;✏️~Vẽ theo;🏠~So sánh'),F('Vì sao tranh vẽ theo lời tả có thể khác tranh gốc?')],'Cần chỉ dẫn rõ ràng.'),
S('2.1','Chương trình máy tính',[K('🧠~Thuật toán;⌨️~Lập trình;💻~Máy thực hiện'),C('Khái niệm','Chương trình là','Tập hợp lệnh viết bằng ngôn ngữ lập trình|Một bức tranh|Một thiết bị'),C('Ngôn ngữ','Đâu là ngôn ngữ lập trình? (chọn nhiều)','Scratch|Python|C|Word',3),M('Khối lệnh','Nhiệm vụ của mỗi nhóm khối.','Nhập|Xử lí|Thông báo','Hỏi và đặt a, b=Nhập;Nếu… thì… nếu không=Xử lí;Nói kết quả=Thông báo')],'Chương trình mô tả thuật toán để máy tính hiểu và thực hiện.|Chương trình nhận đầu vào, xử lí, trả đầu ra.'),
S('2.2','Thực hành tính lãi, lỗ',['<div class="kv">🚩 Khi bấm cờ xanh → hỏi, đặt <b>a</b> (tiền bán) → hỏi, đặt <b>b</b> (vật liệu) → nếu a ≥ b thì nói <b>lãi a − b</b>, nếu không nói <b>lỗ b − a</b></div>',C('Thử 1','a = 500, b = 300 (nghìn đồng). Kết quả?','Lãi 200|Lỗ 200|Lãi 0'),C('Thử 2','a = 200, b = 250. Kết quả?','Lỗ 50|Lãi 50|Lãi 0'),C('Thử 3','a = 100, b = 100. Kết quả?','Lãi 0|Lỗ 100|Lãi 100')],'Xác định đầu vào, đầu ra → mô tả thuật toán → viết chương trình → chạy thử.'),
S('3','Luyện tập – vận dụng',[C('Chạy thử','Vì sao cần chạy thử nhiều trường hợp?','Để kiểm tra chương trình đúng|Để máy chạy chậm|Để đổi màu màn hình'),f('Dự đoán','Nêu một bộ số để thử chương trình và dự đoán kết quả.')],'Thử nhiều trường hợp và dự đoán kết quả.')];
hoanThien();
