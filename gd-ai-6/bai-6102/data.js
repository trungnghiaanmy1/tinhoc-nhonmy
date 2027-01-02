const BAI_HOC={"khoi": 6, "so": 2, "ten": "Học tập, kiểm chứng và ra quyết định với AI", "khoa": "ai6-bai2", "mon": "ai", "muctieu": ["Kiểm tra kết quả của AI trước khi dùng.", "Ra quyết định có AI hỗ trợ, nói được lí do.", "Dùng AI đúng cách để học tốt hơn."]};
const P=[
{n:"1",t:"Khởi động",b:[canh([["🤖", "AI trả lời"], ["🌍", "24 giờ?"], ["🤔", "Tin không?"]])],chot:[],dan:"AI nói: “Trái Đất quay một vòng quanh Mặt Trời hết khoảng 24 giờ.”"},
{n:"2.1",t:"Kiểm tra trước khi dùng",b:[canh([["📖", "Đối chiếu"], ["📝", "Ghi nguồn"], ["⚖️", "So sánh"], ["✅", "Dùng, sửa, bỏ"]])],chot:["Đối chiếu câu trả lời của AI với SGK, nguồn tin cậy hoặc hỏi thầy cô.", "Ghi nguồn, so sánh, rồi tự quyết định: dùng, sửa hay bỏ."],kt:["Đối chiếu câu trả lời của AI với SGK, nguồn tin cậy hoặc hỏi thầy cô.", "Ghi nguồn, so sánh, rồi tự quyết định: dùng, sửa hay bỏ."]},
{n:"2.2",t:"AI gợi ý, con người quyết định",b:[canh([["🔁", "Nêu lại gợi ý"], ["🤔", "Cân nhắc"], ["✅", "Lựa chọn"]])],chot:["Ba bước: nêu lại gợi ý → cân nhắc → lựa chọn và nói lí do.", "Người dùng là người quyết định."],kt:["Ba bước: nêu lại gợi ý → cân nhắc → lựa chọn và nói lí do.", "Người dùng là người quyết định."]},
{n:"2.3",t:"Dùng AI để học tốt hơn",b:[canh([["🎯", "Hỏi rõ"], ["🔒", "Không lộ thông tin"], ["🔍", "Kiểm tra"], ["🗣️", "Nói lại"]])],chot:["Hỏi rõ mục đích, không đưa thông tin cá nhân.", "Kiểm tra lại, hiểu và nói bằng lời của mình.", "AI có thể giải thích dễ hiểu, gợi ý bài luyện, giúp mở rộng hiểu biết.", "Chỉ dùng công cụ phù hợp lứa tuổi, có người lớn hướng dẫn."],kt:["Hỏi rõ mục đích, không đưa thông tin cá nhân.", "Kiểm tra lại, hiểu và nói bằng lời của mình.", "AI có thể giải thích dễ hiểu, gợi ý bài luyện, giúp mở rộng hiểu biết.", "Chỉ dùng công cụ phù hợp lứa tuổi, có người lớn hướng dẫn."]},
{n:"3",t:"Luyện tập",b:[canh([["📚", "Sắp kiểm tra"], ["⏰", "23 giờ"], ["✍️", "30 bài"]])],chot:[]},
{n:"4",t:"Vận dụng",b:[canh([["📓", "Nhật kí học cùng AI"]])],chot:[]}
];
bo(`2.1 C AI nói người lãnh đạo trận Bạch Đằng năm 938 là Lý Thường Kiệt. Em nên|Đối chiếu SGK rồi sửa lại|Chép ngay|Tin vì máy nói chắc chắn
2.1 C AI tính chu vi hình chữ nhật 8 cm × 5 cm là 40 cm. Kết quả này|Sai, cần sửa|Đúng|Không thể kiểm tra
2.1 X Nguồn dùng để đối chiếu là (chọn nhiều)|Sách giáo khoa|Thầy cô|!Lời đồn trên mạng
2.2 O Sắp xếp các bước ra quyết định với AI|Nêu lại gợi ý|Cân nhắc|Lựa chọn và nói lí do
2.2 M AI đưa ra gợi ý, em cần xem thêm điều gì trước khi làm theo? Hãy ghép mỗi gợi ý với điều phù hợp.|Bản đồ gợi ý đường ngắn=Ngập nước, đường cấm|Ứng dụng đề xuất bài luyện=Phần em còn yếu|Dự báo có mưa=Trời thực tế
2.2 C Ứng dụng đề xuất bài luyện tiếng Anh, ai quyết định học bài nào?|Người học|Ứng dụng|Máy chủ
2.3 C Câu hỏi nào rõ mục đích nhất?|Giải thích cho học sinh lớp 6 vì sao có ngày và đêm|Nói gì đi|Trái Đất
2.3 C Khi hỏi AI, em không nên đưa|Họ tên, địa chỉ của mình|Tên môn học|Nội dung bài
3 C AI gợi ý Minh thức đến 23 giờ làm thêm 30 bài. Lựa chọn hợp lí là|Làm ít bài đúng phần yếu và ngủ đúng giờ|Làm theo ngay|Không ôn gì cả
3 C Minh nên hỏi ý kiến|Người lớn hoặc thầy cô|Người lạ trên mạng|Không cần ai
3 C Người chịu trách nhiệm về lựa chọn là|Minh|AI|Chiếc máy tính`);
themTL(0,"Em có tin câu này không? Làm sao biết đúng hay sai?");P[0].b.at(-1).g="Nhớ lại em đã học về ngày, đêm và năm ở đâu.";
themTL(1,"Vì sao phải kiểm tra cả khi AI trả lời rất trôi chảy?");P[1].b.at(-1).g="Câu chữ hay có bảo đảm nội dung đúng không?";
themTL(2,"Nêu một ví dụ AI gợi ý còn em là người quyết định.");P[2].b.at(-1).g="Nghĩ đến lúc đi đường, học bài hoặc giải trí.";
themTL(3,"Sau khi AI giải thích, em làm gì để biết mình đã hiểu?");P[3].b.at(-1).g="Thử nghĩ cách em giảng lại cho bạn.";
themTL(5,"Nhật kí học cùng AI: em hỏi gì, đối chiếu ở đâu, dùng, sửa hay bỏ, vì sao?");P[5].b.at(-1).g="Chọn một nội dung đang học rồi đi lần lượt từng ý.";
bo(`2.1 C AI có thể học từ hình ảnh, chữ viết và âm thanh. Đúng hay sai?|Đúng|Sai
2.2 C Dữ liệu càng sai thì AI đoán càng đúng. Đúng hay sai?|Sai|Đúng
2.2 C Trước khi chụp ảnh bạn để làm dữ liệu, em phải|Xin phép bạn|Chụp lén|Đổi tên bạn
3 C Muốn máy nhận ra chữ viết tay của nhiều người, nên thu thập|Chữ của nhiều người khác nhau|Chữ của một người|Ảnh con mèo
3 C Mật khẩu là thông tin nên giữ kín, không đưa vào ứng dụng lạ. Đúng hay sai?|Đúng|Sai`);
