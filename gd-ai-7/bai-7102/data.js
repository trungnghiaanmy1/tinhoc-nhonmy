const BAI_HOC={"khoi": 7, "so": 2, "ten": "Quy định pháp lý ngăn chặn công cụ AI có hại", "khoa": "ai7-bai2", "mon": "ai", "muctieu": ["Nêu hậu quả nếu không có quy định ngăn công cụ AI có hại."]};
const P=[
{n:"1",t:"Khởi động",b:[canh([["🎭", "Ghép mặt vào video"], ["🚫", "Không ai cấm"], ["❓", "Chuyện gì?"]])],chot:[],dan:"Có người làm ra ứng dụng ghép mặt bất kì ai vào video. Không có quy định nào cấm cả."},
{n:"2.1",t:"Chuỗi hậu quả",b:[canh([["🎙️", "Giả giọng"], ["😟", "Người thân tin"], ["💸", "Chuyển tiền"], ["📉", "Mất tiền"]])],chot:["Thiếu quy định, công cụ AI có hại được làm ra và lan truyền.", "Hậu quả: lừa đảo, xâm phạm riêng tư, bôi nhọ, mất niềm tin; có thể lan rộng, kéo dài."],kt:["Thiếu quy định, công cụ AI có hại được làm ra và lan truyền.", "Hậu quả: lừa đảo, xâm phạm riêng tư, bôi nhọ, mất niềm tin; có thể lan rộng, kéo dài."]},
{n:"2.2",t:"Một quy định cần nói rõ",b:[canh([["⛔", "Cấm gì"], ["👤", "Ai chịu trách nhiệm"], ["⚖️", "Xử lí ra sao"]])],chot:["Quy định cần nói rõ: cấm gì, ai chịu trách nhiệm, vi phạm thì xử lí ra sao.", "Gặp công cụ có hại: không dùng, không chia sẻ, báo người lớn."],kt:["Quy định cần nói rõ: cấm gì, ai chịu trách nhiệm, vi phạm thì xử lí ra sao.", "Gặp công cụ có hại: không dùng, không chia sẻ, báo người lớn."]},
{n:"3",t:"Luyện tập",b:[canh([["🆕", "Tình huống mới"]])],chot:[]},
{n:"4",t:"Vận dụng",b:[canh([["📞", "Nhắn người thân"]])],chot:[]}
];
bo(`2.1 O Kẻ xấu dùng công cụ giả giọng. Sắp xếp chuỗi hậu quả|Giả giọng người thân|Người nghe tin là thật|Chuyển tiền|Mất tiền
2.1 C Ứng dụng lén thu thập ảnh và vị trí. Hậu quả lâu dài là|Bị theo dõi, dữ liệu bị bán|Điện thoại đẹp hơn|Học nhanh hơn
2.1 C Hại do công cụ AI xấu gây ra chỉ dừng ở một người và hết ngay. Đúng hay sai?|Sai|Đúng
2.1 X Hậu quả khi thiếu quy định là (chọn nhiều)|Lừa đảo|Bôi nhọ|Xâm phạm riêng tư|!Mạng chạy nhanh hơn
2.2 M Một quy định đầy đủ trả lời ba câu hỏi. Ghép mỗi câu hỏi với một ví dụ|Cấm gì?=Cấm ghép mặt người khác khi chưa được phép|Ai phải làm?=Đơn vị làm ra ứng dụng|Vi phạm thì sao?=Bị gỡ ứng dụng và xử phạt
2.2 C Gặp ứng dụng ghép mặt để bôi nhọ, em nên|Không dùng, không chia sẻ, báo người lớn|Tải về thử|Gửi cho cả lớp
2.2 C Nhà làm ra công cụ AI cũng phải chịu trách nhiệm về công cụ đó. Đúng hay sai?|Đúng|Sai
3 C Ứng dụng tạo tin giả giống báo thật. Người dễ bị hại nhất là|Người đọc tin và người bị bịa đặt|Màn hình|Không ai cả
3 C Nên có quy định yêu cầu ghi rõ nội dung do AI tạo ra. Đúng hay sai?|Đúng|Sai
3 C Sửa quy định có “kẽ hở” là để|Kẻ xấu khó lách luật|Quy định ngắn đi|Không ai đọc được`);
themTL(0,"Nếu không ai cấm, điều gì có thể xảy ra? Ai bị hại?");P[0].b.at(-1).g="Nghĩ đến người bị ghép mặt và người xem video.";
themTL(3,"Viết một quy định ngắn cho công cụ tạo giọng nói giả.");P[3].b.at(-1).g="Trả lời đủ ba ý: cấm gì, ai chịu trách nhiệm, xử lí ra sao.";
themTL(4,"Viết một câu nhắc người thân đề phòng cuộc gọi giả giọng xin tiền.");P[4].b.at(-1).g="Nghĩ cách xác minh trước khi chuyển tiền.";
themTL(P.findIndex(p=>p.n==='2.2'),"Vì sao cần có quy định về công cụ AI trước khi có người bị hại?");P.find(p=>p.n==='2.2').b.at(-1).g="Nghĩ xem hại đã lan rộng thì khắc phục thế nào.";
bo(`3 C Khi công cụ AI có thể gây hại, việc đúng là|Báo cho người lớn tin cậy|Rủ bạn dùng thử|Giấu đi`);
