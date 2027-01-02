const BAI_HOC={"khoi": 6, "so": 5, "ten": "Bên trong một công cụ AI", "khoa": "ai6-bai5", "mon": "ai", "muctieu": ["Nêu hai thành phần để dạy AI: dữ liệu và thuật toán.", "Mô tả các bước hoạt động của trợ lí ảo."]};
const P=[
{n:"1",t:"Khởi động",b:[canh([["🗣️", "Mở bài hát"], ["📢", "Ồn ào"], ["🌦️", "Mở thời tiết"]])],chot:[],dan:"Giữa lúc ồn, Hà nói “Mở bài hát thiếu nhi” nhưng trợ lí lại mở dự báo thời tiết."},
{n:"2.1",t:"Dạy máy cần gì?",b:[canh([["📚", "Dữ liệu"], ["⚙️", "Thuật toán"], ["🎯", "Dự đoán"]])],chot:["Dữ liệu: các ví dụ cho máy học.", "Thuật toán: phương pháp để máy học từ dữ liệu.", "Ví dụ ít, đơn điệu thì máy dễ đoán sai."],kt:["Dữ liệu: các ví dụ cho máy học.", "Thuật toán: phương pháp để máy học từ dữ liệu.", "Ví dụ ít, đơn điệu thì máy dễ đoán sai."]},
{n:"2.2",t:"Trợ lí ảo làm việc thế nào?",b:[canh([["🎤", "Nghe"], ["🔤", "Thành chữ"], ["🧠", "Hiểu"], ["🔎", "Tìm"], ["🔊", "Trả lời"]])],chot:["Các bước: nhận giọng nói → chuyển thành văn bản → xử lí để hiểu yêu cầu → tìm câu trả lời → trả lời.", "Có thể gói thành: đầu vào → xử lí → đầu ra."],kt:["Các bước: nhận giọng nói → chuyển thành văn bản → xử lí để hiểu yêu cầu → tìm câu trả lời → trả lời.", "Có thể gói thành: đầu vào → xử lí → đầu ra."]},
{n:"3",t:"Luyện tập",b:[canh([["🔍", "Tìm lỗi"]])],chot:[]},
{n:"4",t:"Vận dụng",b:[canh([["📥", "Đầu vào"], ["⚙️", "Xử lí"], ["📤", "Đầu ra"]])],chot:[]}
];
bo(`2.1 M Em đang dạy máy nhận biết các loại quả. Mỗi thứ dưới đây đóng vai trò gì?|Ảnh quả có tên=Dữ liệu|Cách tìm đặc điểm chung=Thuật toán|Tên quả máy đoán=Kết quả
2.1 C Hai thành phần chính để huấn luyện AI là|Dữ liệu và thuật toán|Màn hình và loa|Chuột và bàn phím
2.1 C Để máy đoán táo tốt hơn, ta nên|Thêm ảnh táo nhiều màu, nhiều cỡ|Bớt ảnh|Chỉ giữ táo đỏ
2.2 O Sắp xếp các bước hoạt động của trợ lí ảo|Nhận giọng nói|Chuyển thành văn bản|Hiểu yêu cầu|Tìm câu trả lời|Đưa ra câu trả lời
2.2 C Em nói “con cá” mà máy ghi “con gà”, lỗi ở bước|Chuyển giọng nói thành văn bản|Tìm câu trả lời|Đưa ra câu trả lời
2.2 C Máy ghi đúng “đặt báo thức” nhưng lại gọi điện, lỗi ở bước|Hiểu yêu cầu|Nhận giọng nói|Chuyển thành văn bản
3 C Đầu vào của ứng dụng nhận biết cây là|Ảnh lá cây|Tên cây|Loa
3 C Đầu ra của công cụ dịch là|Câu đã dịch|Câu gốc|Bàn phím
3 C Công cụ AI có thể sai vì|Dữ liệu thiếu hoặc xử lí nhầm|Nó cố ý|Màn hình nhỏ`);
themTL(0,"Vì sao trợ lí làm sai yêu cầu của Hà?");P[0].b.at(-1).g="Nghĩ xem máy nghe được gì trong chỗ ồn.";
themTL(1,"Dữ liệu và thuật toán khác nhau thế nào?");P[1].b.at(-1).g="Liên hệ việc học: tài liệu học và cách học.";
themTL(2,"Em làm gì để trợ lí ảo ít nghe nhầm hơn?");P[2].b.at(-1).g="Xét người nói và môi trường xung quanh.";
themTL(4,"Chọn công cụ dịch hoặc nhận biết cây: mô tả đầu vào, xử lí, đầu ra và điều cần kiểm tra.");P[4].b.at(-1).g="Đi lần lượt theo mũi tên từ thứ em đưa vào.";
bo(`2.1 C Thuật toán là cách để máy học từ dữ liệu. Đúng hay sai?|Đúng|Sai
2.1 C Dữ liệu dạy máy nhận tiếng nói là|Các đoạn ghi âm|Ảnh phong cảnh|Bàn phím
2.1 C Chỉ cho máy xem một quả chuối thì máy đã đủ giỏi. Đúng hay sai?|Sai|Đúng
2.2 C Bước đầu tiên khi em hỏi trợ lí ảo bằng lời là|Nhận giọng nói|Đưa ra câu trả lời|Tìm câu trả lời
2.2 C Trợ lí ảo cần hiểu yêu cầu trước khi tìm câu trả lời. Đúng hay sai?|Đúng|Sai
3 C Máy nghe nhầm vì quạt quá ồn. Em nên|Nói rõ ở nơi yên tĩnh hơn|Đập vào máy|Bỏ qua
3 X Một công cụ AI hoạt động gồm những phần nào? (chọn nhiều)|Đầu vào|Xử lí|Đầu ra|!Màu vỏ
3 C Công cụ AI không bao giờ trả lời sai. Đúng hay sai?|Sai|Đúng`);
