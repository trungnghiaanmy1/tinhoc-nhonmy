const BAI_HOC={"khoi": 6, "so": 3, "ten": "Dữ liệu cá nhân, quyền riêng tư và an toàn AI", "khoa": "ai6-bai3", "mon": "ai", "muctieu": ["Hiểu dữ liệu cá nhân là tài sản của mỗi người.", "Biết quyền riêng tư và cách ứng phó khi có nguy cơ.", "Đặt câu hỏi kiểm tra ứng dụng AI."]};
const P=[
{n:"1",t:"Khởi động",b:[canh([["📸", "Ảnh trước cổng trường"], ["🏷️", "Phù hiệu, biển số"], ["👀", "Người lạ"]])],chot:[],dan:"Một nhóm bạn chụp ảnh trước cổng trường, thấy rõ phù hiệu tên, bảng lớp và biển số xe."},
{n:"2.1",t:"Dữ liệu cá nhân là gì, của ai?",b:[canh([["🙂", "Hình ảnh"], ["🎙️", "Giọng nói"], ["🏠", "Địa chỉ"], ["📊", "Điểm số"]])],chot:["Dữ liệu cá nhân: họ tên, hình ảnh, giọng nói, địa chỉ, điểm số, thói quen dùng mạng…", "Là tài sản của mỗi người; muốn chia sẻ phải được chủ sở hữu đồng ý.", "Học sinh lớp 6 quyết định cùng cha mẹ hoặc người giám hộ."],kt:["Dữ liệu cá nhân: họ tên, hình ảnh, giọng nói, địa chỉ, điểm số, thói quen dùng mạng…", "Là tài sản của mỗi người; muốn chia sẻ phải được chủ sở hữu đồng ý.", "Học sinh lớp 6 quyết định cùng cha mẹ hoặc người giám hộ."]},
{n:"2.2",t:"Dữ liệu đi đâu? Quyền riêng tư",b:[canh([["📥", "Thu thập"], ["🗄️", "Lưu trữ"], ["⚙️", "Sử dụng"], ["📤", "Chia sẻ"]])],chot:["Quyền riêng tư: quyền quyết định ai được biết, được dùng thông tin của mình.", "Bảo vệ quyền riêng tư là bảo vệ an toàn, danh dự và tự do."],kt:["Quyền riêng tư: quyền quyết định ai được biết, được dùng thông tin của mình.", "Bảo vệ quyền riêng tư là bảo vệ an toàn, danh dự và tự do."]},
{n:"2.3",t:"Hỏi trước khi dùng ứng dụng AI",b:[canh([["🟢", "Xanh"], ["🟡", "Vàng"], ["🔴", "Đỏ"]])],chot:["Hỏi: ứng dụng thu thập dữ liệu gì, dùng làm gì?", "Em có được từ chối, tắt, xoá không?", "Xếp Xanh, Vàng, Đỏ có căn cứ."],kt:["Hỏi: ứng dụng thu thập dữ liệu gì, dùng làm gì?", "Em có được từ chối, tắt, xoá không?", "Xếp Xanh, Vàng, Đỏ có căn cứ."]},
{n:"3",t:"Luyện tập",b:[canh([["✋", "Dừng"], ["📸", "Giữ bằng chứng"], ["🗣️", "Báo"], ["🚫", "Chặn"]])],chot:[]},
{n:"4",t:"Vận dụng",b:[canh([["🏠", "Ở nhà"], ["🔐", "Cam kết"]])],chot:[]}
];
bo(`2.1 X Đâu là dữ liệu cá nhân? (chọn nhiều)|Ảnh khuôn mặt em|Bảng điểm của em|!Số ngày trong một tuần
2.1 C Ai có quyền cho phép dùng ảnh của em?|Em, cùng cha mẹ hoặc người giám hộ|Bất kì ai chụp được|Chủ ứng dụng lạ
2.1 C “Sở thích đá bóng” trở thành dữ liệu cá nhân khi|Gắn với một người cụ thể|Đứng một mình trong từ điển|Viết bằng chữ in
2.2 O Sắp xếp chuỗi dữ liệu khi An tải ảnh lên ứng dụng|Thu thập|Lưu trữ|Sử dụng|Chia sẻ
2.2 M Khi dữ liệu cá nhân bị lợi dụng, mỗi chuyện dưới đây làm hại đến điều gì của em?|Bị giả giọng lừa người thân=An toàn|Ảnh bị ghép, chế giễu=Danh dự|Bị theo dõi, làm phiền=Tự do
2.2 C Quyền riêng tư là quyền|Quyết định ai được dùng thông tin của mình|Xem điện thoại người khác|Đăng mọi thứ
2.3 C Ứng dụng đòi ảnh mặt, danh bạ, vị trí và không rõ cách xoá nên xếp|Đỏ|Xanh|Không cần xếp
2.3 C Câu nào giúp kiểm tra độ an toàn của ứng dụng?|Em có xoá được dữ liệu không?|Biểu tượng màu gì?|Tên có vui không?
3 O Tài khoản lạ xin ảnh và địa chỉ để “nhận quà”. Sắp xếp việc cần làm|Dừng chia sẻ|Giữ lại bằng chứng|Báo người lớn tin cậy|Cùng người lớn chặn, báo cáo
3 C Tổng đài bảo vệ trẻ em là|111|113|115
3 C Lỡ gửi ảnh cho người lạ, em nên|Nói thật ngay với người lớn tin cậy|Giấu đi|Gửi thêm để xin xoá`);
themTL(0,"Người lạ có thể biết được gì từ bức ảnh này?");P[0].b.at(-1).g="Nhìn từng chi tiết trong ảnh, không chỉ khuôn mặt.";
themTL(1,"Vì sao muốn đăng ảnh chung phải hỏi các bạn trong ảnh?");P[1].b.at(-1).g="Bức ảnh đó có dữ liệu của những ai?";
themTL(2,"Vì sao ảnh và giọng nói đã tải lên thì khó lấy lại?");P[2].b.at(-1).g="Nghĩ xem chúng có thể được sao chép tới đâu.";
themTL(3,"Viết hai câu em sẽ hỏi trước khi dùng một ứng dụng AI.");P[3].b.at(-1).g="Một câu về dữ liệu bị lấy, một câu về quyền của em.";
themTL(5,"Em sẽ làm một việc gì để bảo vệ dữ liệu của mình và người thân?");P[5].b.at(-1).g="Chọn việc làm được ngay tuần này.";
bo(`2.1 C AI có thể giúp người nông dân phát hiện sâu bệnh trên lá. Đúng hay sai?|Đúng|Sai
2.2 C Giọng nói nghe giống người quen thì chắc chắn là người quen. Đúng hay sai?|Sai|Đúng
2.2 C Một bạn dùng AI giải hết bài tập, lâu dần bạn ấy sẽ|Khó tự suy nghĩ|Giỏi hơn hẳn|Không thay đổi gì
3 C AI trả lời về thuốc men, em nên|Hỏi người lớn hoặc bác sĩ|Tự làm theo|Chia sẻ cho bạn làm theo
3 C AI có cả lợi ích và rủi ro, nên dùng cẩn thận. Đúng hay sai?|Đúng|Sai`);
