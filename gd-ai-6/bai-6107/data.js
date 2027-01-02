const BAI_HOC={"khoi": 6, "so": 7, "ten": "Lựa chọn sử dụng AI phù hợp", "khoa": "ai6-bai7", "mon": "ai", "muctieu": ["Biết tình huống nên, cần cân nhắc, không nên dùng AI."]};
const P=[
{n:"1",t:"Khởi động",b:[canh([["📖", "Bài văn tả mẹ"], ["🌙", "Đã tối"], ["🤖", "Nhờ AI?"]])],chot:[],dan:"Tối nay Nam chưa làm bài văn tả mẹ và định nhờ AI viết hộ."},
{n:"2.1",t:"Ba câu hỏi trước khi dùng AI",b:[canh([["📘", "Giúp học?"], ["🔒", "An toàn?"], ["🔍", "Kiểm tra được?"]])],chot:["Dùng AI giúp mình học hay làm thay mình?", "Có lộ thông tin cá nhân hoặc gây hại cho ai không?", "Nếu sai thì hậu quả thế nào, mình kiểm tra được không?", "Từ đó xếp: Nên dùng, Cần cân nhắc, Không nên dùng."],kt:["Dùng AI giúp mình học hay làm thay mình?", "Có lộ thông tin cá nhân hoặc gây hại cho ai không?", "Nếu sai thì hậu quả thế nào, mình kiểm tra được không?", "Từ đó xếp: Nên dùng, Cần cân nhắc, Không nên dùng."]},
{n:"3",t:"Luyện tập",b:[canh([["🟢", "Nên"], ["🟡", "Cân nhắc"], ["🔴", "Không"]])],chot:[]},
{n:"4",t:"Vận dụng",b:[canh([["🙋", "Lựa chọn của em"]])],chot:[]}
];
bo(`2.1 M Xếp tình huống vào nhóm|Tra từ mới rồi xem lại từ điển=Nên dùng|Gợi ý ý tưởng báo tường=Cần cân nhắc|Làm hộ bài kiểm tra=Không nên dùng
2.1 C Bị sốt, hỏi AI uống thuốc gì rồi tự uống|Không nên, phải báo người lớn|Nên làm|Được nếu AI trả lời nhanh
2.1 X Câu hỏi cần đặt ra trước khi dùng AI (chọn nhiều)|Có làm thay việc học không?|Có lộ thông tin không?|!Máy màu gì?
3 C Nhờ AI đọc đoạn tiếng Anh để luyện nghe|Nên dùng|Không nên dùng
3 C Gửi ảnh và địa chỉ nhà cho ứng dụng lạ|Không nên dùng|Nên dùng|Cần cân nhắc
3 C Nhờ AI viết thư xin lỗi bạn|Cần cân nhắc: lời xin lỗi nên là của em|Nên chép nguyên|Nên gửi mà không đọc`);
themTL(0,"Em khuyên Nam thế nào? Vì sao?");P[0].b.at(-1).g="Bài văn tả mẹ cần những gì chỉ Nam mới có?";
themTL(1,"Với một việc “cần cân nhắc”, em làm gì để dùng cho đúng?");P[1].b.at(-1).g="Nghĩ đến phần nào máy giúp, phần nào em tự làm.";
themTL(2,"Nêu một việc không nên dùng AI và cách làm thay thế.");P[2].b.at(-1).g="Nghĩ đến người hoặc nguồn có thể giúp em.";
themTL(3,"Tuần này em định dùng AI vào việc gì? Trả lời ba câu hỏi cho việc đó.");P[3].b.at(-1).g="Đi lần lượt từng câu trong ba câu hỏi.";
bo(`2.1 C Câu hỏi “Sai thì hậu quả thế nào?” giúp em|Cân nhắc rủi ro trước khi dùng|Chọn màu máy|Làm bài nhanh hơn
2.1 C Tình huống nào nên dùng AI?|Gợi ý cách luyện đọc rồi tự luyện|Nhờ làm bài thi hộ|Nhờ viết lời nói dối
2.1 C Khi không chắc có nên dùng AI, em nên|Hỏi thầy cô hoặc người lớn|Cứ dùng thử với thông tin riêng|Làm theo bạn bè`);
bo(`3 C Dùng AI gợi ý ý tưởng rồi tự chọn lọc là cần cân nhắc khi dùng. Đúng hay sai?|Đúng|Sai
3 C Gửi địa chỉ nhà cho ứng dụng lạ để được trả lời nhanh là nên làm. Đúng hay sai?|Sai|Đúng`);
