// TỆP NỘI DUNG MẪU. Mỗi bài chỉ cần sửa tệp này.
const BAI_HOC={khoi:6,so:1,ten:'Tên bài học',khoa:'sach2027-tin6-bai01',muctieu:['Mục tiêu 1.','Mục tiêu 2.']};
// ---- Hàm soạn bài (giữ nguyên) ----
const c=(t,q,o,a,h,ok)=>({k:'c',t,q,o,a:[].concat(a),h,ok});
const m=(t,q,cols,r,h,ok)=>({k:'m',t,q,cols,r,h,ok});
const f=(t,q,mau,tu)=>({k:'f',t,q,mau,tu});
const L='Phân biệt: vật em cầm, ký hiệu em thấy, điều em hiểu ra.',NHIN='Nhìn kỹ đồ vật đi cùng con số rồi chọn lại.',D='Chính xác! Con số đã cho em biết thêm một điều.';
const so=(t,o)=>c(t,'<span class="big">39</span> nghĩa là gì?',o,0,NHIN,D);
const DS=['Đúng','Sai'];
const H=t=>`<h3 class="muccon">${t}</h3>`,TTDL=['Thông tin','Dữ liệu'];
const bang=[['Hà Nội','43,8 11,2 73,2 39,0 157,2 200,7 438,6 298,3 248,3 177,1 23,8 65,9'],['Huế','201,0 126,6 34,1 119,2 127,9 134,2 258,7 78,2 216,6 325,9 484,5 560,5'],['Đà Nẵng','78,9 36,1 24,5 89,5 40,9 92,2 216,3 117,1 168,8 308,5 518,6 163,5']];
const C=(t,q,o,k=1)=>c(t,q,o.split('|'),k>1?[...Array(k).keys()]:0,''),M=(t,q,cols,d)=>m(t,q,[cols.split('|')],d.split(';').map(x=>x.split('=')),''),F=q=>f('Chia sẻ ý kiến',q),K=s=>canh(s.split(';').map(x=>x.split('~'))),S=(n,t,b,g)=>({n,t,b,chot:g.split('|')});
const B=s=>'<div class="kv cuon"><table>'+s.split(';').map((r,i)=>'<tr>'+r.split('|').map(x=>i?`<td>${x}</td>`:`<th>${x}</th>`).join('')+'</tr>').join('')+'</table></div>',O=(t,q,o)=>({k:'o',t,q,o:o.split('|')});
// ---- Nội dung ----
// K  : hình động  'biểu tượng~chú thích;...'
// B  : bảng       'cột 1|cột 2;giá trị|giá trị'
// C  : trắc nghiệm, đáp án đúng viết TRƯỚC; số cuối = số đáp án đúng nếu nhiều hơn 1
// M  : ghép đôi   'mục=nhóm;mục=nhóm' (không dùng dấu = trong nội dung)
// O  : kéo thả, viết theo THỨ TỰ ĐÚNG
// F  : tự luận khởi động ; f(tiêu đề, câu hỏi) : tự luận khác
// S  : một mục ('số', 'tên', [hoạt động], 'chốt 1|chốt 2'). Số mục dùng: 1, 2.1, 2.2, 2.3, 2.4, 3, 4
const P=[
S('1','Khởi động',[K('🙂~Tình huống;❓~Vấn đề'),O('Sắp xếp','Xếp theo thứ tự đúng.','Bước một|Bước hai|Bước ba'),F('Em dự đoán điều gì?')],'Câu chốt trọn ý, dài một đến hai dòng.'),
S('2.1','Tên mục kiến thức',[B('Cột A|Cột B;1|2'),C('Một đáp án','Câu hỏi?','Đúng|Sai 1|Sai 2'),C('Nhiều đáp án','Chọn các ý đúng.','Đúng 1|Đúng 2|Sai',2),M('Ghép đôi','','Nhóm A|Nhóm B','Mục 1=Nhóm A;Mục 2=Nhóm B')],'Câu chốt 1.|Câu chốt 2.'),
S('3','Luyện tập',[C('Luyện','Câu hỏi?','Đúng|Sai')],'Câu chốt.'),
S('4','Vận dụng',[f('Vận dụng','Em sẽ áp dụng thế nào?')],'Câu chốt.')];
hoanThien();
