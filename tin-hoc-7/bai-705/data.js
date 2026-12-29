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
const P=[S('1','Khởi động',[K('💬~Nhóm chat lớp;👎~Nhiều tin chê một bạn;😔~Bạn ấy rời nhóm'),F('Nếu ở trong nhóm, em sẽ làm gì?')],'Lời nói trên mạng cũng có thể làm người khác tổn thương.'),
S('2.1','Giao tiếp có văn hoá',[K('✍️~Nghĩ;🙂~Lịch sự;📨~Gửi'),C('Nên làm','Việc nên làm khi giao tiếp trên mạng (chọn nhiều)','Dùng lời lẽ lịch sự|Tôn trọng ý kiến khác|Chế giễu bạn|Hỏi trước khi đăng ảnh bạn',2),C('Bị bắt nạt','Khi bị bắt nạt trên mạng, em nên','Nhờ người lớn giúp đỡ|Chửi lại|Im lặng chịu một mình')],'Luôn dùng ngôn ngữ lịch sự.|Khi bị bắt nạt, nhờ người lớn tư vấn.'),
S('2.2','Gặp thông tin xấu',[K('⚠️~Trang lạ hiện ra;❌~Đóng ngay;🗣️~Báo người lớn'),M('Nên hay không?','','Nên|Không nên','Đóng ngay trang xấu=Nên;Bấm vào liên kết lạ=Không nên;Nhờ cài phần mềm chặn=Nên;Gửi trang đó cho bạn=Không nên')],'Chỉ truy cập trang phù hợp lứa tuổi; đóng ngay trang xấu.'),
S('2.3','Phòng tránh nghiện Internet',[K('🎮~Chơi suốt đêm;😵~Mệt mỏi;⚽~Đá bóng cùng bạn'),C('Tác hại','Nghiện Internet gây hại đến (chọn nhiều)','Sức khoẻ|Học tập|Giao tiếp|Màu sơn nhà',3),C('Phòng tránh','Cách nào giúp phòng tránh?','Giới hạn thời gian, chơi thể thao|Để máy cạnh gối|Bỏ bữa để chơi')],'Phòng tránh: chia sẻ, rời xa, giới hạn, theo đuổi sở thích lành mạnh.'),
S('3','Luyện tập',[C('Kết bạn','Người lạ gửi lời mời và liên kết, em','Không bấm, hỏi người lớn|Bấm ngay|Gửi thông tin cho họ')],'Cẩn trọng khi nói, kết bạn, bấm liên kết.'),
S('4','Vận dụng',[C('Giúp bạn','Bạn em có biểu hiện nghiện game, em','Trò chuyện, rủ bạn chơi thể thao, báo người lớn khi cần|Mặc kệ|Rủ chơi thêm'),f('Thông điệp','Viết một câu khẩu hiệu về ứng xử trên mạng.')],'Ứng xử văn hoá, dùng Internet hợp lí.')];
hoanThien();
