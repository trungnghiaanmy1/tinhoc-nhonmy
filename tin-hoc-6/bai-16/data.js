const BAI_HOC={"khoi": 6, "so": 16, "ten": "Các cấu trúc điều khiển", "khoa": "tin6-bai16-v5", "muctieu": ["Nhận biết cấu trúc tuần tự, rẽ nhánh, lặp.", "Mô tả được thuật toán có các cấu trúc đó."]};
const c=(t,q,o,a,h,ok)=>({k:'c',t,q,o,a:[].concat(a),h,ok});
const m=(t,q,cols,r,h,ok)=>({k:'m',t,q,cols,r,h,ok});
const f=(t,q,mau,tu)=>({k:'f',t,q,mau,tu});
const L='Phân biệt: vật em cầm, ký hiệu em thấy, điều em hiểu ra.',NHIN='Nhìn kỹ đồ vật đi cùng con số rồi chọn lại.',D='Chính xác! Con số đã cho em biết thêm một điều.';
const so=(t,o)=>c(t,'<span class="big">39</span> nghĩa là gì?',o,0,NHIN,D);
const DS=['Đúng','Sai'];
const H=t=>`<h3 class="muccon">${t}</h3>`,TTDL=['Thông tin','Dữ liệu'];
const bang=[['Hà Nội','43,8 11,2 73,2 39,0 157,2 200,7 438,6 298,3 248,3 177,1 23,8 65,9'],['Huế','201,0 126,6 34,1 119,2 127,9 134,2 258,7 78,2 216,6 325,9 484,5 560,5'],['Đà Nẵng','78,9 36,1 24,5 89,5 40,9 92,2 216,3 117,1 168,8 308,5 518,6 163,5']];
const C=(t,q,o,k=1)=>c(t,q,o.split('|'),k>1?[...Array(k).keys()]:0,''),M=(t,q,cols,d)=>m(t,q,[cols.split('|')],d.split(';').map(x=>x.split('=')),''),F=q=>f('Chia sẻ ý kiến',q),K=s=>canh(s.split(';').map(x=>x.split('~'))),S=(n,t,b,g)=>({n,t,b,chot:g.split('|')});
const P=[S('1','Khởi động',[K('📄~Đọc phiếu;🙂~Gật: đúng;🙅~Lắc: sai;⏱️~Hết 1 phút'),F('Theo em, khi nào người chơi được cộng điểm và khi nào trò chơi dừng?')],'Có việc làm theo điều kiện và việc lặp lại.'),
S('2.1','Tuần tự và rẽ nhánh',[K('1️⃣~Đọc phiếu;2️⃣~Trả lời;❓~Đúng?;➕~Cộng điểm'),M('Cấu trúc nào?','','Tuần tự|Rẽ nhánh thiếu|Rẽ nhánh đủ','Đánh răng rồi rửa mặt=Tuần tự;Nếu trời mưa thì không đi đá bóng=Rẽ nhánh thiếu;Nếu nghỉ thì đi chơi, không thì đi học=Rẽ nhánh đủ'),C('Điều kiện sai','Với rẽ nhánh dạng thiếu, điều kiện sai thì','Không làm gì thêm|Làm lệnh thứ hai|Lặp lại')],'Tuần tự: thực hiện lần lượt.|Rẽ nhánh thiếu: đúng thì làm. Rẽ nhánh đủ: đúng làm lệnh 1, sai làm lệnh 2.'),
S('2.2','Cấu trúc lặp',[K('🐱~Mèo;👣~Đi 10 bước;🧱❓~Chạm biên?;🔁~Lặp lại'),C('Chú mèo','Khi “chưa chạm biên” đúng, mèo','Đi 10 bước rồi kiểm tra lại|Dừng hẳn|Quay về đầu'),C('Đặc điểm lặp','Cấu trúc lặp (chọn nhiều)','Có việc làm nhiều lần|Có bước kiểm tra điều kiện kết thúc|Chỉ làm đúng một lần',2)],'Lặp dùng cho việc thực hiện nhiều lần, luôn có điều kiện kết thúc.|Ba cấu trúc đủ mô tả mọi thuật toán.'),
S('3','Luyện tập',[C('Nhận dạng lặp','Câu nào là cấu trúc lặp?','Còn bài chưa làm thì làm tiếp đến khi hết|Nếu mai mưa, em mang áo mưa|Nếu được nghỉ thì du lịch, không thì ở nhà'),C('Thư lạ','“Nếu thư người lạ có tệp đính kèm thì không mở” là','Rẽ nhánh dạng thiếu|Lặp|Tuần tự')],'“Nếu… thì” là rẽ nhánh; “đến khi…” là lặp.'),
S('4','Vận dụng',[C('Điểm danh','Gọi tên đến hết danh sách, ai không trả lời thì đánh dấu vắng. Cần dùng (chọn nhiều)','Cấu trúc lặp|Cấu trúc rẽ nhánh|Không cần cấu trúc nào',2),f('Ví dụ của em','Nêu một việc hằng ngày có cấu trúc lặp và điều kiện dừng.')],'Các cấu trúc có thể lồng vào nhau.')];
hoanThien();
bo(`1 O Xếp một lượt chơi.|Đọc phiếu|Nghe trả lời|Kiểm tra đúng sai|Cộng điểm nếu đúng
2.1 C “Đọc số, viết số, đọc to số” là cấu trúc|tuần tự|rẽ nhánh|lặp
2.1 C Trong sơ đồ khối, điều kiện được vẽ bằng hình|thoi|elip|tròn
2.2 C “Vỗ tay 5 lần” là việc|lặp 5 lần|rẽ nhánh|làm một lần
3 M Cấu trúc nào?|Tưới đến khi đất đủ ẩm=Lặp|Nếu đói thì ăn=Rẽ nhánh|Mở cửa rồi bước vào=Tuần tự
4 C Lặp mà không có điều kiện kết thúc thì|không bao giờ dừng|dừng ngay|chạy một lần`);
// Chốt kiến thức viết đầy đủ
P[0].chot[0]="Trong cuộc sống có việc chỉ làm khi đủ điều kiện, lại có việc phải lặp đi lặp lại nhiều lần.";
P[1].chot[0]="Cấu trúc tuần tự là các việc được thực hiện lần lượt, hết việc này mới đến việc kế tiếp.";
P[2].chot[1]="Chỉ cần ba cấu trúc tuần tự, rẽ nhánh và lặp là có thể mô tả được mọi thuật toán.";
P[3].chot[0]="Cụm từ “nếu… thì” thường báo hiệu rẽ nhánh, còn “lặp lại… đến khi” báo hiệu cấu trúc lặp.";
P[4].chot[0]="Các cấu trúc có thể lồng vào nhau, ví dụ trong một vòng lặp lại có bước kiểm tra điều kiện.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Giờ sinh hoạt, lớp chơi trò đoán từ: một bạn đọc phiếu, cả đội chỉ được gật hoặc lắc đầu. Trò chơi diễn ra theo “luật” nào?";
themTL(1,"Nêu một việc hằng ngày có cấu trúc rẽ nhánh (Nếu… thì…).");
themTL(2,"Nêu một việc hằng ngày có cấu trúc lặp và điều kiện dừng.");
themTL(3,"Tuần tự và rẽ nhánh khác nhau thế nào?");
themTL(3,"Viết các bước tưới 10 chậu cây, có dùng cấu trúc lặp.");
(P[1].h=P[1].h||[]).push('b16');
P[1].chot=P[1].kt=["Tuần tự: thực hiện lần lượt các lệnh từ đầu đến cuối.", "Rẽ nhánh dạng thiếu: nếu điều kiện đúng thì thực hiện lệnh.", "Rẽ nhánh dạng đủ: đúng thì làm lệnh 1, sai thì làm lệnh 2."];
P[2].chot=P[2].kt=["Cấu trúc lặp mô tả các bước được làm nhiều lần, luôn có kiểm tra điều kiện kết thúc.", "Ba cấu trúc tuần tự, rẽ nhánh, lặp đủ để mô tả mọi thuật toán."];
themTN(P.findIndex(p=>p.n==='3'),"Nếu điểm từ 8 trở lên thì chúc mừng, ngược lại thì động viên. Đây là","Rẽ nhánh dạng đủ|Rẽ nhánh dạng thiếu|Cấu trúc lặp");
themTN(P.findIndex(p=>p.n==='3'),"Muốn lặp một việc, thuật toán luôn cần","Điều kiện để kết thúc việc lặp|Hai lệnh giống hệt nhau|Một hình ảnh minh hoạ");
gonCau(P.flatMap((p,i)=>p.b.map((q,j)=>i+'.'+j)).filter(x=>x!=='4.1'),["Tìm chữ “nếu” và “đến khi” trong luật chơi.", "Nghĩ đến thời tiết hoặc giờ giấc quyết định việc em làm.", "Việc nào em làm đi làm lại, khi nào thì thôi?", "So xem có bước nào phải chọn hay không.", "Xác định việc lặp và lúc nào dừng."]);
