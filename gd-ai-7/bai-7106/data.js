const BAI_HOC={"khoi": 7, "so": 6, "ten": "Dữ liệu huấn luyện và các cách AI học", "khoa": "ai7-bai6", "mon": "ai", "muctieu": ["Mô tả các bước huấn luyện AI.", "Nêu ví dụ ba cách học.", "Nhận ra vấn đề đạo đức từ dữ liệu."]};
const P=[
{n:"1",t:"Khởi động",b:[canh([["🧴", "Chai nhựa"], ["🤖", "Máy"], ["❓", "Dạy thế nào?"]])],chot:[],dan:"Em muốn có một chiếc máy tự nhận ra chai nhựa để bỏ vào đúng thùng rác."},
{n:"2.1",t:"Các bước huấn luyện AI",b:[canh([["📥", "Thu thập"], ["🏷️", "Gán nhãn"], ["🧠", "Huấn luyện"], ["🧪", "Kiểm tra"], ["🔧", "Điều chỉnh"]])],chot:["Thu thập dữ liệu → gán nhãn → huấn luyện → kiểm tra bằng dữ liệu mới → điều chỉnh → sử dụng."],kt:["Thu thập dữ liệu → gán nhãn → huấn luyện → kiểm tra bằng dữ liệu mới → điều chỉnh → sử dụng."]},
{n:"2.2",t:"Ba cách máy học",b:[canh([["🏷️", "Có nhãn"], ["🧩", "Tự gom nhóm"], ["🎯", "Thử và sai"]])],chot:["Học từ ví dụ có nhãn.", "Tự gom nhóm dữ liệu không nhãn.", "Học bằng thử – sai, có thưởng và phạt."],kt:["Học từ ví dụ có nhãn.", "Tự gom nhóm dữ liệu không nhãn.", "Học bằng thử – sai, có thưởng và phạt."]},
{n:"2.3",t:"Dữ liệu và đạo đức",b:[canh([["📷", "Chỉ chai mới"], ["🙂", "Chụp mặt bạn"], ["✋", "Không hỏi"]])],chot:["Dữ liệu thiếu đa dạng làm máy sai, không công bằng.", "Thu thập không xin phép là xâm phạm riêng tư, thông tin có thể bị lộ, bị lợi dụng."],kt:["Dữ liệu thiếu đa dạng làm máy sai, không công bằng.", "Thu thập không xin phép là xâm phạm riêng tư, thông tin có thể bị lộ, bị lợi dụng."]},
{n:"3",t:"Luyện tập",b:[canh([["🔁", "Ôn lại"]])],chot:[]},
{n:"4",t:"Vận dụng",b:[canh([["🗑️", "Rác sân trường"]])],chot:[]}
];
bo(`2.1 O Sắp xếp các bước dạy máy phân loại rác|Thu thập ảnh|Gán nhãn|Huấn luyện|Kiểm tra bằng ảnh mới|Điều chỉnh|Sử dụng
2.1 C Ghi “tái chế” cho ảnh chai nhựa là bước|Gán nhãn|Kiểm tra|Sử dụng
2.1 C Nên kiểm tra máy bằng chính những ảnh đã dùng để dạy. Đúng hay sai?|Sai|Đúng
2.1 C Máy nhận nhầm chai bẹp thành rác khác. Bước tiếp theo là|Thêm ảnh chai bẹp và huấn luyện lại|Bỏ máy đi|Giữ nguyên
2.1 C Nhãn gán sai có thể làm máy học sai. Đúng hay sai?|Đúng|Sai
2.2 M Máy có ba cách học. Mỗi ví dụ sau là cách nào?|Xem ảnh đã ghi tên chó, mèo=Có nhãn|Tự chia khách hàng giống nhau thành nhóm=Gom nhóm|Robot tập đi, ngã bị trừ điểm=Thử và sai
2.2 C Dạy máy nhận thư rác bằng các thư đã đánh dấu sẵn là cách|Học từ ví dụ có nhãn|Tự gom nhóm|Thử và sai
2.2 C Máy chơi cờ, thắng được thưởng, thua bị trừ là cách|Thử và sai|Có nhãn|Gom nhóm
2.2 C Trong cách tự gom nhóm, dữ liệu chưa được gán tên sẵn. Đúng hay sai?|Đúng|Sai
2.3 C Chỉ chụp chai mới, đủ sáng để dạy máy. Hậu quả là|Máy dễ nhận nhầm chai cũ, bẹp, chụp thiếu sáng|Máy giỏi mọi trường hợp|Máy chạy nhanh hơn
2.3 C Chụp mặt bạn học mà không hỏi là xâm phạm quyền riêng tư. Đúng hay sai?|Đúng|Sai
2.3 X Kế hoạch thu thập ảnh tốt là (chọn nhiều)|Chụp rác ở nhiều trạng thái|Chụp nhiều ánh sáng|Chỉ chụp rác, xin phép trước|!Chụp cả mặt người đi qua
2.3 C Lỡ chụp dính mặt bạn, em nên|Xoá hoặc che đi và xin lỗi bạn|Đăng lên mạng|Giữ nguyên
3 C Sau bước huấn luyện là bước|Kiểm tra bằng dữ liệu mới|Thu thập dữ liệu|Gán nhãn
3 C Muốn máy công bằng, dữ liệu cần|Đủ các trường hợp khác nhau|Thật ít|Chỉ một kiểu
3 C AI tự biết phân loại rác mà không cần học từ dữ liệu. Đúng hay sai?|Sai|Đúng`);
themTL(0,"Theo em, cần làm những bước nào để dạy máy?");P[0].b.at(-1).g="Nghĩ cách em dạy em nhỏ nhận ra một đồ vật.";
themTL(1,"Vì sao phải thử máy bằng ảnh nó chưa từng thấy?");P[1].b.at(-1).g="Nghĩ đến việc làm đề kiểm tra giống hệt bài đã chép.";
themTL(3,"Nêu một hậu quả khi dữ liệu huấn luyện thiếu đa dạng, cho ví dụ.");P[3].b.at(-1).g="Nghĩ đến người hoặc vật ít xuất hiện trong dữ liệu.";
themTL(5,"Lập kế hoạch dữ liệu cho máy nhận biết rác ở sân trường.");P[5].b.at(-1).g="Nêu chụp gì, bao nhiêu kiểu, gán nhãn gì, xin phép ai.";
