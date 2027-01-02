const BAI_HOC={"khoi": 7, "so": 7, "ten": "Phát hiện ý tưởng dự án AI từ thực tiễn", "khoa": "ai7-bai7", "mon": "ai", "muctieu": ["Nêu vấn đề có thể cải thiện bằng AI và mô tả phạm vi."]};
const P=[
{n:"1",t:"Khởi động",b:[canh([["📅", "Hỏi lại lịch học"], ["♻️", "Rác lẫn lộn"], ["📚", "Khó tìm sách"]])],chot:[],dan:"Ở trường có ba chuyện hay gặp: hỏi lại lịch học nhiều lần, rác tái chế lẫn rác thường, sách thư viện khó tìm."},
{n:"2.1",t:"Từ vấn đề đến ý tưởng",b:[canh([["❗", "Vấn đề"], ["📥", "Dữ liệu vào"], ["🤖", "AI làm gì"], ["👥", "Ai dùng, ai kiểm tra"]])],chot:["Sơ đồ bốn khâu: vấn đề → dữ liệu vào → AI làm gì → ai dùng, ai kiểm tra.", "Mô tả vấn đề: ai gặp, ở đâu và khi nào, biểu hiện, giải quyết phần nào (phạm vi)."],kt:["Sơ đồ bốn khâu: vấn đề → dữ liệu vào → AI làm gì → ai dùng, ai kiểm tra.", "Mô tả vấn đề: ai gặp, ở đâu và khi nào, biểu hiện, giải quyết phần nào (phạm vi)."]},
{n:"2.2",t:"Phạm vi vừa sức",b:[canh([["🎯", "Rõ đối tượng"], ["📏", "Vừa sức"], ["✅", "Có người kiểm tra"]])],chot:["Phạm vi nói rõ dự án làm phần nào, chưa làm phần nào."],kt:["Phạm vi nói rõ dự án làm phần nào, chưa làm phần nào."]},
{n:"3",t:"Luyện tập: Tìm chỗ hở",b:[canh([["🕳️", "Chỗ hở"], ["🔎", "Bằng chứng"], ["🔧", "Cách sửa"]])],chot:[]},
{n:"4",t:"Vận dụng",b:[canh([["💡", "Ý tưởng của em"]])],chot:[]}
];
bo(`2.1 O Sắp xếp sơ đồ ý tưởng dự án|Nêu vấn đề|Xác định dữ liệu vào|Nói rõ AI làm gì|Chọn người dùng và người kiểm tra
2.1 M Dự án chatbot trả lời lịch học. Mỗi mục sau là phần nào?|Hay hỏi lại lịch học=Vấn đề|Thời khoá biểu, nội quy=Dữ liệu vào|Trả lời câu hỏi=Việc AI làm|Giáo viên=Người kiểm tra
2.1 C “Học sinh lớp 7 hay quên lịch vào đầu tuần” nêu được|Ai gặp và khi nào|Giá tiền|Tên máy
2.1 C Một dự án nên giải quyết mọi vấn đề của trường cùng lúc. Đúng hay sai?|Sai|Đúng
2.1 C Dữ liệu vào cho máy phân loại rác là|Ảnh các loại rác|Bảng điểm|Bài hát
2.2 C Phạm vi nào vừa sức học sinh?|Hỏi – đáp nội quy cho khối 6|Giải quyết mọi câu hỏi của cả nước|Thay hết giáo viên
2.2 C Dự án có AI vẫn cần người kiểm tra kết quả. Đúng hay sai?|Đúng|Sai
2.2 C Dự án tìm sách thư viện, người dùng chính là|Học sinh đến thư viện|Máy in|Người qua đường
3 C Lịch học đổi mà chatbot chưa cập nhật. Cách sửa là|Giao người cập nhật hằng tuần|Để nguyên|Cấm hỏi lịch
3 C Góp ý cho nhóm bạn nên kèm bằng chứng và cách sửa. Đúng hay sai?|Đúng|Sai
3 C Chatbot trả lời sai nội quy, người cần kiểm tra là|Giáo viên phụ trách|Không ai|Người lạ`);
themTL(0,"Em muốn cải thiện việc nào nhất? Vì sao?");P[0].b.at(-1).g="Nghĩ xem việc nào nhiều người gặp và gặp thường xuyên.";
themTL(3,"Tìm một chỗ hở của ý tưởng “máy nhắc lịch học” và cách sửa.");P[3].b.at(-1).g="Nghĩ đến lúc thông tin thay đổi hoặc máy hỏng.";
themTL(4,"Nêu một ý tưởng dự án AI: ai gặp vấn đề gì, ở đâu, AI làm gì, phạm vi.");P[4].b.at(-1).g="Viết lần lượt theo sơ đồ bốn khâu.";
themTL(P.findIndex(p=>p.n==='2.2'),"Vì sao nên thu hẹp phạm vi dự án?");P.find(p=>p.n==='2.2').b.at(-1).g="Liên hệ thời gian và khả năng của nhóm.";
