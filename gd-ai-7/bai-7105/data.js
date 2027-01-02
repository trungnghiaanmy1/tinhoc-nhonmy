const BAI_HOC={"khoi": 7, "so": 5, "ten": "Sử dụng AI có trách nhiệm và khai báo trung thực", "khoa": "ai7-bai5", "mon": "ai", "muctieu": ["Cam kết dùng AI có trách nhiệm.", "Khai báo trung thực khi dùng AI trong sản phẩm học tập."]};
const P=[
{n:"1",t:"Khởi động",b:[canh([["💡", "AI gợi ý dàn ý"], ["✍️", "Tự viết"], ["❓", "Có cần nói?"]])],chot:[],dan:"Minh nhờ AI gợi ý dàn ý rồi tự viết cả bài văn."},
{n:"2.1",t:"Khai báo năm ý",b:[canh([["1️⃣", "Công cụ"], ["2️⃣", "Phần nào"], ["3️⃣", "Mức dùng"], ["4️⃣", "Đã kiểm tra"], ["5️⃣", "Chịu trách nhiệm"]])],chot:["Khai báo gồm: công cụ; dùng vào phần nào, để làm gì; mức dùng; em đã kiểm tra, sửa gì; em chịu trách nhiệm.", "Mức dùng: gợi ý ý tưởng; góp ý, sửa; tạo một phần nội dung."],kt:["Khai báo gồm: công cụ; dùng vào phần nào, để làm gì; mức dùng; em đã kiểm tra, sửa gì; em chịu trách nhiệm.", "Mức dùng: gợi ý ý tưởng; góp ý, sửa; tạo một phần nội dung."]},
{n:"2.2",t:"Viết khai báo và góp ý",b:[canh([["📝", "Viết"], ["👀", "Bạn góp ý"], ["🔧", "Sửa"]])],chot:["Khai báo phải đúng với việc đã làm.", "Dùng bảng kiểm năm ý để góp ý cho bạn."],kt:["Khai báo phải đúng với việc đã làm.", "Dùng bảng kiểm năm ý để góp ý cho bạn."]},
{n:"3",t:"Luyện tập: Cam kết",b:[canh([["✍️", "Đoạn viết"], ["🎤", "Hùng biện"], ["🖼️", "Áp phích"]])],chot:[]},
{n:"4",t:"Vận dụng",b:[canh([["📌", "Dùng ngay"]])],chot:[]}
];
bo(`2.1 X Một khai báo tốt cần có (chọn nhiều)|Tên công cụ|Dùng vào phần nào|Em đã kiểm tra, sửa gì|!Giá tiền điện thoại
2.1 C Khai báo nào tốt nhất?|Em dùng AI gợi ý dàn ý, đã sửa và tự viết, em chịu trách nhiệm|Em có dùng AI|Em không dùng gì (dù có dùng)
2.1 C Khai báo sai sự thật còn tệ hơn khai báo ngắn. Đúng hay sai?|Đúng|Sai
2.1 C AI tạo hình minh hoạ cho bài thuyết trình. Mức dùng là|Tạo một phần nội dung|Không dùng|Chỉ sửa chính tả
2.1 C Đã khai báo thì AI chịu trách nhiệm thay em. Đúng hay sai?|Sai|Đúng
2.2 C Em dùng AI sửa lỗi đoạn tiếng Anh. Câu khai báo đúng là|AI sửa lỗi ngữ pháp, em đã xem lại từng chỗ|Em tự làm hoàn toàn|AI viết cả bài
2.2 C Góp ý cho bạn là chỉ ra ý còn thiếu một cách lịch sự. Đúng hay sai?|Đúng|Sai
2.2 C Bạn khai báo thiếu phần đã kiểm tra. Em góp ý|Bổ sung em đã kiểm tra và sửa gì|Xoá khai báo|Không nói gì
3 C Sản phẩm cam kết nên thể hiện|Việc sẽ làm và việc khai báo|Tên công cụ đắt nhất|Lời khen AI
3 C Áp phích cam kết nên ngắn gọn, dễ đọc. Đúng hay sai?|Đúng|Sai
3 C Chỉ cần khai báo khi thầy cô phát hiện. Đúng hay sai?|Sai|Đúng`);
themTL(0,"Minh có cần nói là mình đã dùng AI không? Vì sao?");P[0].b.at(-1).g="Nghĩ xem người đọc bài cần biết điều gì.";
themTL(3,"Viết lời cam kết dùng AI có trách nhiệm trong học tập.");P[3].b.at(-1).g="Nêu việc làm cụ thể, có nhắc đến khai báo.";
themTL(4,"Viết khai báo cho một bài em làm có AI hỗ trợ (giả định cũng được).");P[4].b.at(-1).g="Đi lần lượt đủ năm ý.";
themTL(P.findIndex(p=>p.n==='2.2'),"Vì sao khai báo phải đúng với việc đã làm?");P.find(p=>p.n==='2.2').b.at(-1).g="Nghĩ đến lòng tin của thầy cô và bạn bè.";
