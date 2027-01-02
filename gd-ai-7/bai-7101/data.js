const BAI_HOC={"khoi": 7, "so": 1, "ten": "Con người giữ quyền quyết định và xác thực kết quả AI", "khoa": "ai7-bai1", "mon": "ai", "muctieu": ["Giải thích vì sao con người cần giữ quyền quyết định.", "Nêu hậu quả khi không kiểm chứng kết quả AI.", "Phân tích tác hại khi để AI quyết định cuối cùng."]};
const P=[
{n:"1",t:"Khởi động",b:[canh([["📄", "Bài của An"], ["🤖", "Máy đề nghị 0 điểm"], ["❓", "Ai quyết?"]])],chot:[],dan:"Phần mềm chấm bài thấy bài của An giống một bài trên mạng và đề nghị cho An 0 điểm."},
{n:"2.1",t:"Ai giữ quyền quyết định?",b:[canh([["🤖", "AI gợi ý"], ["🧐", "Người cân nhắc"], ["✅", "Người quyết định"]])],chot:["AI gợi ý, con người cân nhắc và quyết định.", "Lí do: bảo đảm an toàn, công bằng, quyền lợi; con người hiểu hoàn cảnh và chịu trách nhiệm."],kt:["AI gợi ý, con người cân nhắc và quyết định.", "Lí do: bảo đảm an toàn, công bằng, quyền lợi; con người hiểu hoàn cảnh và chịu trách nhiệm."]},
{n:"2.2",t:"Kiểm chứng kết quả AI",b:[canh([["📖", "Sách"], ["👩‍🏫", "Người có chuyên môn"], ["🔍", "Đối chiếu"]])],chot:["Đối chiếu kết quả AI với sách giáo khoa, nguồn tin cậy hoặc người có chuyên môn.", "Không kiểm chứng: dùng sai → làm sai → gây hại, có thể lan sang người khác."],kt:["Đối chiếu kết quả AI với sách giáo khoa, nguồn tin cậy hoặc người có chuyên môn.", "Không kiểm chứng: dùng sai → làm sai → gây hại, có thể lan sang người khác."]},
{n:"2.3",t:"Khi phần mềm tự cho 0 điểm",b:[canh([["📚", "Đề bài, thơ trích"], ["⚠️", "Giống 70%"], ["🚫", "Không ai xem lại"]])],chot:["Để AI quyết định cuối cùng có thể gây oan sai, bất công, mất niềm tin và không rõ ai chịu trách nhiệm."],kt:["Để AI quyết định cuối cùng có thể gây oan sai, bất công, mất niềm tin và không rõ ai chịu trách nhiệm."]},
{n:"3",t:"Luyện tập: Hội đồng xét lại",b:[canh([["👩‍🏫", "Giáo viên"], ["👦", "An"], ["👨", "Phụ huynh"], ["📝", "Thư kí"]])],chot:[]},
{n:"4",t:"Vận dụng",b:[canh([["✋", "Điểm dừng của em"]])],chot:[]}
];
bo(`2.1 C Máy gợi ý bệnh từ ảnh chụp của bệnh nhân. Ai quyết định cách chữa?|Bác sĩ|Phần mềm|Người bán máy
2.1 C Phần mềm xếp hạng bài dự thi. Để công bằng, ai chọn giải cuối cùng?|Ban tổ chức|Phần mềm|Thí sinh đứng đầu
2.1 C Ứng dụng gợi ý mua hàng được tự trả tiền bằng tài khoản của bố mẹ mà không cần hỏi. Đúng hay sai?|Sai|Đúng
2.1 X Vì sao con người cần giữ quyền quyết định? (chọn nhiều)|Để bảo đảm an toàn|Để công bằng|Vì người chịu trách nhiệm là con người|!Vì máy chạy chậm
2.2 C AI nói: “Ở áp suất thường, nước sôi ở 90 °C”. Câu này đúng. Đúng hay sai?|Sai|Đúng
2.2 C AI nói: “Từ năm 2025, Việt Nam có 34 tỉnh, thành phố”. Câu này đúng. Đúng hay sai?|Đúng|Sai
2.2 C Trước khi chép số liệu AI đưa vào bài thuyết trình, em cần|Tìm nguồn tin cậy để đối chiếu|Chép ngay|Đổi cho đẹp số
2.2 O Sắp xếp chuỗi hậu quả khi tin ngay câu trả lời sai|Không kiểm chứng|Dùng thông tin sai|Làm sai|Gây hại cho mình và người khác
2.2 C AI trả lời rất tự tin thì em nên|Vẫn kiểm tra lại|Tin hoàn toàn|Không đọc
2.3 C Bài An “giống 70%” chủ yếu do đề bài và thơ trích dẫn. Phần mềm đã sai vì|Không phân biệt trích dẫn với sao chép|An viết chữ xấu|Máy hết pin
2.3 X Ai có thể bị ảnh hưởng khi không ai xem lại điểm 0? (chọn nhiều)|An|Giáo viên|Nhà trường|!Chiếc máy tính
2.3 C Có bước con người xem lại sẽ giúp tránh oan sai. Đúng hay sai?|Đúng|Sai
3 O Sắp xếp việc hội đồng cần làm|Kiểm tra đoạn bị trùng|Nghe An giải thích|Giáo viên quyết định|Ghi rõ lí do vào biên bản
3 C Trong buổi xét lại, An nên được|Giải thích cách làm bài của mình|Im lặng nhận điểm|Về nhà ngay
3 C Biên bản cần ghi lí do để|Mọi người hiểu và kiểm tra được quyết định|Cho dài|Giấu kết quả
3 C Kết quả của phần mềm chỉ là một thông tin để hội đồng tham khảo. Đúng hay sai?|Đúng|Sai`);
themTL(0,"Theo em, có nên để phần mềm cho 0 điểm ngay không? Vì sao?");P[0].b.at(-1).g="Nghĩ xem đoạn giống nhau có thể do đâu.";
themTL(1,"Nêu một tình huống ở trường mà quyết định phải do con người đưa ra.");P[1].b.at(-1).g="Tìm việc có ảnh hưởng đến quyền lợi của một bạn.";
themTL(2,"Em kiểm tra một câu trả lời của AI bằng những cách nào?");P[2].b.at(-1).g="Nghĩ đến sách, nguồn chính thức và người em có thể hỏi.";
themTL(3,"Nếu là An bị cho 0 điểm oan, em cảm thấy thế nào và đề nghị điều gì?");P[3].b.at(-1).g="Nghĩ đến quyền được giải thích của em.";
themTL(5,"Viết “Điểm dừng của em”: trước khi dùng kết quả AI, em sẽ dừng lại làm gì?");P[5].b.at(-1).g="Bắt đầu bằng “Trước khi…, em dừng lại…”.";
