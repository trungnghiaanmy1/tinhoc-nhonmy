# Web dạy học Tin học THCS Nhơn Mỹ – tài liệu bàn giao

## Cấu trúc
- `assets/` khung dùng chung: `khung-hs.js` (trang học sinh), `khung-gv.js` (trang giáo viên), `chung.js` (thao tác, hiệu ứng), `lop.js` (lớp đã mở, Google Sheet), `baocao.js` (báo cáo Word), `bai.js` (danh sách bài), `style.css`, `db.js` (địa chỉ Firebase của thầy, KHÔNG ghi đè).
- `tin-hoc-K/bai-NN/`: `data.js` là nội dung; `index.html`, `giaovien.html` giống hệt nhau ở mọi bài, không sửa.
- `mau/`: ba tệp mẫu để tạo bài mới.
- Dữ liệu Firebase: `phong/<tên thư mục bài>/<mã lớp>/`.

## Thêm bài mới
1. Chép 3 tệp trong `mau/` vào thư mục mới, ví dụ `tin-hoc-6/bai-901/`. Tên thư mục dạng `bai-<số>` và KHÔNG trùng bất kì thư mục nào trước đó (kể cả khối khác).
2. Sửa `data.js` (BAI_HOC và nội dung). `khoa` là chuỗi riêng cho mỗi bài.
3. Thêm một dòng vào `assets/bai.js`.

## Thay sách
Tạo thư mục bài mới (ví dụ từ bai-901 trở đi), thay danh sách trong `bai.js`. Giữ thư mục cũ nếu muốn xem lại lớp cũ; nếu bỏ khỏi `bai.js` thì lớp cũ không hiện trong danh sách.

## Sửa bài đã có học sinh làm
Chỉ thêm câu ở cuối mục bằng `bo(...)`; chèn hay đổi thứ tự câu cũ sẽ làm lệch bài đã lưu.

## Quy tắc soạn bài
- Mỗi bài có tình huống mở đầu `P[0].dan` (không thêm vào `P[0].b`). Tóm tắt bài học tự lấy tên và chốt của các mục 2.x.
- Ít nhất 15 hoạt động tương tác; ít nhất 3 dạng trắc nghiệm; có kéo thả hoặc trò chơi nhỏ.
- Tự luận không quá 30%: khởi động nên có 1 câu dự đoán gắn với tình huống; luyện tập hoặc vận dụng 1–2 câu.
- Khởi động có vấn đề rõ ràng. Minh hoạ bằng hình động, bảng; không bảo "xem SGK", không hỏi điều học sinh không thấy trên trang.
- Đáp án không đoán được theo vị trí. Câu chốt trọn ý, 1–2 dòng.
- Học sinh không được biết đúng, sai khi nộp.

## Điều khiển hiển thị
- `phong/<bài>/<mã lớp>/dk` = `{che:"tu"|"thay"|"chon", ds:[số thứ tự phần]}`. Trang học sinh đọc lại mỗi 3 giây.

## Đánh giá chéo và câu tự luận thêm
- `phong/<bài>/<mã>/cheo` = `{"<phần>_<câu>":1}` câu đang mở đánh giá chéo; `dg/<id bạn>/<phần>_<câu>/<id mình>` = `{ten,l,m}`.
- Thêm câu tự luận bằng `themTL(số phần, câu hỏi)` ở cuối data.js.

## Môn Giáo dục AI
- Bài nằm ở `gd-ai-<khối>/bai-<khối>1<số>/`, `BAI_HOC.mon='ai'`; mã thư mục không được trùng với Tin học.

## Đồng bộ
- Ghi `nx`, `dk`, `cheo`, `dg` xong phải gọi `bao(id học sinh | 'all')`; học sinh chỉ nghe `phong/<bài>/<mã>/tin`.
