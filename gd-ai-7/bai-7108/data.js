const BAI_HOC={"khoi": 7, "so": 8, "ten": "Lập kế hoạch dự án sáng tạo có sử dụng AI", "khoa": "ai7-bai8", "mon": "ai", "muctieu": ["Lập kế hoạch dự án nhóm có sử dụng AI.", "Nêu rõ sản phẩm, việc AI làm, người kiểm tra, phân công."]};
const P=[
{n:"1",t:"Khởi động",b:[canh([["📄", "Bản A"], ["📋", "Bản B"], ["❓", "Bản nào làm được?"]])],chot:[],dan:"Bản A chỉ ghi “Nhóm làm ứng dụng thật hay”. Bản B ghi rõ ai làm việc gì, khi nào xong, ai kiểm tra."},
{n:"2.1",t:"Kế hoạch tốt gồm gì?",b:[canh([["📦", "Sản phẩm"], ["👥", "Người dùng"], ["✨", "Điểm mới"], ["🤖", "Việc AI làm"], ["🧐", "Người kiểm tra"], ["🗓️", "Mốc xong"]])],chot:["Kế hoạch tốt nêu: sản phẩm, người dùng, điểm mới, việc AI làm, người kiểm tra, phân công, mốc hoàn thành.", "Chọn việc vừa sức; không đưa dữ liệu cá nhân vào công cụ AI; kết quả AI phải có người kiểm tra."],kt:["Kế hoạch tốt nêu: sản phẩm, người dùng, điểm mới, việc AI làm, người kiểm tra, phân công, mốc hoàn thành.", "Chọn việc vừa sức; không đưa dữ liệu cá nhân vào công cụ AI; kết quả AI phải có người kiểm tra."]},
{n:"3",t:"Luyện tập: Góp ý và sửa",b:[canh([["👀", "Góp ý"], ["🔧", "Sửa"], ["📝", "Ghi lại"]])],chot:[]},
{n:"4",t:"Vận dụng: Phần việc của em",b:[canh([["🙋", "Em làm gì"]])],chot:[]}
];
bo(`2.1 X Một bản kế hoạch dự án cần có (chọn nhiều)|Sản phẩm và người dùng|Phân công và mốc xong|Người kiểm tra|!Màu áo nhóm
2.1 M Dự án “bảng hỏi – đáp nội quy cho lớp 6”. Mỗi mục sau là gì?|Bảng hỏi – đáp nội quy=Sản phẩm|Học sinh lớp 6=Người dùng|Soạn nháp câu trả lời=Việc AI làm|Lớp trưởng cùng giáo viên=Người kiểm tra
2.1 C “Điểm mới” của sản phẩm là|Chỗ hơn so với cách đang làm|Ngày sinh của nhóm trưởng|Số trang giấy
2.1 C AI soạn nháp xong thì đăng luôn, không cần ai đọc lại. Đúng hay sai?|Sai|Đúng
2.1 C Dữ liệu nào không được đưa vào công cụ AI?|Số điện thoại, địa chỉ của bạn|Nội quy chung|Câu hỏi thường gặp
2.1 C Mỗi bước trong kế hoạch nên có người phụ trách. Đúng hay sai?|Đúng|Sai
2.1 C Câu nào ghi mốc hoàn thành rõ nhất?|Soạn xong 20 câu hỏi vào thứ Sáu tuần này|Làm sớm|Khi nào rảnh thì làm
2.1 O Sắp xếp các bước làm dự án|Chọn ý tưởng|Lập kế hoạch và phân công|Làm sản phẩm|Kiểm tra, sửa|Giới thiệu sản phẩm
2.1 C Nhóm chỉ có hai tuần, nên chọn|Việc nhỏ, làm được thật|Việc lớn nhất|Việc không ai cần
2.1 C Người khác đọc kế hoạch mà làm theo được là kế hoạch rõ ràng. Đúng hay sai?|Đúng|Sai
3 C Góp ý nào giúp ích nhất?|Nhóm bạn chưa ghi ai kiểm tra, nên thêm tên|Dở quá|Được đó
3 C Sau khi nhận góp ý, nhóm nên ghi lại đã sửa gì. Đúng hay sai?|Đúng|Sai
3 C Kế hoạch thiếu người kiểm tra có thể dẫn đến|Kết quả AI sai mà không ai biết|Làm nhanh hơn và đúng hơn|Không sao
3 C Chỉ nhóm trưởng cần biết kế hoạch. Đúng hay sai?|Sai|Đúng
3 X Khi xem kế hoạch nhóm bạn, em kiểm tra (chọn nhiều)|Việc có vừa sức không|Có dùng dữ liệu cá nhân không|!Chữ có màu hồng không
3 C Một việc chưa ai nhận, nhóm nên|Phân công ngay và ghi tên|Bỏ việc đó|Chờ tự xong`);
themTL(0,"Bản kế hoạch nào dễ làm theo hơn? Vì sao?");P[0].b.at(-1).g="Thử hình dung em nhận bản đó và phải bắt tay làm.";
themTL(1,"Ghi ngắn kế hoạch nhóm em: sản phẩm, người dùng, điểm mới, việc AI làm.");P[1].b.at(-1).g="Mỗi mục một dòng, bắt đầu từ vấn đề muốn giải quyết.";
themTL(2,"Nhóm em sửa gì sau góp ý, và vì sao?");P[2].b.at(-1).g="Chọn góp ý giúp kế hoạch dễ làm hơn.";
themTL(3,"Em nhận việc gì trong nhóm, làm khi nào xong?");P[3].b.at(-1).g="Nêu việc cụ thể và một ngày rõ ràng.";
themTL(3,"Em sẽ kiểm tra kết quả AI trong dự án bằng cách nào?");P[3].b.at(-1).g="Nghĩ đến nguồn để đối chiếu.";
