const BAI_HOC={"khoi": 6, "so": 7, "ten": "Tìm kiếm thông tin trên Internet", "khoa": "tin6-bai07-v5", "muctieu": ["Nêu được công dụng của máy tìm kiếm.", "Chọn được từ khoá, tìm và khai thác được thông tin."]};
const c=(t,q,o,a,h,ok)=>({k:'c',t,q,o,a:[].concat(a),h,ok});
const m=(t,q,cols,r,h,ok)=>({k:'m',t,q,cols,r,h,ok});
const f=(t,q,mau,tu)=>({k:'f',t,q,mau,tu});
const L='Phân biệt: vật em cầm, ký hiệu em thấy, điều em hiểu ra.',NHIN='Nhìn kỹ đồ vật đi cùng con số rồi chọn lại.',D='Chính xác! Con số đã cho em biết thêm một điều.';
const so=(t,o)=>c(t,'<span class="big">39</span> nghĩa là gì?',o,0,NHIN,D);
const DS=['Đúng','Sai'];
const H=t=>`<h3 class="muccon">${t}</h3>`,TTDL=['Thông tin','Dữ liệu'];
const bang=[['Hà Nội','43,8 11,2 73,2 39,0 157,2 200,7 438,6 298,3 248,3 177,1 23,8 65,9'],['Huế','201,0 126,6 34,1 119,2 127,9 134,2 258,7 78,2 216,6 325,9 484,5 560,5'],['Đà Nẵng','78,9 36,1 24,5 89,5 40,9 92,2 216,3 117,1 168,8 308,5 518,6 163,5']];
const P=[
{n:'1',t:'Khởi động',b:[canh([['🎵','Nghe một bài hát'],['🤔','Chỉ nhớ vài câu'],['🌐','Internet rất rộng'],['🔎','Tìm thế nào?']]),f('Dự đoán','Em sẽ làm gì để tìm được cả bài hát?')],chot:['Máy tìm kiếm giúp tìm nhanh trong kho thông tin khổng lồ.']},
{n:'2.1',t:'Tìm kiếm thông tin trên Internet',b:[canh([['⌨️','Gõ từ khoá'],['🔎','Máy tìm kiếm'],['🔗🔗🔗','Danh sách liên kết']]),
c('Máy tìm kiếm','Đâu là máy tìm kiếm? (chọn nhiều)',['google.com','bing.com','coccoc.com','Microsoft Word'],[0,1,2],''),
'<div class="kv">🔎 <b>vai trò của tầng ozon</b>: khoảng 52 900 kết quả<br>🔎 <b>“vai trò của tầng ozon”</b>: khoảng 1 510 kết quả</div>',
c('Ngoặc kép','So sánh hai lần tìm ở trên, dấu ngoặc kép có tác dụng gì?',['Thu hẹp phạm vi tìm kiếm','Mở rộng kết quả','Đổi màu chữ'],0,''),
m('Điền từ','',[['từ khoá','liên kết','tìm kiếm thông tin']],[['Máy tìm kiếm hỗ trợ … trên Internet','tìm kiếm thông tin'],['Kết quả là danh sách các …','liên kết'],['Cần chọn … phù hợp','từ khoá']],'')],
chot:['<b>Máy tìm kiếm</b> là website đặc biệt giúp tìm thông tin theo <b>từ khoá</b>.','Kết quả tìm kiếm là danh sách các liên kết: văn bản, hình ảnh, video.','Từ khoá phù hợp giúp tìm nhanh và chính xác.']},
{n:'2.2',t:'Thực hành khai thác thông tin',b:[canh([['🔎','Tìm'],['🗂️','Lọc: Images, News, Videos'],['📋','Sao chép'],['💾','Lưu, ghi nguồn']]),
m('Nút lệnh','Chọn thao tác cho mỗi việc.',[['Ctrl + C','Ctrl + V','Save image as','Enter']],[['Sao chép đoạn văn bản','Ctrl + C'],['Dán vào tệp','Ctrl + V'],['Lưu một hình ảnh','Save image as'],['Bắt đầu tìm','Enter']],''),
c('Chọn lọc','Kết quả đứng đầu danh sách có luôn đúng không?',['Không, vẫn cần chọn lọc','Luôn đúng','Đúng nếu có hình'],0,'')],chot:['Nhập từ khoá, nhấn Enter, lọc theo dạng, chọn lọc rồi sao chép và lưu.','Chọn thông tin chính xác, phù hợp và ghi rõ nguồn.']},
{n:'3',t:'Luyện tập',b:[c('Dạng kết quả','Kết quả tìm kiếm là danh sách liên kết dạng',['Văn bản','Hình ảnh','Video','Văn bản, hình ảnh, video'],3,''),c('Thu hẹp','Từ khoá nào thu hẹp nhất về lớp vỏ Trái Đất?',['Trái Đất','Lớp vỏ Trái Đất','“lớp vỏ Trái Đất”'],2,''),f('Đặt từ khoá','Viết từ khoá để tìm cách phòng chống đuối nước cho học sinh.')],chot:['Từ khoá càng cụ thể, kết quả càng sát.']},
{n:'4',t:'Vận dụng',b:[canh([['🏯','Văn Miếu'],['⛵','Vịnh Hạ Long']]),f('Thực hành','Tìm thông tin về Văn Miếu – Quốc Tử Giám, ghi một điều em biết và địa chỉ nguồn.'),c('Kiểm chứng AI','Gặp câu tóm tắt do AI tạo, em nên làm gì?',['So với một website uy tín','Chép ngay vào bài','Gửi cho cả lớp'],0,'')],chot:['AI có thể sai, cần kiểm tra trước khi dùng.']}];
hoanThien();
bo(`1 O Xếp các bước tìm lời bài hát.|Mở trình duyệt|Mở máy tìm kiếm|Gõ từ khoá|Chọn kết quả
2.1 C Từ khoá tốt để tìm cách trồng hoa hồng là|cách trồng hoa hồng|hoa|trồng
2.2 X Khi dùng hình tìm được cần (chọn nhiều)|Ghi nguồn|Kiểm tra quyền sử dụng|!Xoá tên tác giả
3 M Muốn loại kết quả nào?|Ảnh Vịnh Hạ Long=Images|Tin mới nhất=News|Đoạn phim=Videos`);
// Chốt kiến thức viết đầy đủ
P[0].chot[0]="Kho thông tin trên Internet rất lớn, máy tìm kiếm giúp em tìm ra nội dung cần thiết chỉ trong vài giây.";
P[1].chot[2]="Chọn từ khoá sát với điều cần hỏi sẽ giúp em tìm được kết quả nhanh và chính xác hơn.";
P[2].chot[1]="Hãy chọn thông tin đúng, phù hợp với việc đang làm và ghi rõ em lấy thông tin ấy ở đâu.";
P[3].chot[0]="Từ khoá càng cụ thể thì danh sách kết quả càng gần với điều em thật sự muốn tìm.";
P[4].chot[0]="Câu trả lời do AI tạo ra có thể sai, vì vậy em nên so sánh với nguồn uy tín trước khi sử dụng.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Em nghe được một bài hát rất hay ở quán gần nhà nhưng không biết tên, chỉ nhớ vài câu. Tối về, em muốn nghe lại cả bài.";
themTL(1,"Em chọn từ khoá nào để tìm cách bảo vệ mắt khi dùng máy tính? Vì sao?");
themTL(2,"Làm sao biết một kết quả tìm kiếm có đáng tin cậy?");
themTL(3,"Đặt từ khoá trong dấu ngoặc kép có tác dụng gì?");
(P[1].h=P[1].h||[]).push('b07');
