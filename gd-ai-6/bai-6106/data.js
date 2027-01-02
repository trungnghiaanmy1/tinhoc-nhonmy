const BAI_HOC={"khoi": 6, "so": 6, "ten": "Nhận diện ứng dụng và công nghệ AI quanh em", "khoa": "ai6-bai6", "mon": "ai", "muctieu": ["Phân biệt công cụ có AI và không có AI.", "Kể tên công cụ, công nghệ AI thông dụng."]};
const P=[
{n:"1",t:"Khởi động",b:[canh([["🧮", "Máy tính bỏ túi"], ["🎙️", "Trợ lí ảo"]])],chot:[],dan:"Một chiếc máy tính bỏ túi và một trợ lí ảo cùng nằm trên bàn."},
{n:"2.1",t:"Dấu hiệu nhận biết AI",b:[canh([["📚", "Học từ dữ liệu"], ["👁️", "Nhận dạng"], ["🔮", "Dự đoán"], ["💡", "Gợi ý"]])],chot:["Công cụ có AI học từ dữ liệu để nhận dạng, dự đoán, gợi ý hoặc tạo nội dung.", "Chỉ làm theo quy tắc cố định thì không phải AI; tên “thông minh” chưa chắc có AI."],kt:["Công cụ có AI học từ dữ liệu để nhận dạng, dự đoán, gợi ý hoặc tạo nội dung.", "Chỉ làm theo quy tắc cố định thì không phải AI; tên “thông minh” chưa chắc có AI."]},
{n:"2.2",t:"Công cụ và công nghệ AI",b:[canh([["🎙️", "Giọng nói"], ["🖼️", "Hình ảnh"], ["🌐", "Dịch"], ["🗺️", "Bản đồ"]])],chot:["Công cụ thường gặp: trợ lí ảo, ứng dụng bản đồ, công cụ dịch.", "Công nghệ: nhận dạng hình ảnh; chuyển giọng nói thành văn bản và ngược lại."],kt:["Công cụ thường gặp: trợ lí ảo, ứng dụng bản đồ, công cụ dịch.", "Công nghệ: nhận dạng hình ảnh; chuyển giọng nói thành văn bản và ngược lại."]},
{n:"3",t:"Luyện tập",b:[canh([["🩺", "Chẩn đoán AI"]])],chot:[]},
{n:"4",t:"Vận dụng",b:[canh([["🏠", "AI quanh em"]])],chot:[]}
];
bo(`2.1 C Công cụ nào có AI?|Ứng dụng ảnh tự nhận khuôn mặt|Đèn hẹn giờ|Quạt điều khiển từ xa
2.1 X Công cụ không có AI (chọn nhiều)|Máy tính bỏ túi|Đồng hồ báo thức|!Trợ lí ảo
2.1 C Ổ cắm “thông minh” tự tắt sau 30 phút|Không có AI vì chỉ hẹn giờ|Có AI vì tên thông minh|Có AI vì tự tắt
2.2 M Ghép công cụ với chức năng chính|Trợ lí ảo=Nghe và trả lời|Bản đồ=Gợi ý đường đi|Công cụ dịch=Chuyển ngôn ngữ
2.2 C Mở khoá bằng khuôn mặt dùng công nghệ|Nhận dạng hình ảnh|Chuyển văn bản thành giọng nói|Hẹn giờ
2.2 C Đọc to một đoạn chữ là công nghệ|Chuyển văn bản thành giọng nói|Nhận dạng khuôn mặt|Dự đoán kẹt xe
3 C Ứng dụng chụp lá rồi đoán tên cây|Có AI, kết quả cần kiểm tra|Không có AI|Có AI nên luôn đúng
3 C Bản đồ dự đoán kẹt xe thuộc loại|Có AI|Không có AI|Chỉ là tranh vẽ
3 C Công nghệ khi em nói và máy ghi thành chữ là|Chuyển giọng nói thành văn bản|Nhận dạng hình ảnh|Gợi ý đường`);
themTL(0,"Theo em, cái nào “biết đoán”? Vì sao?");P[0].b.at(-1).g="So xem mỗi cái xử lí được những gì em đưa vào.";
themTL(1,"Nêu dấu hiệu giúp em biết một công cụ có AI.");P[1].b.at(-1).g="Nhớ lại sự khác nhau giữa đèn hẹn giờ và ứng dụng ảnh.";
themTL(2,"Kể một công cụ AI em biết và chức năng chính của nó.");P[2].b.at(-1).g="Nghĩ đến thiết bị trong nhà hoặc em thấy người lớn dùng.";
themTL(4,"Kể một thiết bị ở nhà có AI và một thiết bị không có AI, giải thích.");P[4].b.at(-1).g="Dùng dấu hiệu đã học làm căn cứ.";
bo(`3 C Thiết bị nào có chữ “thông minh” trên hộp cũng đều có AI. Đúng hay sai?|Sai|Đúng
3 C Công cụ dịch thuật là một công cụ AI thường gặp. Đúng hay sai?|Đúng|Sai`);
