const BAI_HOC={"khoi": 7, "so": 4, "ten": "Đánh giá ứng dụng và xây dựng môi trường AI có đạo đức", "khoa": "ai7-bai4", "mon": "ai", "muctieu": ["Nêu tiêu chí đánh giá một ứng dụng AI.", "Nêu hành động góp phần xây dựng môi trường AI có đạo đức."]};
const P=[
{n:"1",t:"Khởi động",b:[canh([["📱", "BạnThân AI"], ["🆓", "Miễn phí"], ["📇", "Đòi danh bạ, ảnh, micro"]])],chot:[],dan:"Ứng dụng “BạnThân AI” miễn phí, trò chuyện rất vui, nhưng đòi xem danh bạ, ảnh và dùng micro."},
{n:"2.1",t:"Năm tiêu chí đánh giá",b:[canh([["🔒", "Riêng tư"], ["🛡️", "An toàn"], ["🔍", "Minh bạch"], ["⚖️", "Công bằng"], ["🎂", "Lứa tuổi"]])],chot:["Riêng tư: chỉ xin quyền cần thiết. An toàn: không có nội dung, lời khuyên gây hại.", "Minh bạch: nói rõ là AI, dùng dữ liệu vào đâu. Công bằng: không đối xử khác biệt.", "Phù hợp lứa tuổi và có người chịu trách nhiệm: ghi độ tuổi, nơi báo lỗi."],kt:["Riêng tư: chỉ xin quyền cần thiết. An toàn: không có nội dung, lời khuyên gây hại.", "Minh bạch: nói rõ là AI, dùng dữ liệu vào đâu. Công bằng: không đối xử khác biệt.", "Phù hợp lứa tuổi và có người chịu trách nhiệm: ghi độ tuổi, nơi báo lỗi."]},
{n:"2.2",t:"Hành động của người dùng",b:[canh([["🚩", "Báo cáo lỗi"], ["🙅", "Không dùng app độc hại"], ["❓", "Yêu cầu minh bạch"]])],chot:["Báo cáo lỗi; không dùng ứng dụng độc hại; yêu cầu minh bạch.", "Nhờ đó ứng dụng được sửa, bớt người bị hại."],kt:["Báo cáo lỗi; không dùng ứng dụng độc hại; yêu cầu minh bạch.", "Nhờ đó ứng dụng được sửa, bớt người bị hại."]},
{n:"3",t:"Luyện tập: Thẩm định ứng dụng",b:[canh([["⚡", "Đáp án ngay"], ["📢", "Nhiều quảng cáo"], ["🔞", "13+"], ["🚫", "Không nút báo lỗi"]])],chot:[]},
{n:"4",t:"Vận dụng",b:[canh([["🤝", "Cam kết"]])],chot:[]}
];
bo(`2.1 M Mỗi câu hỏi sau thuộc tiêu chí nào khi đánh giá ứng dụng?|Chỉ xin quyền cần thiết không?=Riêng tư|Có lời khuyên gây hại không?=An toàn|Có nói rõ là AI không?=Minh bạch|Có đối xử khác biệt với ai không?=Công bằng
2.1 C Ứng dụng trò chuyện đòi xem danh bạ. Tiêu chí bị nghi ngờ là|Riêng tư|Màu sắc|Tốc độ
2.1 C Ứng dụng giấu việc người đang trò chuyện là AI thì vẫn minh bạch. Đúng hay sai?|Sai|Đúng
2.1 C Ứng dụng không ghi độ tuổi và không có chỗ báo lỗi. Đó là thiếu|Phù hợp lứa tuổi và người chịu trách nhiệm|Dung lượng|Âm thanh
2.1 C Khi nhận xét ứng dụng, em nên chỉ ra dấu hiệu cụ thể làm căn cứ. Đúng hay sai?|Đúng|Sai
2.1 C Với “BạnThân AI” đòi quá nhiều quyền, kết luận hợp lí là|Chưa nên dùng|Nên dùng ngay|Rủ cả lớp dùng
2.2 M Gặp mỗi chuyện sau, em nên làm gì?|AI trả lời sai=Bấm báo cáo lỗi|Ứng dụng tạo ảnh bôi nhọ bạn=Không dùng, báo thầy cô|Không nói rõ dữ liệu dùng làm gì=Yêu cầu giải thích, cùng người lớn tắt quyền
2.2 C Báo cáo lỗi giúp ứng dụng được sửa tốt hơn. Đúng hay sai?|Đúng|Sai
2.2 C Thấy bạn dùng ứng dụng tạo ảnh bôi nhọ người khác, em|Khuyên bạn dừng và báo thầy cô|Xin dùng ké|Chia sẻ ảnh
2.2 X Việc góp phần xây dựng môi trường AI có đạo đức (chọn nhiều)|Báo cáo lỗi|Yêu cầu minh bạch|!Lan truyền ảnh giả
2.2 C Một học sinh thì không làm được gì để môi trường AI tốt hơn. Đúng hay sai?|Sai|Đúng
3 C “GiảiBàiNhanh AI” đưa đáp án ngay, không giải thích. Em dễ bị|Không hiểu bài, lệ thuộc|Giỏi hơn|Cao hơn
3 C Em chưa đủ 13 tuổi vẫn nên tự ý tải ứng dụng ghi 13+. Đúng hay sai?|Sai|Đúng
3 X Nên đề xuất ứng dụng này bổ sung gì? (chọn nhiều)|Phần giải thích cách làm|Nút báo lỗi|!Thêm quảng cáo
3 C Kết luận hợp lí về ứng dụng này là|Cân nhắc, chưa nên dùng|Rất an toàn|Dùng trong giờ kiểm tra
3 C Quảng cáo quá nhiều có thể làm người học mất tập trung. Đúng hay sai?|Đúng|Sai`);
themTL(0,"Em có tải ứng dụng này không? Vì sao?");P[0].b.at(-1).g="So cái em được với cái ứng dụng lấy đi.";
themTL(1,"Chọn một tiêu chí em cho là quan trọng nhất và giải thích.");P[1].b.at(-1).g="Nghĩ xem nếu thiếu tiêu chí đó thì ai bị hại.";
themTL(2,"Kể một hành động em có thể làm ngay: khi nào, làm gì, có tác dụng gì?");P[2].b.at(-1).g="Nhớ một lần em gặp nội dung không ổn trên mạng.";
themTL(3,"Viết hai góp ý để ứng dụng này tốt hơn.");P[3].b.at(-1).g="Dựa vào các tiêu chí ứng dụng còn thiếu.";
themTL(4,"Viết thẻ cam kết của em khi chọn và dùng ứng dụng AI.");P[4].b.at(-1).g="Bắt đầu bằng “Em sẽ…”, nêu việc làm được thật.";
