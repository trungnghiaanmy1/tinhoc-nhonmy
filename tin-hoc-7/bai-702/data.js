const BAI_HOC={"khoi": 7, "so": 2, "ten": "Phần mềm máy tính", "khoa": "tin7-bai02-v5", "muctieu": ["Phân biệt được hệ điều hành và phần mềm ứng dụng.", "Nhận biết loại tệp qua phần mở rộng."]};
const c=(t,q,o,a,h,ok)=>({k:'c',t,q,o,a:[].concat(a),h,ok});
const m=(t,q,cols,r,h,ok)=>({k:'m',t,q,cols,r,h,ok});
const f=(t,q,mau,tu)=>({k:'f',t,q,mau,tu});
const L='Phân biệt: vật em cầm, ký hiệu em thấy, điều em hiểu ra.',NHIN='Nhìn kỹ đồ vật đi cùng con số rồi chọn lại.',D='Chính xác! Con số đã cho em biết thêm một điều.';
const so=(t,o)=>c(t,'<span class="big">39</span> nghĩa là gì?',o,0,NHIN,D);
const DS=['Đúng','Sai'];
const H=t=>`<h3 class="muccon">${t}</h3>`,TTDL=['Thông tin','Dữ liệu'];
const bang=[['Hà Nội','43,8 11,2 73,2 39,0 157,2 200,7 438,6 298,3 248,3 177,1 23,8 65,9'],['Huế','201,0 126,6 34,1 119,2 127,9 134,2 258,7 78,2 216,6 325,9 484,5 560,5'],['Đà Nẵng','78,9 36,1 24,5 89,5 40,9 92,2 216,3 117,1 168,8 308,5 518,6 163,5']];
const C=(t,q,o,k=1)=>c(t,q,o.split('|'),k>1?[...Array(k).keys()]:0,''),M=(t,q,cols,d)=>m(t,q,[cols.split('|')],d.split(';').map(x=>x.split('=')),''),F=q=>f('Chia sẻ ý kiến',q),K=s=>canh(s.split(';').map(x=>x.split('~'))),S=(n,t,b,g)=>({n,t,b,chot:g.split('|')});
const B=s=>'<div class="kv cuon"><table>'+s.split(';').map((r,i)=>'<tr>'+r.split('|').map(x=>i?`<td>${x}</td>`:`<th>${x}</th>`).join('')+'</tr>').join('')+'</table></div>';
const P=[S('1','Khởi động',[K('💻~Máy tính mới;🔌~Chỉ có phần cứng;❓~Chưa làm được gì'),F('Theo em, máy tính còn thiếu gì để em soạn được một bài văn?')],'Máy tính cần phần cứng và phần mềm.'),
S('2.1','Hệ điều hành',[K('🖥️~Phần cứng;⚙️~Hệ điều hành;📝~Ứng dụng;🧑~Người dùng'),C('Vai trò','Hệ điều hành làm những việc nào? (chọn nhiều)','Quản lí thiết bị phần cứng|Tạo môi trường cho ứng dụng chạy|Quản lí tệp và thư mục|Tự viết bài văn thay em',3),C('Ví dụ','Đâu là hệ điều hành?','Windows|Word|Paint|Google Chrome'),M('Bắt buộc hay tuỳ chọn?','','Bắt buộc|Cài theo nhu cầu','Hệ điều hành=Bắt buộc;Phần mềm vẽ=Cài theo nhu cầu;Trò chơi=Cài theo nhu cầu')],'Hệ điều hành điều phối hoạt động chung, quản lí phần cứng và là môi trường cho phần mềm ứng dụng.'),
S('2.2','Phần mềm ứng dụng',[K('📄~.docx;📊~.xlsx;🖼️~.jpg;🎵~.mp3'),M('Phần mở rộng','Loại tệp nào?','Văn bản|Bảng tính|Hình ảnh|Âm thanh','baocao.docx=Văn bản;diem.xlsx=Bảng tính;hoa.jpg=Hình ảnh;baihat.mp3=Âm thanh'),C('Tìm phần mở rộng','Phần mở rộng của tệp “anh.lop.7a.png” là','png|lop|7a|anh')],'Phần mềm ứng dụng giúp làm công việc cụ thể.|Phần mở rộng là các kí tự sau dấu chấm cuối cùng, cho biết loại tệp.'),
S('3','Luyện tập',[M('Phân loại','','Hệ điều hành|Ứng dụng','Android=Hệ điều hành;Linux=Hệ điều hành;PowerPoint=Ứng dụng;Zalo=Ứng dụng')],'Hệ điều hành khác phần mềm ứng dụng.'),
S('4','Vận dụng',[C('Tạo nội dung','Muốn sửa nội dung tệp văn bản, em dùng','Phần mềm soạn thảo|Chỉ hệ điều hành|Loa'),f('Máy của em','Kể hai phần mềm ứng dụng em hay dùng và công dụng của chúng.')],'Chọn đúng phần mềm cho công việc.')];
hoanThien();
bo(`1 O Xếp thứ tự khi dùng máy tính.|Bật máy|Hệ điều hành khởi động|Mở phần mềm ứng dụng|Làm việc
2.1 C Máy tính không có hệ điều hành thì|người dùng rất khó sử dụng|chạy nhanh hơn|tự soạn văn
2.1 X Hệ điều hành cho điện thoại là (chọn nhiều)|Android|iOS|!Excel
2.2 M Dùng phần mềm nào?|Soạn đơn=Word|Tính điểm=Excel|Làm bài trình chiếu=PowerPoint
3 C Tệp “nhac.mp3” là tệp|âm thanh|hình ảnh|văn bản
4 C Đổi phần mở rộng tệp tuỳ tiện có thể|làm không mở được tệp|làm tệp đẹp hơn|tăng tốc máy`);
// Chốt kiến thức viết đầy đủ
P[0].chot[0]="Máy tính cần cả phần cứng lẫn phần mềm thì mới làm được việc theo yêu cầu của con người.";
P[2].chot[0]="Phần mềm ứng dụng giúp em làm những việc cụ thể như soạn văn bản, vẽ tranh hay tính điểm.";
P[3].chot[0]="Hệ điều hành quản lí chung cả máy, còn phần mềm ứng dụng chỉ phục vụ từng công việc riêng.";
P[4].chot[0]="Mỗi công việc hợp với một loại phần mềm, chọn đúng phần mềm sẽ làm nhanh và đẹp hơn.";
// Tình huống mở đầu (không làm lệch bài đã lưu)
P[0].dan="Nhà bạn Hoa vừa mua máy tính mới, đủ màn hình, bàn phím, chuột. Hoa háo hức bật lên để làm văn nhưng máy chưa làm được gì.";
