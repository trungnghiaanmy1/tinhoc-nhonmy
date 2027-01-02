const BAI_HOC={"khoi": 7, "so": 3, "ten": "Quyền tự chủ của con người khi tương tác với AI", "khoa": "ai7-bai3", "mon": "ai", "muctieu": ["Phân biệt việc AI được tự làm và việc con người phải quyết định.", "Giải thích vì sao cần bảo vệ quyền tự chủ."]};
const P=[
{n:"1",t:"Khởi động",b:[canh([["✏️", "Sửa chính tả"], ["📨", "Gửi tin thay em"], ["❓", "Cho không?"]])],chot:[],dan:"AI có thể tự sửa lỗi chính tả, và cũng có thể tự gửi tin nhắn thay em."},
{n:"2.1",t:"Ba mức tự chủ",b:[canh([["1️⃣", "AI làm, người xem lại"], ["2️⃣", "AI gợi ý, người duyệt"], ["3️⃣", "Người tự quyết"]])],chot:["Mức 1: AI tự làm, người xem lại và hoàn tác được. Mức 2: AI gợi ý, người duyệt rồi mới làm. Mức 3: người tự quyết, AI chỉ cung cấp thông tin.", "Ba tiêu chí chọn mức: hậu quả nếu sai; có hoàn tác được không; có liên quan quyền lợi, dữ liệu cá nhân, công bằng không."],kt:["Mức 1: AI tự làm, người xem lại và hoàn tác được. Mức 2: AI gợi ý, người duyệt rồi mới làm. Mức 3: người tự quyết, AI chỉ cung cấp thông tin.", "Ba tiêu chí chọn mức: hậu quả nếu sai; có hoàn tác được không; có liên quan quyền lợi, dữ liệu cá nhân, công bằng không."]},
{n:"2.2",t:"Chọn đội thi từ 200 hồ sơ",b:[canh([["📂", "200 hồ sơ"], ["🔢", "Chỉ xét điểm"], ["⚠️", "Sai 5%"]])],chot:["Bảo vệ quyền tự chủ để không ai bị máy quyết định oan.", "Người bị ảnh hưởng được đề nghị xem xét lại."],kt:["Bảo vệ quyền tự chủ để không ai bị máy quyết định oan.", "Người bị ảnh hưởng được đề nghị xem xét lại."]},
{n:"3",t:"Luyện tập",b:[canh([["📝", "Quy trình"]])],chot:[]},
{n:"4",t:"Vận dụng",b:[canh([["🙋", "Em tự quyết"]])],chot:[]}
];
bo(`2.1 M Có ba mức: 1 (AI tự làm, người xem lại), 2 (AI gợi ý, người duyệt), 3 (người tự quyết). Mỗi việc sau hợp với mức nào?|Lọc thư rác=Mức 1|Gợi ý câu trả lời tin nhắn=Mức 2|Kỉ luật học sinh=Mức 3
2.1 C Việc nào AI có thể tự làm?|Sửa lỗi chính tả, vì dễ sửa lại|Chọn trường cho em|Quyết định kỉ luật
2.1 X Tiêu chí để chọn mức tự chủ là (chọn nhiều)|Hậu quả nếu sai|Có hoàn tác được không|Có liên quan quyền lợi không|!Máy màu gì
2.1 C Việc càng quan trọng thì con người càng phải trực tiếp quyết định. Đúng hay sai?|Đúng|Sai
2.2 C Phần mềm xét 200 hồ sơ và sai 5%. Có thể bao nhiêu bạn bị xét sai?|10 bạn|5 bạn|20 bạn
2.2 X Phần mềm chỉ dựa vào điểm sẽ bỏ sót (chọn nhiều)|Sự tiến bộ|Hoàn cảnh|Tinh thần đồng đội|!Điểm số
2.2 C Bạn thấy mình bị loại oan thì được đề nghị xem xét lại. Đúng hay sai?|Đúng|Sai
3 O Sắp xếp quy trình chọn đội thi công bằng|Công bố tiêu chí|AI lọc sơ bộ|Giáo viên xem cả hồ sơ bị loại rồi quyết định|Nhận đề nghị xem lại
3 C Vì sao giáo viên cần xem cả hồ sơ bị loại?|Để phát hiện bạn bị loại oan|Để mất thời gian|Để đổi điểm
3 C Không cần công bố tiêu chí nếu đã có phần mềm. Đúng hay sai?|Sai|Đúng`);
themTL(0,"Em cho AI tự làm việc nào, không cho việc nào? Vì sao?");P[0].b.at(-1).g="Nghĩ xem làm sai thì có sửa lại được không.";
themTL(3,"Đề xuất cách để một bạn có thắc mắc được xem xét lại.");P[3].b.at(-1).g="Nghĩ: gửi cho ai, trong bao lâu, ai trả lời.";
themTL(4,"Nêu một việc em cho AI hỗ trợ và một việc em tự quyết, kèm lí do.");P[4].b.at(-1).g="Dùng ba tiêu chí đã học để giải thích.";
themTL(P.findIndex(p=>p.n==='2.2'),"Vì sao phần mềm chỉ xét điểm chưa đủ để chọn đội thi?");P.find(p=>p.n==='2.2').b.at(-1).g="Kể những điều ở một bạn mà điểm số không nói được.";
bo(`3 C Khi quyết định có ảnh hưởng đến nhiều bạn, ai nên quyết định cuối cùng?|Người có trách nhiệm, sau khi xem kĩ|Phần mềm|Bốc thăm`);
