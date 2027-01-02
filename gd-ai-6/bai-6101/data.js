const BAI_HOC={"khoi": 6, "so": 1, "ten": "AI do con người tạo ra và điều khiển", "khoa": "ai6-bai1", "mon": "ai", "muctieu": ["Giải thích được AI do con người tạo ra, điều khiển.", "Con người quyết định và chịu trách nhiệm khi dùng AI."]};
const P=[
{n:"1",t:"Khởi động",b:[canh([["🤖", "Robot mới bật"], ["❓", "Chưa được dạy"], ["🍎", "Phân loại quả?"]])],chot:[],dan:"Nhà vườn mua một robot phân loại quả. Vừa bật lên, chưa ai cài quy tắc, chưa học ví dụ nào."},
{n:"2.1",t:"Con người tạo ra công cụ AI thế nào?",b:[canh([["🎯", "Nhiệm vụ"], ["📚", "Dữ liệu"], ["💻", "Lập trình"], ["🧪", "Chạy thử"], ["📱", "Sử dụng"]])],chot:["AI (trí tuệ nhân tạo) là sản phẩm do con người tạo ra.", "Năm khâu: Nhiệm vụ → Dữ liệu → Lập trình → Chạy thử → Sử dụng.", "AI chỉ làm nhiệm vụ cụ thể, không hoạt động độc lập với con người."],kt:["AI (trí tuệ nhân tạo) là sản phẩm do con người tạo ra.", "Năm khâu: Nhiệm vụ → Dữ liệu → Lập trình → Chạy thử → Sử dụng.", "AI chỉ làm nhiệm vụ cụ thể, không hoạt động độc lập với con người."]},
{n:"2.2",t:"Ai quyết định, ai chịu trách nhiệm?",b:[canh([["🤖", "AI gợi ý"], ["🧐", "Người kiểm tra"], ["✅", "Người quyết định"], ["🙋", "Chịu trách nhiệm"]])],chot:["AI là công cụ hỗ trợ: làm nhanh nhưng có thể sai.", "Con người kiểm tra, quyết định cuối cùng và chịu trách nhiệm."],kt:["AI là công cụ hỗ trợ: làm nhanh nhưng có thể sai.", "Con người kiểm tra, quyết định cuối cùng và chịu trách nhiệm."]},
{n:"3",t:"Luyện tập",b:[canh([["✔️", "Đúng"], ["❌", "Sai"]])],chot:[]},
{n:"4",t:"Vận dụng",b:[canh([["🏠", "Ở nhà"], ["📝", "Sổ tay AI"]])],chot:[]}
];
bo(`2.1 O Sắp xếp các khâu tạo ra một công cụ AI|Đặt nhiệm vụ|Thu thập dữ liệu|Lập trình|Chạy thử|Sử dụng
2.1 M Để làm ra ứng dụng bản đồ, người ta làm nhiều việc. Mỗi việc sau thuộc khâu nào?|Chọn việc tìm đường=Nhiệm vụ|Thu thập đường đi=Dữ liệu|Viết chương trình=Lập trình|Kiểm tra đường gợi ý=Chạy thử
2.1 C Phát biểu nào đúng?|AI do con người tạo ra và điều khiển|AI tự sinh ra|AI tự biết mọi thứ
2.2 C Bản đồ chỉ đường đang ngập sâu, bố nên|Tự quyết định chọn đường khác|Cứ đi theo máy|Chờ máy tự sửa
2.2 C Lan dùng công cụ dịch để in thiệp, ai chịu trách nhiệm về câu chữ?|Lan|Công cụ dịch|Không ai cả
2.2 X Việc nào nên làm khi dùng AI? (chọn nhiều)|Kiểm tra kết quả|Tự quyết định cuối cùng|!Tin ngay mọi câu trả lời
3 C “AI làm sai thì không ai phải chịu trách nhiệm.” Ý này|Sai|Đúng
3 C Khâu nào của AI không cần con người?|Không có khâu nào|Dữ liệu|Lập trình
3 C Kết quả AI đưa ra nên được xem là|Gợi ý cần kiểm tra|Đáp án chắc chắn đúng|Mệnh lệnh phải làm theo`);
themTL(0,"Robot có tự phân loại quả được không? Vì sao?");P[0].b.at(-1).g="Nghĩ xem em học một việc mới cần có ai giúp.";
themTL(1,"Chọn một công cụ AI quen thuộc, kể hai việc con người đã làm để tạo ra nó.");P[1].b.at(-1).g="Dựa vào năm khâu vừa học, chọn hai khâu dễ hình dung nhất.";
themTL(2,"Vì sao không nên nói “Máy bảo thế nên em làm theo”?");P[2].b.at(-1).g="Nghĩ xem nếu máy sai thì ai gặp hậu quả.";
themTL(4,"Sổ tay AI: ghi một công cụ AI ở nhà, nó giúp việc gì, ai quyết định, cần kiểm tra gì.");P[4].b.at(-1).g="Quan sát điện thoại, ti vi; có thể hỏi người lớn.";
bo(`2.1 C Muốn AI làm được một việc, con người phải giao nhiệm vụ cho nó. Đúng hay sai?|Đúng|Sai
2.1 C Sau khi viết chương trình xong thì không cần chạy thử. Đúng hay sai?|Sai|Đúng
2.1 C Bạn Tú nhập điểm đến vào ứng dụng bản đồ. Đây là khâu nào?|Sử dụng|Lập trình|Thu thập dữ liệu
2.2 C AI làm nhanh nên con người không cần kiểm tra lại. Đúng hay sai?|Sai|Đúng
2.2 C Trong câu “AI gợi ý, con người quyết định”, vai trò của AI là|Công cụ hỗ trợ|Người ra lệnh|Người chịu trách nhiệm
3 C Trợ lí ảo là sản phẩm do con người tạo ra. Đúng hay sai?|Đúng|Sai
3 C Ứng dụng đoán sai tên một bông hoa. Em nên|Tra thêm sách hoặc hỏi thầy cô|Tin luôn|Kể cho bạn là đúng
3 X Những ai góp phần tạo ra và dùng một công cụ AI? (chọn nhiều)|Người lập trình|Người chuẩn bị dữ liệu|Người sử dụng|!Không có ai cả`);
