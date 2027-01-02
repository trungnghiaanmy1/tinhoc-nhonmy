const BAI_HOC={"khoi": 6, "so": 4, "ten": "Mặt tốt, mặt hạn chế và giới hạn của AI", "khoa": "ai6-bai4", "mon": "ai", "muctieu": ["Chỉ ra hai mặt của tính năng AI.", "Nêu tác động của AI với bản thân, gia đình.", "Biết việc con người làm phù hợp hơn AI."]};
const P=[
{n:"1",t:"Khởi động",b:[canh([["⚽", "Xem bóng đá"], ["📱", "Thêm video bóng đá"], ["❓", "Vì sao?"]])],chot:[],dan:"Khoa xem một video bóng đá, sau đó màn hình hiện thêm rất nhiều video bóng đá."},
{n:"2.1",t:"Hai mặt của gợi ý video",b:[canh([["👍", "Tiện"], ["🔒", "Thu thập dữ liệu"], ["⏰", "Xem lâu"]])],chot:["Tốt: tìm nhanh, đúng sở thích, có video học tập.", "Hạn chế: bị thu thập lịch sử và thời gian xem, dễ xem quá lâu, ít gặp nội dung khác."],kt:["Tốt: tìm nhanh, đúng sở thích, có video học tập.", "Hạn chế: bị thu thập lịch sử và thời gian xem, dễ xem quá lâu, ít gặp nội dung khác."]},
{n:"2.2",t:"AI trong nhà Khoa",b:[canh([["👨", "Bản đồ"], ["👩", "Mua sắm"], ["👵", "Nhắc thuốc"], ["👦", "Video"]])],chot:["AI tác động cả tích cực và tiêu cực đến bản thân và gia đình."],kt:["AI tác động cả tích cực và tiêu cực đến bản thân và gia đình."]},
{n:"2.3",t:"AI hay con người phù hợp hơn?",b:[canh([["🧮", "Tính nhanh"], ["❤️", "Thấu hiểu"], ["🎨", "Sáng tạo"], ["🧩", "Phức tạp"]])],chot:["AI phù hợp: tính nhanh, tìm đường, lọc ảnh.", "Con người phù hợp: an ủi, sáng tác từ trải nghiệm riêng, quyết định tình huống phức tạp."],kt:["AI phù hợp: tính nhanh, tìm đường, lọc ảnh.", "Con người phù hợp: an ủi, sáng tác từ trải nghiệm riêng, quyết định tình huống phức tạp."]},
{n:"3",t:"Luyện tập",b:[canh([["🙂", "Khuôn mặt"], ["🎙️", "Giọng nói"], ["🗺️", "Bản đồ"]])],chot:[]},
{n:"4",t:"Vận dụng",b:[canh([["🏠", "AI trong nhà em"]])],chot:[]}
];
bo(`2.1 M Tính năng gợi ý video có mặt tốt và mặt chưa tốt. Mỗi ý dưới đây thuộc mặt nào?|Tìm nhanh video học đá bóng=Tích cực|Ghi lại lịch sử xem=Hạn chế|Quên xem video bài học=Hạn chế
2.1 X Cách giảm hạn chế (chọn nhiều)|Tắt tự động phát|Xoá lịch sử xem|!Xem liên tục
2.1 C Ứng dụng gợi ý dựa vào|Video đã xem, lượt thích, từ khoá|Chiều cao của em|Màu vỏ máy
2.2 M Gia đình Khoa dùng các công cụ AI sau. Mỗi công cụ gây ra điều gì?|Bản đồ=Đi đường nhanh hơn|Gợi ý mua sắm=Dễ mua đồ không cần|Trợ lí giọng nói=Nhắc bà giờ uống thuốc
2.2 C Tác động tiêu cực với gia đình là|Ít trò chuyện với nhau|Đi đường nhanh hơn|Bà được nhắc giờ
2.2 C Trợ lí nghe nhầm giờ uống thuốc, gia đình nên|Kiểm tra lại giờ nhắc|Tin máy|Bỏ uống thuốc
2.3 M Mỗi việc dưới đây nên để AI hay con người làm chính?|Tính một bảng nhiều số=AI|An ủi bạn đang buồn=Con người|Lọc ảnh có con mèo=AI|Quyết định khi bà mệt đột ngột=Con người
2.3 C Em gái buồn vì cãi nhau với bạn, ai nên an ủi?|Người thân|Trợ lí ảo|Ứng dụng video
3 C Hạn chế của mở khoá bằng khuôn mặt là|Lưu dữ liệu khuôn mặt, có lúc nhận sai|Mở quá nhanh|Không cần nhớ mật khẩu
3 C Lợi ích của bản đồ chỉ đường là|Tìm đường nhanh|Luôn đúng tuyệt đối|Không cần nhìn đường
3 C Việc quan trọng trong gia đình nên|Do con người quyết định|Giao hẳn cho AI|Bốc thăm`);
themTL(0,"Vì sao máy biết Khoa thích gì? Em thấy tiện hay phiền?");P[0].b.at(-1).g="Nghĩ xem ứng dụng ghi lại được điều gì sau mỗi lần xem.";
themTL(1,"Nên để gợi ý video luôn bật không? Nêu một lí do và một dẫn chứng.");P[1].b.at(-1).g="Cân cả mặt được và mặt mất từ nhật kí của Khoa.";
themTL(2,"Nêu một tác động tốt và một tác động xấu của AI trong nhà em.");P[2].b.at(-1).g="Nhớ xem mỗi người trong nhà hay dùng gì.";
themTL(3,"Vì sao lời chúc mẹ từ kỉ niệm nên do em viết?");P[3].b.at(-1).g="Máy có trải qua kỉ niệm đó không?";
themTL(5,"Nêu một việc ở nhà nên để con người làm, lí do, và AI có thể hỗ trợ phần nào.");P[5].b.at(-1).g="Nghĩ đến cảm xúc, sáng tạo hoặc tình huống bất ngờ.";
bo(`2.1 C Nhờ AI giải thích chỗ khó rồi tự làm bài là cách học trung thực. Đúng hay sai?|Đúng|Sai
2.2 C Ghép mặt bạn vào ảnh khác để đùa thì không làm hại ai. Đúng hay sai?|Sai|Đúng
2.2 C Muốn dùng đoạn ghi âm giọng của bạn, em cần|Được bạn đồng ý|Cắt ghép trước|Giấu bạn
3 C Bài thuyết trình có hình do AI tạo, em nên|Ghi rõ hình do AI tạo|Nói là tự chụp|Không cần kiểm tra
3 C Khi làm bài kiểm tra, em được nhờ AI trả lời nếu không ai thấy. Đúng hay sai?|Sai|Đúng`);
