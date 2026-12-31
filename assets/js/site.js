try{if(localStorage.getItem('thanh-theme')==='light')document.documentElement.dataset.theme='light'}catch(_){}
/* Cổng thông tin học tập THANH · giao diện mới
   Dùng cho: index.html, chuong-trinh.html, gioi-thieu.html, lien-he.html
   Các trang trong mon-hoc/ vẫn dùng assets/css/portal.css và assets/js/portal.js như cũ */
{
const LANG_KEY='thanh-portal-language';
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const sess={get(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}};
let lang=store.get(LANG_KEY)==='en'?'en':'vi';

const YT='https://www.youtube.com/@thanhdoan0990',LI='https://www.linkedin.com/in/thanhdoan0990/',FB='https://www.facebook.com/dtt0990',ZALO='https://zalo.me/0986164209',MAIL='tuanthanhdoanphd@gmail.com';
const IMG='assets/images/',PHOTO=IMG+'thanh-portrait.jpg',QR=IMG+'zalo-qr.png';
const PAGES={home:'index.html',courses:'chuong-trinh.html',classroom:'lop-hoc.html',about:'gioi-thieu.html',blog:'blog/',contact:'lien-he.html',showcase:'san-pham-ai.html'};

/* ---------- Nội dung song ngữ ---------- */
const T={
vi:{
 portal:'Cổng thông tin học tập',who:'Đoàn Tuấn Thanh · Giảng viên',search:'Tìm môn học',zalo:'Kết nối Zalo',
 blogLbl:'Chia sẻ và phụng sự cho cộng đồng',blogH:'Blog',blogP:'Kiến thức, xu hướng và tài nguyên về kỹ năng, AI và marketing, viết để người học áp dụng được ngay.',blogBack:'Tất cả bài viết',blogMore:'Đọc bài',blogNew:'Bài viết mới',blogAll:'Xem tất cả bài viết',blogVi:'',
 nav:{home:'Trang chủ',courses:'Chương trình học',classroom:'Lớp học',about:'Giới thiệu',blog:'Blog',contact:'Liên hệ'},
 tab:{home:'Trang chủ',courses:'Môn học',classroom:'Lớp học',about:'Giảng viên',blog:'Blog',contact:'Liên hệ'},
 l1:'Học có định hướng',l2:'Làm có kết quả',lead:'Đề cương, bài giảng và thực hành theo từng môn học',
 explore:'Khám phá chương trình',aboutBtn:'Về giảng viên',role:'Giảng viên thỉnh giảng',
 cont:'Chọn mức học phù hợp',course:'Môn',practice:'thực hành',ringAria:'Thời lượng của mức học',periods:'buổi',fmtNote:'Áp dụng cho môn 02 đến 07',fmtBtn:'Xem chương trình',
 fmts:[['1 ngày','Mức ngắn','2','2 buổi','Học sinh, sinh viên hoặc người đi làm muốn nắm nhanh kỹ năng cốt lõi'],['2 ngày','Mức chuẩn','4','4 buổi','Học sinh, sinh viên, người đi làm hoặc doanh nghiệp, có thời gian luyện tập sâu'],['3 ngày','Mức mở rộng','6','6 buổi','Đào tạo nội bộ doanh nghiệp, có một ngày làm trọn một dự án thật']],
 meta:[['03','buổi'],['02','buổi nộp bài'],['20/80','lý thuyết / thực hành']],resume:'Học tiếp',
 progLbl:'Chương trình đào tạo',progH:'Chọn môn học',seeAll:'Xem tất cả chương trình',
 open:'Đang mở',locked:'Tạm khóa',all:'Tất cả',
 connLbl:'Cùng giữ kết nối',connH:'Kết nối và chia sẻ',
 ytTag:'Học có mục đích, làm được ngay',ytSub:'Bài giảng ngắn, kỹ năng và sản phẩm AI',socLi:'Marketing | Thương hiệu',socFb:'Đời sống | Nghề nghiệp',socYt:'Video | Bài giảng',
 liTag:'Góc nhìn chuyên môn',liSub:'người theo dõi LinkedIn, hơn 500 kết nối',fbTag:'Câu chuyện và trải nghiệm',fbSub:'người theo dõi Facebook',
 foot:'© 2026 Cổng thông tin học tập',
 priLbl:'Học riêng',priH:'Muốn học riêng cùng giảng viên?',priP:'Các chương trình chủ yếu được tổ chức theo đặt hàng của nhà trường và doanh nghiệp. Nếu bạn muốn học riêng, hãy nhắn trực tiếp để trao đổi nội dung và lịch học.',priChips:['Tối đa 3 người','Online hoặc trực tiếp','Hiệu quả nhất khi kèm 1:1'],priBtn:'Nhắn Zalo',
 orgLbl:'Nhà trường, doanh nghiệp',orgH:'Mời giảng dạy theo nhu cầu',orgP:'Chọn môn và mức 1, 2 hoặc 3 ngày. Giáo trình được điều chỉnh theo đối tượng và mục tiêu của đơn vị.',orgBtn:'Liên hệ trao đổi',
 shLbl:'Thư viện tham khảo',shH:'Sản phẩm AI minh họa',shP:'Hình ảnh, video và nội dung được tạo cùng AI, để bạn tham khảo cách làm và chất lượng có thể đạt được.',shLocked:'Tạm khóa',shSoon:'Bộ sản phẩm đang được chuẩn bị và sẽ mở sớm',shBtn:'Xem trang sản phẩm',shTypes:['Thương hiệu','Sự kiện','Thời trang','Đào tạo','Nội bộ','Cá nhân'],shCourse:'Gắn với môn Kỹ năng ứng dụng công nghệ trong thời đại AI',
 audLbl:'Bạn là ai?',audPick:'Chọn đối tượng',audAll:'Tất cả',audFit:'Môn phù hợp',audLevel:'Mức phù hợp',audHint:'Chọn nhóm của bạn để xem môn học và mức thời lượng phù hợp',
 aud:{thpt:['Học sinh THPT','THPT','Các môn được tổ chức qua nhà trường. Môn 7 giúp bạn định hướng nghề nghiệp và làm hồ sơ hoạt động, môn 1 giúp bạn dùng AI để học hiệu quả.','Xem các môn'],
  nghe:['Học viên trường nghề','Trường nghề','Học qua chương trình của trường, ít lý thuyết, nhiều tình huống gần với nghề bạn đang học.','Xem các môn'],
  dh:['Sinh viên cao đẳng, đại học','Cao đẳng, đại học','Học qua chương trình của trường, có đánh giá theo thang điểm. Mức chuẩn 4 buổi cho bạn thêm thời gian luyện tập.','Xem các môn'],
  work:['Người đi làm','Người đi làm','Muốn học riêng, bạn nhắn trực tiếp giảng viên. Mỗi nhóm tối đa 3 người, online hoặc trực tiếp, hiệu quả nhất khi kèm 1:1.','Nhắn Zalo'],
  org:['Nhà trường, doanh nghiệp','Nhà trường, doanh nghiệp','Chọn môn và mức 1, 2 hoặc 3 ngày. Mức mở rộng có một ngày làm trọn một dự án thật của đơn vị.','Liên hệ trao đổi']},
 lvl:{A:'2 buổi · 1 ngày',B:'4 buổi · 2 ngày',C:'6 buổi · 3 ngày'},short:{'01':'AI','02':'Giao tiếp','03':'Làm việc nhóm','04':'Thuyết trình, đàm phán','05':'Phản biện','06':'Học tập, khởi nghiệp','07':'Marketing bản thân','08':'Marketing sáng tạo','09':'Marketing xanh','10':'Quản lý thời gian','11':'Lắng nghe'},
 qzLbl:'Thử nhanh 60 giây',qzH:'Mini test IQ và EQ',qzP:'Năm câu hỏi vui về tư duy logic và cách ứng xử, chỉ để giải trí chứ không phải bài đo chính thức.',qzStart:'Bắt đầu',qzAgain:'Chơi lại',qzOf:'Câu',qzLogic:'Tư duy logic',qzEmo:'Ứng xử',qzGo:'Xem môn gợi ý',
 qzRes:[[5,'Sắc bén cả lý lẫn tình','Bạn vừa suy luận nhanh vừa ứng xử khéo. Thử sức với một tình huống thật trong môn học xem sao.'],[4,'Rất ổn','Bạn chỉ hụt một chút, một môn học ngắn sẽ giúp bạn hoàn thiện nốt phần còn lại.'],[2,'Khá thú vị','Bạn có nền tảng tốt, luyện thêm một chút sẽ thấy khác ngay.'],[0,'Khởi động thôi','Câu hỏi nhanh rất dễ khiến mình vội, bạn thử lại lần nữa và chậm hơn một nhịp nhé.']],
 rqLbl:'Giáo trình theo yêu cầu',rqH:'Chưa có môn bạn cần?',rqP:'Giảng viên nhận xây dựng giáo trình riêng cho cá nhân, nhà trường và doanh nghiệp. Bạn chỉ cần mô tả ngắn nhu cầu, giảng viên sẽ liên hệ lại để trao đổi chi tiết.',rqOpen:'Gửi nhu cầu',
 rqName:'Họ tên',rqContact:'Email hoặc số điện thoại',rqRole:'Bạn là',rqRoles:['Cá nhân','Nhà trường','Doanh nghiệp','Khác'],rqTopic:'Chủ đề mong muốn',rqLearners:'Người học và số lượng',rqLearnersPh:'Ví dụ: 30 nhân viên kinh doanh',rqLen:'Thời lượng mong muốn',rqLens:['1 ngày','2 ngày','3 ngày','Học riêng theo buổi','Chưa rõ'],
 rqNeed:'Mô tả nhu cầu',rqNeedPh:'Bạn muốn người học làm được gì sau khóa học? Có tình huống cụ thể nào không?',rqLink:'Link nội dung tham khảo (nếu có)',rqLinkPh:'Dán link bài viết, video hoặc khóa học bạn thấy hợp ý',rqFile:'File minh họa (tùy chọn, tối đa 2 MB)',rqFileHint:'Ảnh, PDF, Word, PowerPoint hoặc Excel',
 rqSend:'Gửi yêu cầu',rqSending:'Đang gửi…',rqOk:'Đã nhận yêu cầu của bạn. Giảng viên sẽ liên hệ lại sớm.',rqErr:'Chưa gửi được. Bạn thử lại hoặc nhắn Zalo nhé.',rqBig:'File lớn hơn 2 MB. Bạn chọn file nhỏ hơn hoặc dán link thay thế.',rqMiss:'Bạn điền giúp các ô có dấu *.',rqFallback:'Nội dung đã được sao chép. Bạn dán vào Zalo để gửi giảng viên nhé.',
 rqMsg:(d)=>`Chào thầy Thanh, tôi muốn đặt giáo trình riêng.\nHọ tên: ${d.name}\nLiên hệ: ${d.contact}\nBạn là: ${d.role}\nChủ đề: ${d.topic}\nNgười học: ${d.learners}\nThời lượng: ${d.length}\nNhu cầu: ${d.need}\nLink: ${d.link}`,
 shSt:{editing:'Đang hoàn thiện',contact:'Liên hệ giảng viên',enrolled:'Dành cho học viên'},shUpd:'Đang cập nhật',shOpened:(a,b)=>`${a}/${b} sản phẩm đã mở`,shAllT:'Tất cả',shFmtL:'Định dạng',shTopL:'Chủ đề',shFmt:{image:'Hình ảnh',video:'Video',doc:'Tài liệu',audio:'Âm thanh',link:'Liên kết'},shNew:'Mới cập nhật',shView:'Xem',shClose:'Đóng',shOpenLink:'Mở liên kết',shCount:n=>`${n} sản phẩm`,shOpenNow:'Đang mở',
 spotLbl:'Môn học nổi bật',spotCta:'Xem môn học',spotPrev:'Môn trước',spotNext:'Môn tiếp theo',
 catLbl:'Danh mục chương trình',catH:'Danh mục môn học',catP:'Mở theo kế hoạch đào tạo',catSearch:'Tìm theo tên hoặc nhóm kỹ năng',filterAria:'Lọc trạng thái',
 none:'Chưa có môn học phù hợp',noneQ:q=>`Chưa có môn học phù hợp với “${q}”`,
 abLbl:'Về giảng viên',abP:'Kết nối kinh nghiệm marketing thực tiễn với nghiên cứu và giảng dạy',contactBtn:'Liên hệ giảng viên',
 stats:[['Marketing','15+ năm','Bán lẻ, B2B, thương hiệu và sự kiện'],['Bán lẻ B2C','8 năm','Trưởng bộ phận Marketing, hệ thống Co.opmart'],['Marketing B2B','7 năm','Thương hiệu, truyền thông, triển lãm quốc tế']],
 brLbl:'Thương hiệu cá nhân',brH:'Chia sẻ và phụng sự cho cộng đồng',brP:'Mỗi môn học, bài viết và sản phẩm ở đây đều chung một tinh thần: học để làm được, rồi chia sẻ lại cho người đi sau.',
 quoteLbl:'Góc nhìn của giảng viên',quote:'Những gì tôi chia sẻ ở đây là điều tôi đã học, đã làm và đã va chạm trong nghề. Lý thuyết là nền, nhưng bài học nào cũng bắt đầu từ một tình huống thật, để bạn học xong có thể mang vào công việc ngay',
 eduLbl:'Nền tảng học thuật',edu:['Cử nhân Marketing','Thạc sĩ Marketing','Nghiên cứu sinh Tiến sĩ Kinh tế và Quản trị, Đại học Tomas Bata ở Zlín, Cộng hòa Séc, bắt đầu từ năm 2027'],
 tLbl:'Hoạt động giảng dạy',tH:'Các cơ sở đã tham gia giảng dạy',tRoles:'Giảng viên thỉnh giảng, báo cáo viên, cố vấn chuyên môn',
 schools:[['Cao đẳng Văn hóa Nghệ thuật TP.HCM','Đơn vị triển khai môn Kỹ năng ứng dụng công nghệ trong thời đại AI'],['Cao đẳng Kinh tế Kỹ thuật TP.HCM',''],['Đại học Mở TP.HCM',''],['Đại học Văn Lang','']],
 resLbl:'Nghiên cứu học thuật · Cần quyền truy cập',resH:'Công trình khoa học và bài báo công bố',unlock:'Xin quyền truy cập',resP:'Chỉ những email được giảng viên cấp quyền mới mở được. Tài liệu chỉ xem trực tuyến, không tải về.',resOpen:'Đăng nhập để xem',
 instLbl:'Đơn vị kết nối giảng viên',inst:'Viện Ứng dụng Khoa học Tâm lý – Giáo dục',instBtn:'Trao đổi về chương trình đào tạo',
 ctLbl:'Kết nối với giảng viên',ctH:'Kết nối với giảng viên',ctP:'Chương trình học, bài giảng, tài liệu hoặc hợp tác đào tạo',
 ctAvail:'Thường phản hồi trong ngày',chTh:['Kênh','Thông tin'],chZ:'Nhanh nhất',chE:'Gửi tài liệu, đề nghị hợp tác',chW:'Từ nước ngoài',chP:'Giờ hành chính',chLi:'Góc nhìn chuyên môn',chFb:'Câu chuyện và trải nghiệm',chYt:'Bài giảng và video',open2:'Mở',call:'Gọi',
 infoLbl:'Thông tin liên hệ',lecturer:'Giảng viên',email:'Email',copy:'Sao chép',copied:'Đã sao chép',copyFail:'Hãy chọn và sao chép',phone:'Điện thoại | Zalo | WhatsApp',openZalo:'Mở Zalo',
 qrH:'Quét mã bằng Zalo',qrP:'Gửi lời nhắn trực tiếp',qrAlt:'Mã QR Zalo của giảng viên Đoàn Tuấn Thanh',
 formLbl:'Soạn lời nhắn',fName:'Họ và tên',fTopic:'Chủ đề',fBody:'Nội dung',topics:['Chương trình học','Nội dung bài giảng','Tài liệu tham khảo','Hợp tác đào tạo','Mở khóa công trình nghiên cứu'],
 fBtn:'Sao chép lời nhắn',fHint:'Dán vào Zalo hoặc email',fOk:'Đã sao chép. Mở Zalo hoặc email và dán để gửi cho giảng viên',fFail:'Không sao chép tự động được. Hãy chọn nội dung và sao chép thủ công',
 msg:(n,t,b)=>`Chào thầy Thanh, em là ${n}.\nChủ đề: ${t}\n\n${b}`,
 photoAlt:'Giảng viên Đoàn Tuấn Thanh trình bày tại hội nghị',profile:'Xem hồ sơ giảng viên',home:'Trang chủ',
 titles:{classroom:'Lớp học | Đoàn Tuấn Thanh',home:'Đoàn Tuấn Thanh | Chia sẻ và phụng sự cho cộng đồng',courses:'Chương trình học | Đoàn Tuấn Thanh',about:'Giới thiệu | Đoàn Tuấn Thanh',contact:'Liên hệ | Đoàn Tuấn Thanh',showcase:'Sản phẩm AI minh họa | Đoàn Tuấn Thanh',blog:'Blog | Đoàn Tuấn Thanh'},
 clLbl:'Không gian lớp học',clP:'Chọn ngành, chọn lớp để xem lịch học từng buổi, phòng học và vào nộp bài đúng lớp của bạn.',
 clS:['Dành cho học viên','Nộp bài','Đăng nhập bằng tài khoản Google đã đăng ký với giảng viên, chọn buổi rồi tải bài lên. Bạn xem lại được bài đã nộp và điểm khi giảng viên công bố.',['Nộp file Word, PDF, PowerPoint, ảnh chụp hoặc video','Nộp lại trong thời gian mở sẽ thay bài cũ','Thông tin bài nộp chỉ giảng viên xem được'],'Vào nộp bài'],
 clT:['Dành cho giảng viên','Chấm điểm','Khu vực dành riêng cho giảng viên.','Vào trang chấm'],
 clMat:'Mở bài giảng của ngành',clMatNote:'Bài giảng mở bằng tài khoản Google đã đăng ký với giảng viên, mỗi ngành chỉ xem được bài giảng của ngành mình.',clStep1:'Chọn ngành',clStep2:'Chọn lớp',clLock:'Tạm khóa',clPick:'Chọn một lớp để xem lịch học.',clAllLock:'Lịch dạy các lớp đang tạm khóa để điều chỉnh. Giảng viên sẽ cập nhật lại khi có lịch mới.',clLoading:'Đang tải lịch lớp',clErr:'Chưa tải được lịch lớp. Vui lòng tải lại trang.',
 clCur:'Lớp đang chọn',clRoom:'Phòng',clSize:'Sĩ số',clSess:'buổi',clB:'Buổi',clNext:n=>`Buổi ${n} bắt đầu sau`,clLive:n=>`Đang diễn ra buổi ${n}, còn`,clDone:'Lớp đã hoàn thành tất cả các buổi',
 clU:['ngày','giờ','phút','giây'],clSt:{soon:'Sắp diễn ra',live:'Đang diễn ra',done:'Đã xong'},clGo:m=>`Nộp bài lớp ${m}`,clFirst:'Buổi đầu',clStudents:'học viên',
 clWd:['Chủ Nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'],clNote:'Mỗi lớp có mã riêng do giảng viên cấp. Học viên chưa có tên trong danh sách lớp sẽ không vào được phần nộp bài.',
 themeL:'Chuyển sang nền sáng',themeD:'Chuyển sang nền tối',
 langBtn:'Switch to English'
},
en:{
 portal:'Learning Portal',who:'Đoàn Tuấn Thanh · Lecturer',search:'Search courses',zalo:'Chat on Zalo',
 blogLbl:'Giving Back to the Community',blogH:'Blog',blogP:'Ideas, trends and resources on skills, AI and marketing, written so learners can put them to use right away.',blogBack:'All posts',blogMore:'Read',blogNew:'Latest posts',blogAll:'See all posts',blogVi:'Posts are written in Vietnamese.',
 nav:{home:'Home',courses:'Courses',classroom:'Classroom',about:'About',blog:'Blog',contact:'Contact'},
 tab:{home:'Home',courses:'Courses',classroom:'Class',about:'Lecturer',blog:'Blog',contact:'Contact'},
 l1:'Learn with purpose',l2:'Deliver results',lead:'Syllabi, lectures and practice for every course',
 explore:'Explore courses',aboutBtn:'Meet the lecturer',role:'Visiting Lecturer',
 cont:'Pick the right format',course:'Course',practice:'practice',ringAria:'Length of the format',periods:'sessions',fmtNote:'Available for courses 02 to 07',fmtBtn:'View courses',
 fmts:[['1 day','Short format','2','2 sessions','Students or working professionals who want the core skills fast'],['2 days','Standard format','4','4 sessions','Students, professionals or companies, with time for deeper practice'],['3 days','Extended format','6','6 sessions','In-house corporate training, with a full day on a real project']],
 meta:[['03','sessions'],['02','submission sessions'],['20/80','theory / practice']],resume:'Resume',
 progLbl:'Programs',progH:'Choose a course',seeAll:'View all courses',
 open:'Open',locked:'Paused',all:'All',
 connLbl:'Follow along',connH:'Stay connected',
 ytTag:'Learn with purpose, put it into practice',ytSub:'Short lessons, skills and AI work',socLi:'Marketing | Branding',socFb:'Life | Career',socYt:'Video | Lessons',
 liTag:'Professional insights',liSub:'LinkedIn followers and 500+ connections',fbTag:'Stories from work and life',fbSub:'Facebook followers',
 foot:'© 2026 Learning Portal',
 priLbl:'One to one',priH:'Want to learn with the lecturer privately?',priP:'Most courses run at the request of schools and companies. If you would like to learn on your own, send a message to agree on topics and schedule.',priChips:['Up to 3 people','Online or in person','Works best one to one'],priBtn:'Message on Zalo',
 orgLbl:'Schools and companies',orgH:'Invite the lecturer to teach',orgP:'Pick a course and a 1, 2 or 3 day format. Materials are adapted to your learners and goals.',orgBtn:'Start a conversation',
 shLbl:'Showcase',shH:'AI showcase',shP:'Images, videos and writing made with AI, so you can see how they were made and what quality is possible.',shLocked:'Locked',shSoon:'The collection is being prepared and will open soon',shBtn:'View the showcase',shTypes:['Branding','Events','Fashion','Training','Internal comms','Personal brand'],shCourse:'Linked to the course Applying Technology in the AI Era',
 audLbl:'Who are you?',audPick:'Choose your group',audAll:'All',audFit:'Courses for you',audLevel:'Formats for you',audHint:'Pick your group to see the courses and formats that fit',
 aud:{thpt:['High school students','High school','Courses run through your school. Course 7 helps you plan a career path and build an activity profile, course 1 helps you learn better with AI.','See courses'],
  nghe:['Vocational students','Vocational','Taught through your school, with less theory and more cases close to your trade.','See courses'],
  dh:['College and university students','College, university','Taught through your school with graded work. The 16 period format gives you more time to practise.','See courses'],
  work:['Working professionals','Professionals','To learn privately, message the lecturer. Groups of up to 3, online or in person, best one to one.','Message on Zalo'],
  org:['Schools and companies','Schools, companies','Pick a course and a 1, 2 or 3 day format. The extended format includes a full day on a real project.','Start a conversation']},
 lvl:{A:'2 sessions · 1 day',B:'4 sessions · 2 days',C:'6 sessions · 3 days'},short:{'01':'AI','02':'Communication','03':'Teamwork','04':'Presenting, negotiating','05':'Critical thinking','06':'Learning, startups','07':'Self marketing','08':'Creative marketing','09':'Green marketing','10':'Time management','11':'Listening'},
 qzLbl:'60 second challenge',qzH:'Mini IQ and EQ test',qzP:'Five light questions on logic and people skills. It is just for fun, not a formal test.',qzStart:'Start',qzAgain:'Play again',qzOf:'Question',qzLogic:'Logic',qzEmo:'People skills',qzGo:'See suggested course',
 qzRes:[[5,'Sharp on both fronts','You reason quickly and handle people well. Try a real case in one of the courses.'],[4,'Very good','You slipped on just one. A short course will round off the rest.'],[2,'Nice start','You have a good base, and a little practice will show quickly.'],[0,'Warming up','Quick questions make anyone rush, so try again and take it a little slower.']],
 rqLbl:'Custom courses',rqH:'Looking for a course that is not listed?',rqP:'The lecturer designs custom courses for individuals, schools and companies. Describe what you need in a few lines and the lecturer will get back to you to talk it through.',rqOpen:'Send your request',
 rqName:'Full name',rqContact:'Email or phone',rqRole:'You are',rqRoles:['An individual','A school','A company','Other'],rqTopic:'Topic you want',rqLearners:'Learners and group size',rqLearnersPh:'For example: 30 sales staff',rqLen:'Preferred length',rqLens:['1 day','2 days','3 days','Private sessions','Not sure yet'],
 rqNeed:'What you need',rqNeedPh:'What should learners be able to do after the course? Any specific situations?',rqLink:'Reference link (optional)',rqLinkPh:'Paste a link to an article, video or course you like',rqFile:'Sample file (optional, up to 2 MB)',rqFileHint:'Image, PDF, Word, PowerPoint or Excel',
 rqSend:'Send request',rqSending:'Sending…',rqOk:'Request received. The lecturer will get back to you soon.',rqErr:'Could not send. Please try again or message on Zalo.',rqBig:'The file is over 2 MB. Pick a smaller file or paste a link instead.',rqMiss:'Please fill in the fields marked *.',rqFallback:'Your request has been copied. Paste it into Zalo to send it to the lecturer.',
 rqMsg:(d)=>`Hello, I would like a custom course.\nName: ${d.name}\nContact: ${d.contact}\nI am: ${d.role}\nTopic: ${d.topic}\nLearners: ${d.learners}\nLength: ${d.length}\nNeeds: ${d.need}\nLink: ${d.link}`,
 shSt:{editing:'In progress',contact:'Contact the lecturer',enrolled:'For enrolled learners'},shUpd:'Updating',shOpened:(a,b)=>`${a} of ${b} pieces open`,shAllT:'All',shFmtL:'Format',shTopL:'Topic',shFmt:{image:'Images',video:'Video',doc:'Documents',audio:'Audio',link:'Links'},shNew:'Latest',shView:'View',shClose:'Close',shOpenLink:'Open link',shCount:n=>`${n} pieces`,shOpenNow:'Open',
 spotLbl:'Featured courses',spotCta:'View course',spotPrev:'Previous course',spotNext:'Next course',
 catLbl:'Course catalog',catH:'All courses',catP:'Courses open in line with the teaching schedule',catSearch:'Search by name or skill area',filterAria:'Filter by status',
 none:'No matching courses yet',noneQ:q=>`No courses match “${q}”`,
 abLbl:'About the lecturer',abP:'Bringing hands on marketing experience into research and the classroom',contactBtn:'Contact the lecturer',
 stats:[['Marketing','15+ years','Retail, B2B, branding and events'],['B2C retail','8 years','Head of Marketing at Co.opmart supermarkets'],['B2B marketing','7 years','Branding, communications and international trade shows']],
 brLbl:'Personal brand',brH:'Giving back to the community',brP:'Every course, article and project here shares one spirit: learn so you can do it, then pass it on to those who come next.',
 quoteLbl:'In his words',quote:'What I share here comes from what I have studied, done and run into on the job. Theory is the foundation, but every lesson starts from a real situation, so you can take it straight into your work',
 eduLbl:'Education',edu:['Bachelor of Marketing','Master of Marketing','Incoming PhD candidate in Economics and Management at Tomas Bata University in Zlín, Czech Republic, starting in 2027'],
 tLbl:'Teaching',tH:'Where he has taught',tRoles:'Visiting lecturer, guest speaker and academic advisor',
 schools:[['Ho Chi Minh City College of Culture and Arts','Home of the course Applying Technology in the AI Era'],['Ho Chi Minh City Technical Economic College',''],['Ho Chi Minh City Open University',''],['Van Lang University','']],
 resLbl:'Research · Access on request',resH:'Publications and research papers',unlock:'Ask for access',resP:'Only emails approved by the lecturer can open this folder. Papers are view only and cannot be downloaded.',resOpen:'Sign in to view',
 instLbl:'Partner institute',inst:'Institute of Applied Psychology and Education Sciences',instBtn:'Discuss a training program',
 ctLbl:'Get in touch',ctH:'Talk to the lecturer',ctP:'Questions about courses, lectures, reading materials or training partnerships',
 ctAvail:'Usually replies within the day',chTh:['Channel','Details'],chZ:'Fastest reply',chE:'Documents and partnership proposals',chW:'From outside Vietnam',chP:'Office hours',chLi:'Professional insights',chFb:'Stories from work and life',chYt:'Lessons and videos',open2:'Open',call:'Call',
 infoLbl:'Contact details',lecturer:'Lecturer',email:'Email',copy:'Copy',copied:'Copied',copyFail:'Select and copy it',phone:'Phone | Zalo | WhatsApp',openZalo:'Open Zalo',
 qrH:'Scan with Zalo',qrP:'Send a message straight away',qrAlt:'Zalo QR code for lecturer Đoàn Tuấn Thanh',
 formLbl:'Write a message',fName:'Your name',fTopic:'Topic',fBody:'Message',topics:['Courses','Lecture content','Reading materials','Training partnership','Access to research papers'],
 fBtn:'Copy message',fHint:'Then paste it into Zalo or an email',fOk:'Copied. Open Zalo or your email and paste it to send',fFail:'Automatic copy did not work. Please select the text and copy it yourself',
 msg:(n,t,b)=>`Hello Mr Thanh, my name is ${n}.\nTopic: ${t}\n\n${b}`,
 photoAlt:'Lecturer Đoàn Tuấn Thanh speaking at a conference',profile:'View lecturer profile',home:'Home',
 titles:{classroom:'Classroom | Doan Tuan Thanh',home:'Doan Tuan Thanh | Giving Back to the Community',courses:'Courses | Doan Tuan Thanh',about:'About | Doan Tuan Thanh',contact:'Contact | Doan Tuan Thanh',showcase:'AI showcase | Doan Tuan Thanh',blog:'Blog | Doan Tuan Thanh'},
 clLbl:'Class space',clP:'Pick your major and class to see the schedule for each session, the room, and hand in work to the right class.',
 clS:['For learners','Hand in work','Sign in with the Google account you registered with the lecturer, pick the session and upload your work. You can review what you sent and see your score once it is published.',['Word, PDF, PowerPoint, photos or video','A new upload while the session is open replaces the old one','Only the lecturer can see your submission'],'Hand in work'],
 clT:['For the lecturer','Grading','This area is for the lecturer only.','Open grading'],
 clMat:'Open your major\'s lectures',clMatNote:'Lectures open with the Google account you registered with the lecturer. Each major can only see its own lectures.',clStep1:'Pick a major',clStep2:'Pick a class',clLock:'Locked',clPick:'Pick a class to see its schedule.',clAllLock:'Class schedules are on hold while they are being adjusted. The lecturer will post them again once they are confirmed.',clLoading:'Loading class schedule',clErr:'Could not load the class schedule. Please reload the page.',
 clCur:'Selected class',clRoom:'Room',clSize:'Class size',clSess:'sessions',clB:'Session',clNext:n=>`Session ${n} starts in`,clLive:n=>`Session ${n} is on now, ends in`,clDone:'All sessions are complete',
 clU:['days','hrs','min','sec'],clSt:{soon:'Upcoming',live:'On now',done:'Done'},clGo:m=>`Hand in work for ${m}`,clFirst:'First session',clStudents:'learners',
 clWd:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],clNote:'Each class has its own code from the lecturer. Learners who are not on the class list cannot open the submission page.',
 themeL:'Switch to light mode',themeD:'Switch to dark mode',
 langBtn:'Chuyển sang tiếng Việt'
}};
const t=k=>T[lang][k];

const COURSES=[
 {s:'ai-tech',n:'01',img:'ai-course-cover.webp',c:'#7aa7ff',i:'<path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><rect x="7" y="7" width="10" height="10" rx="3"/><path d="M10 12h4"/>',
  vi:['Công nghệ và Năng lực số','Kỹ năng ứng dụng công nghệ trong thời đại AI','Dùng AI vận hành học tập và công việc'],
  en:['Technology and Digital Skills','Applying Technology in the Age of AI','Put AI to work in your studies and your job']},
 {s:'advanced-communication',n:'02',img:'course-advanced-communication.webp',c:'#ff9db8',i:'<path d="M4 5h11v8H8l-4 3z"/><path d="M15 9h5v8l-3-2h-6v-2"/>',
  vi:['Kỹ năng cá nhân','Kỹ năng giao tiếp nâng cao','Lắng nghe để hiểu, diễn đạt để kết nối'],
  en:['Personal Skills','Advanced Communication Skills','Listen to understand, speak to connect']},
 {s:'teamwork',n:'03',img:'course-teamwork.webp',c:'#5fe3c0',i:'<circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M2 20c.8-3 3-5 6-5s5.2 2 6 5M14 15c3 0 5.2 2 6 5"/>',
  vi:['Kỹ năng hợp tác','Kỹ năng làm việc nhóm','Cùng mục tiêu, rõ trách nhiệm, phối hợp đến kết quả'],
  en:['Collaboration Skills','Teamwork Skills','Shared goals, clear roles and results you reach together']},
 {s:'presentation-negotiation',n:'04',img:'course-presentation-negotiation.webp',c:'#b39bff',i:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M7 12l3-3 3 2 4-4"/>',
  vi:['Kỹ năng nghề nghiệp','Kỹ năng thuyết trình, đàm phán thương mại','Trình bày đề xuất, thương lượng điều khoản'],
  en:['Professional Skills','Presentation and Business Negotiation','Pitch a partnership and agree on the terms']},
 {s:'critical-thinking',n:'05',img:'course-critical-thinking.webp',c:'#ffd166',i:'<circle cx="10" cy="10" r="6"/><path d="M20 20l-5.5-5.5M8 10h4M10 8v4"/>',
  vi:['Tư duy và Giải quyết vấn đề','Kỹ năng phản biện và xử lý vấn đề','Kiểm chứng, tìm nguyên nhân, chọn cách xử lý'],
  en:['Thinking and Problem Solving','Critical Thinking and Problem Solving','Check the evidence, find the cause, pick the right fix']},
 {s:'effective-learning-entrepreneurship',n:'06',img:'course06-cover.webp',c:'#e9b85a',i:'<path d="M12 3c3 2 5 5 5 9l-2 3H9l-2-3c0-4 2-7 5-9z"/><circle cx="12" cy="10" r="1.5"/><path d="M9 18l-2 3M15 18l2 3"/>',
  vi:['Học tập và phát triển nghề nghiệp','Kỹ năng học tập hiệu quả và tư duy khởi nghiệp đổi mới sáng tạo','Tìm cách học của mình, giải quyết vấn đề của ngành'],
  en:['Learning and Career Growth','Effective Learning and Entrepreneurial Thinking','Find the way you learn best and take on a real problem in your field']},
 {s:'marketing-ban-than',n:'07',img:'course07-cover.webp',c:'#ff9a6b',i:'<circle cx="12" cy="7" r="3.5"/><path d="M5 20c1.2-3.6 3.8-5.5 7-5.5s5.8 1.9 7 5.5"/><path d="M18 3l.8 1.7 1.7.8-1.7.8L18 8l-.8-1.7-1.7-.8 1.7-.8z"/>',
  vi:['Học tập và phát triển nghề nghiệp','Kỹ năng marketing bản thân và định hướng nghề nghiệp','Giới thiệu mình đúng với cơ hội bạn muốn thử'],
  en:['Learning and Career Growth','Personal Marketing and Career Exploration','Introduce yourself well for the opportunity you want to try']},
 {s:'marketing-sang-tao',n:'08',img:'course08-cover.webp',c:'#d68cff',open:false,i:'<path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.6-1 1-2s0-2 1.2-2H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
  vi:['Marketing liên ngành','Marketing cho người làm sáng tạo','Hiểu khách hàng, định vị phong cách, bán được ý tưởng'],
  en:['Cross-disciplinary Marketing','Marketing for Creative Professionals','Understand your clients, position your style, sell your ideas']},
 {s:'marketing-xanh',n:'09',img:'course09-cover.webp',c:'#8fd694',open:false,i:'<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l8-8"/>',
  vi:['Marketing liên ngành','Marketing xanh và truyền thông bền vững','Nói đúng điều đã làm, chứng minh được điều đã nói'],
  en:['Cross-disciplinary Marketing','Green Marketing and Sustainability Communication','Say what you did, prove what you said']},
 {s:'quan-ly-thoi-gian',n:'10',img:'course10-cover.webp',c:'#ffb35c',i:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2"/><path d="M9 2h6"/>',
  vi:['Học tập và phát triển nghề nghiệp','Kỹ năng tổ chức công việc và quản lý thời gian','Nhìn rõ thời gian, chọn đúng việc, giữ được nhịp'],
  en:['Learning and Career Growth','Organising Work and Managing Time','See where your time goes, choose the right work, keep the pace']},
 {s:'lang-nghe-thau-hieu',n:'11',img:'course11-cover.webp',c:'#7fb6ff',i:'<path d="M6 8.5a6 6 0 0 1 12 0c0 3.5-3 4.5-3 7.5a3 3 0 0 1-6 0"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0"/>',
  vi:['Kỹ năng cá nhân','Kỹ năng lắng nghe và thấu hiểu','Hỏi rõ trước khi làm, hiểu đúng điều người khác cần'],
  en:['Personal Skills','Listening and Understanding','Ask before you act, understand what people actually need']}
].map(c=>({open:true,...c,href:`mon-hoc/${c.s}/index.html`}));
const SCHOOL_LOGOS=['logo-cd-van-hoa-nghe-thuat-tphcm.png','logo-cd-kinh-te-ky-thuat-tphcm.webp','logo-dh-mo-tphcm.png','logo-dh-van-lang.webp'];

/* Giữ các cụm từ tiếng Việt trên cùng một dòng */
const RESEARCH_FOLDER='1woXY5xK4isM3NiFzk5e_vWbDSeFThmTh';
const KEEP=['Đoàn Tuấn Thanh','marketing bản thân','cơ hội','Môn 07','Course 07','kết quả','định hướng','học tập','công nghệ','thời đại','giảng viên','thỉnh giảng','chương trình','bài giảng','thực hành','môn học','mục tiêu','trách nhiệm','phối hợp','giao tiếp','nâng cao','làm việc','thuyết trình','đàm phán','thương mại','phản biện','xử lý','vấn đề','hiệu quả','tư duy','khởi nghiệp','đổi mới','sáng tạo','ứng dụng','năng lực','kỹ năng','cá nhân','hợp tác','nghề nghiệp','giải quyết','phát triển','theo dõi','kết nối','chia sẻ','trải nghiệm','nghiên cứu','Tomas Bata','Cộng hòa Séc','năm 2027','người làm sáng tạo','truyền thông bền vững','Marketing xanh','tẩy xanh','Kinh tế','Quản trị','bán lẻ','thương hiệu','truyền thông','doanh nghiệp','sự kiện','triển lãm','quốc tế','lý thuyết','trực tiếp','nguyên nhân','điều khoản','đề xuất','thương lượng','kiểm chứng','lắng nghe','diễn đạt','tài liệu','tham khảo','đào tạo','cơ sở','báo cáo viên','cố vấn','chuyên môn','Cao đẳng','Đại học','Văn hóa','Nghệ thuật','Kỹ thuật','Văn Lang','TP.HCM','Co.opmart','Tâm lý','Giáo dục','khoa học','bài báo','công bố','truy cập','mở khóa','học thuật','Thạc sĩ','Cử nhân','Tiến sĩ','Nghiên cứu sinh','thực tiễn','tình huống','thực tế','vận dụng','công việc','người học','quan sát','15+ năm','8 năm','6 năm','Môn 01','Trang chủ','Liên hệ','Giới thiệu','lời nhắn','Đang mở','Tạm khóa','Tomas Bata University','Czech Republic','Van Lang','Ho Chi Minh City','15+ years','8 years','6 years','Course 01','Mr Thanh'];
const KEEP2=["thời gian", "luyện tập", "người đi làm", "học sinh", "sinh viên", "cốt lõi", "nắm nhanh", "dự án thật", "dự án", "nội bộ", "Mức chuẩn", "Mức ngắn", "Mức mở rộng", "học riêng", "kèm 1:1", "1 kèm 1", "nhà trường", "giáo trình", "đối tượng", "mục tiêu", "hình ảnh", "video ngắn", "chất lượng", "tham khảo", "sản phẩm", "mở sớm", "chuẩn bị", "lịch học", "nội dung", "trao đổi", "tối đa", "Tối đa", "đặt hàng", "trực tuyến", "đơn vị", "theo nhu cầu", "giảng dạy", "có thể", "đạt được", "đánh giá", "luyện tập sâu", "Thư viện", "Tạm khóa", "tạm khóa", "trường nghề", "Áp dụng", "môn 02 đến 07", "đến 07", "1 ngày", "2 ngày", "3 ngày", "4 buổi", "6 buổi", "2 buổi", "8 tiết", "16 tiết", "24 tiết", "Nhắn Zalo", "Xem chương trình", "Liên hệ trao đổi", "muốn học", "âm thanh", "áp phích", "quy trình", "one to one", "Up to 3 people", "Online or in person", "in person", "in-house"];
const KRE=new RegExp('('+[...new Set([...KEEP,...KEEP2])].sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.+]/g,'\\$&')).join('|')+')','gi');
const tidy=(v,pp)=>{const n=v.trim().split(/\s+/).length;v=v.replace(/([.!?:;])\s+(\S{1,7})\s+(?=\S)/gu,(m,p,w)=>`${p} ${w}\u00a0`);if(pp)v=v.replace(/^(\s+)(\S{1,7})\s+(?=\S)/u,'$1$2\u00a0');if(n>5)v=v.replace(/(\S{2,})\s+(\S{1,8}[.!?…]?)(\s*)$/u,'$1\u00a0$2$3');return v};
function keep(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement&&n.parentElement.closest('script,style,textarea,select,option,svg')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});const L=[];let n;while(n=w.nextNode())L.push(n);for(const x of L){const pv=x.previousSibling&&/[.!?:;]$/.test((x.previousSibling.textContent||'').trim());const v=tidy(x.nodeValue.replace(KRE,m=>m.replace(/ /g,'\u00a0')),pv);if(v!==x.nodeValue)x.nodeValue=v}}

const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const page=document.body.dataset.page||'home',navPage=page==='post'?'blog':page;
const POST=document.querySelector('article.post')?.outerHTML||'',POSTS=document.querySelector('.post-list')?.outerHTML||'';
let filter='all',q=sess.get('thanh-q')||'';

/* ---------- Khung trang ---------- */
const ICON={
 home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 courses:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
 about:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
 contact:'<path d="M4 5h16v11H8l-4 4z"/>',
 blog:'<path d="M5 4h10l4 4v12H5z"/><path d="M14 4v5h5M8 12h8M8 16h6"/>',
 classroom:'<path d="M2.5 9 12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v4.6c3.2 2.4 7.8 2.4 11 0V11M21.5 9v5"/>'};
const svg=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const logo=`<a class="logo" href="${PAGES.home}" aria-label="${esc(t('nav').home)}"><img src="${IMG}thanh-td.webp" alt="THANH ĐOÀN"></a>`;

function shell(){
 const nav=t('nav'),tab=t('tab');
 return `<div class="bgfx" aria-hidden="true"><i class="b1"></i><i class="b2"></i><i class="b3"></i><div class="grid"></div></div>
<div class="shell">
<nav class="rail glass" aria-label="${esc(t('portal'))}">${logo}
 ${Object.keys(PAGES).filter(k=>k!=='showcase').map(k=>`<a class="ic" href="${PAGES[k]}" title="${esc(nav[k])}" aria-label="${esc(nav[k])}"${k===navPage?' aria-current="page"':''}>${svg(ICON[k])}</a>`).join('')}
 <span class="sp"></span>
 <a class="ic" href="${LI}" title="LinkedIn" aria-label="LinkedIn">${svg('<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>')}</a>
 <a class="ic" href="${FB}" title="Facebook" aria-label="Facebook">${svg('<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>')}</a>
 <a class="ic" href="${YT}" title="YouTube" aria-label="YouTube">${svg('<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.2v5.6l4.8-2.8z"/>')}</a>
</nav>
<div>
<header class="top glass">${logo}
 <div class="who"><a href="${PAGES.home}"><b>${esc(t('portal'))}</b></a><span>${esc(t('who'))}</span></div>
 <label class="search">${svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>')}<input id="q" type="search" placeholder="${esc(t('search'))}" aria-label="${esc(t('search'))}"></label>
 ${audSelect()}
 ${themeBtn()}<button class="lang" id="lang" type="button" aria-label="${esc(t('langBtn'))}" title="${esc(t('langBtn'))}">${lang==='vi'?'<b>VI</b><span>/EN</span>':'<b>EN</b><span>/VI</span>'}</button>
 <a class="btn pri zbtn" href="${PAGES.contact}" aria-label="${esc(t('zalo'))}">${svg(ICON.contact)}<span class="t">${esc(t('zalo'))}</span></a>
</header>
<main id="view" tabindex="-1">${VIEW[page]()}</main>
</div></div>
<nav class="tabbar glass" aria-label="${esc(t('portal'))}">${Object.keys(PAGES).filter(k=>k!=='showcase').map(k=>`<a href="${PAGES[k]}"${k===navPage?' aria-current="page"':''}>${svg(ICON[k])}${esc(tab[k])}</a>`).join('')}</nav>`;
}

const BRAND={li:['#0a66c2','<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="M6.5 8.6H3.6V20h2.9zM5 3.8a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4zM20.4 13.4c0-3-1.6-4.9-4.2-4.9-1.4 0-2.4.7-2.9 1.5V8.6h-2.8V20h2.9v-5.7c0-1.5.6-2.6 2-2.6 1.3 0 2.1.9 2.1 2.6V20h2.9z"/></svg>'],
 fb:['#1877f2','<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="M13.6 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21z"/></svg>'],
 yt:['#ff0033','<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2 27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8zM10 15V9l5.2 3z"/></svg>'],
 zalo:['#0068ff','<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="M12 3C6.5 3 2 6.8 2 11.5c0 2.6 1.4 4.9 3.6 6.5L5 21l3.4-1.7c1.1.3 2.3.5 3.6.5 5.5 0 10-3.8 10-8.5S17.5 3 12 3zM8.2 13.9H5.6v-.6l1.7-2.4H5.7v-.8h2.5v.6l-1.7 2.4h1.7zm1.9 0h-.8V10h.8zm3.4 0h-.7v-.3a1.3 1.3 0 0 1-.8.3 1.4 1.4 0 0 1 0-2.8c.3 0 .6.1.8.3v-.2h.7zm1.2 0h-.8V9.8h.8zm2.4.1a1.45 1.45 0 1 1 0-2.9 1.45 1.45 0 0 1 0 2.9z"/></svg>'],
 mail:['#C88A24','<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg>'],
 wa:['#25d366','<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="M12 2.5A9.5 9.5 0 0 0 3.8 16.8L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5zm5.5 13.4c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8a10.8 10.8 0 0 1-4.3-3.8c-.3-.4-1-1.4-1-2.6s.6-1.8.9-2.1c.2-.2.5-.3.6-.3h.5c.2 0 .4 0 .6.4l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.6 1 1.3 1.6 1.8 2 .7.5 1.2.7 1.5.8.2.1.4.1.5-.1l.7-.9c.2-.2.4-.2.6-.1l1.9.9c.3.1.4.2.5.3 0 .2 0 .6-.1 1.1z"/></svg>'],
 tel:['#8B168E','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h3.5l1.5 4-2 1.3a11 11 0 0 0 6.7 6.7L16 14l4 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>']};
const tile=k=>`<span class="b-tile" style="--b:${BRAND[k][0]}">${BRAND[k][1]}</span>`;
const socCard=(k,href,name,big,sub,tag,chip,feat,txt)=>`<a class="soc span4${feat?' feat':''}" href="${href}" target="_blank" rel="noopener" style="--b:${BRAND[k][0]}"><span class="soc-paper" aria-hidden="true"></span>
 <span class="soc-top">${tile(k)}<span class="soc-go" aria-hidden="true">↗</span></span>
 <span class="soc-name">${name}</span><span class="soc-big${txt?' txt':''}">${big}</span><span class="soc-sub">${esc(sub)}</span>
 <span class="soc-foot"><span class="soc-chip">${esc(chip)}</span><span class="soc-tag">${esc(tag)}</span></span></a>`;
const brandBand=()=>{const L=`${IMG}thanh-doan-logo-600.webp`,n=14;let ex='';for(let i=1;i<=n;i++)ex+=`<img class="br3-x" src="${L}" alt="" style="--z:${-i*0.7}px;--k:${(0.55-i*0.012).toFixed(3)}">`;
 return `<section class="glass w span12 br3"><div class="br3-stage" aria-hidden="true"><div class="br3-spin"><img class="br3-f" src="${L}" alt="">${ex}<img class="br3-b" src="${L}" alt="" style="--z:${-(n+1)*0.7}px"></div><span class="br3-shadow"></span></div>
 <div class="br3-txt"><div class="lbl">${esc(t('brLbl'))}</div><h2>${esc(t('brH')).replace('và phụng sự','và&nbsp;phụng&nbsp;sự').replace('cộng đồng','cộng&nbsp;đồng')}</h2><p>${esc(t('brP'))}</p><div class="br3-sig">Giving Back to the Community</div></div></section>`};
const footer=()=>`<footer class="foot glass"><span class="row" style="gap:14px"><img class="wm" src="${IMG}thanh-doan-logo.webp" alt="THANH ĐOÀN"><span>${esc(t('foot'))}</span></span><span class="row" style="gap:18px"><a href="${LI}">LinkedIn ↗</a><a href="${FB}">Facebook ↗</a><a href="${YT}">YouTube ↗</a><a href="${ZALO}">Zalo ↗</a></span></footer>`;
const crumb=k=>`<div class="crumb"><a href="${PAGES.home}">${esc(t('home'))}</a> / ${esc(t('nav')[k])}</div>`;
const L=c=>c[lang];
const card=c=>`<a class="course glass span4" href="${c.href}" style="--t:${c.c}">
 <div class="cover"><img src="${IMG}${c.img}" alt="" loading="lazy" onerror="this.remove()"><span class="ico">${svg(c.i)}</span></div>
 <div class="row top-row" style="justify-content:space-between"><span class="grp">${esc(t('course'))} ${c.n}</span><span class="status${c.open?'':' is-lock'}"><span class="dot"></span>${esc(c.open?t('open'):t('locked'))}</span></div>
 <div class="body"><h3>${esc(L(c)[1])}</h3><p>${esc(L(c)[2])}</p></div>
 <div class="go"><span>${esc(L(c)[0])}</span><span class="arrow" aria-hidden="true">→</span></div></a>`;
const courseGrid=()=>{const ql=q.toLowerCase();const l=COURSES.filter(c=>(!aud||AUDS[aud].c.includes(c.n))&&(filter==='all'||(filter==='open')===c.open)&&(!ql||(c.vi.join(' ')+' '+c.en.join(' ')).toLowerCase().includes(ql)));
 return l.length?l.map(card).join(''):`<div class="glass empty span12">${esc(q?t('noneQ')(q):t('none'))}</div>${q?reqCard('span12',false,q):''}`};
const pad2=n=>String(n).padStart(2,'0');
const spotMain=i=>{const c=COURSES[i];return `<div class="spot-num">${c.n}</div><div class="spot-cat">${esc(L(c)[0])}</div><h2 class="spot-title">${esc(L(c)[1])}</h2><p class="spot-sub">${esc(L(c)[2])}</p><div class="row spot-act"><a class="btn pri" href="${c.href}">${esc(t('spotCta'))} →</a><span class="status${c.open?'':' is-lock'}"><span class="dot"></span>${esc(c.open?t('open'):t('locked'))}</span></div>`};
const spot=()=>`<section class="spot" id="spot" aria-roledescription="carousel" aria-label="${esc(t('spotLbl'))}" style="--t:${COURSES[0].c}">
 <div class="spot-bg" aria-hidden="true"><img class="on" src="${IMG}${COURSES[0].img}" alt=""><img alt=""></div><div class="spot-shade" aria-hidden="true"></div>
 <div class="spot-main" aria-live="polite">${spotMain(0)}</div>
 <div class="spot-side"><div class="spot-rail" role="tablist" aria-label="${esc(t('spotLbl'))}">${COURSES.map((c,i)=>`<button type="button" role="tab" class="spot-card${i?'':' on'}" data-spot="${i}" aria-selected="${!i}" style="--t:${c.c}"><img src="${IMG}${c.img}" alt="" loading="lazy" onerror="this.remove()"><span class="sc-n">${c.n}</span><span class="sc-t">${esc(L(c)[1])}</span></button>`).join('')}</div>
 <div class="spot-ctl"><button type="button" class="spot-arr" data-spotd="-1" aria-label="${esc(t('spotPrev'))}">‹</button><button type="button" class="spot-arr" data-spotd="1" aria-label="${esc(t('spotNext'))}">›</button><div class="spot-prog"><i></i></div><span class="spot-count"><b>01</b> / ${pad2(COURSES.length)}</span></div></div></section>`;
const SP={i:0,tm:0,hold:false};
const calmFx=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const spotArm=()=>{clearTimeout(SP.tm);const s=document.getElementById('spot');if(!s)return;const p=s.querySelector('.spot-prog i');if(p){p.classList.remove('run');void p.offsetWidth;if(!SP.hold&&!calmFx())p.classList.add('run')}if(!SP.hold&&!calmFx())SP.tm=setTimeout(()=>spotGo(SP.i+1),7000)};
const spotGo=i=>{const s=document.getElementById('spot');if(!s)return;const n=COURSES.length;i=(i+n)%n;SP.i=i;const c=COURSES[i];
 s.style.setProperty('--t',c.c);
 const m=s.querySelector('.spot-main');m.classList.remove('swap');void m.offsetWidth;m.innerHTML=spotMain(i);keep(m);m.classList.add('swap');
 const [a,b]=s.querySelectorAll('.spot-bg img');const on=a.classList.contains('on')?a:b,off=on===a?b:a;
 off.onload=()=>{off.classList.add('on');on.classList.remove('on')};off.onerror=()=>{on.classList.remove('on')};off.src=IMG+c.img;
 s.querySelectorAll('.spot-card').forEach((k,j)=>{k.classList.toggle('on',j===i);k.setAttribute('aria-selected',j===i)});
 const r=s.querySelector('.spot-rail'),k=s.querySelector('.spot-card.on');if(r&&k)r.scrollTo({left:k.offsetLeft-r.offsetLeft-8,behavior:calmFx()?'auto':'smooth'});
 s.querySelector('.spot-count b').textContent=pad2(i+1);
 const nx=new Image();nx.src=IMG+COURSES[(i+1)%n].img;
 spotArm()};
const spotInit=()=>{const s=document.getElementById('spot');if(!s)return;SP.i=0;SP.hold=false;
 const hold=v=>{SP.hold=v;spotArm()};
 s.addEventListener('mouseenter',()=>hold(true));s.addEventListener('mouseleave',()=>hold(false));
 s.addEventListener('focusin',()=>hold(true));s.addEventListener('focusout',e=>{if(!s.contains(e.relatedTarget))hold(false)});
 let x0=null;s.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;SP.hold=true;clearTimeout(SP.tm)},{passive:true});
 s.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-(x0??0);if(Math.abs(dx)>50&&!e.target.closest('.spot-rail'))spotGo(SP.i+(dx<0?1:-1));x0=null},{passive:true});
 s.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();spotGo(SP.i+(e.key==='ArrowRight'?1:-1));s.querySelector('.spot-card.on')?.focus()}});
 const nx=new Image();nx.src=IMG+COURSES[1].img;spotArm()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTimeout(SP.tm);else spotArm()});
const reveal=()=>{if(calmFx())return;const vh=innerHeight;
 let els=[...document.querySelectorAll('main .glass,main .spot')].filter(e=>!e.classList.contains('fx')&&!e.closest('.fx')&&e.getBoundingClientRect().top>vh*.92);
 els.forEach(e=>e.classList.add('rv'));
 const show=(el,k)=>{el.style.transitionDelay=(k%4)*70+'ms';el.classList.add('in');countUp(el);setTimeout(()=>{el.classList.remove('rv','in');el.style.transitionDelay=''},950+(k%4)*70)};
 let busy=false;const chk=()=>{busy=false;let k=0;els=els.filter(el=>{if(!el.isConnected)return false;if(el.getBoundingClientRect().top<innerHeight*.94){show(el,k++);return false}return true});if(!els.length)removeEventListener('scroll',on)};
 const on=()=>{if(!busy){busy=true;requestAnimationFrame(chk)}};
 addEventListener('scroll',on,{passive:true});addEventListener('resize',on,{passive:true});
 document.querySelectorAll('main .glass.stat').forEach(e=>{if(!e.classList.contains('rv'))countUp(e)})};
const countUp=el=>{if(calmFx())return;el.querySelectorAll(':scope.stat > b, :scope .stat > b').forEach(b=>{const m=b.textContent.match(/^(\d+)(.*)$/s);if(!m||b.dataset.cu)return;b.dataset.cu=1;const to=+m[1],rest=m[2],t0=performance.now();const st=k=>{const q=Math.min(1,(k-t0)/1000);b.textContent=Math.round(to*(1-Math.pow(1-q,3)))+rest;if(q<1)requestAnimationFrame(st)};requestAnimationFrame(st)})};
const ring=p=>`<svg class="ring" viewBox="0 0 120 120" role="img" aria-label="${esc(t('ringAria'))}"><circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" stroke-opacity=".12" stroke-width="12"/><circle cx="60" cy="60" r="50" fill="none" stroke="var(--blue)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${p*3.14} 314" transform="rotate(-90 60 60)"/><text x="60" y="58" text-anchor="middle" font-size="24" font-weight="700" fill="currentColor">${p}%</text><text x="60" y="78" text-anchor="middle" font-size="11" fill="currentColor" opacity=".6">${esc(t('practice'))}</text></svg>`;
const portrait=(cap=true)=>`<div class="portrait"><img src="${PHOTO}" alt="${esc(t('photoAlt'))}">${cap?`<div class="cap"><div><b>Đoàn Tuấn Thanh</b><span>${esc(t('role'))}</span></div><a class="btn pri" href="${PAGES.about}" style="min-height:40px;padding:0 14px" aria-label="${esc(t('profile'))}">→</a></div>`:''}</div>`;

/* ---------- Các trang ---------- */
// Điền địa chỉ ứng dụng web SanPhamAI.gs sau khi triển khai; để trống thì trang giữ trạng thái tạm khóa
const SHOWCASE_ENDPOINT='https://script.google.com/macros/s/AKfycbwW4e_gthxQJNaFeVT1BPbHPa21G2bCWbWxHH6zk6hdLX81A_wdT0WeujFrnrbNZgaF-Q/exec';
const SLOTS=[
 ['TH-V1','video','contact',['Thương hiệu','Video quảng cáo 20 giây','Video dọc 9:16 cho mạng xã hội, hình và nhạc tạo bằng AI'],['Branding','20 second ad','Vertical 9:16 social video with AI visuals and music']],
 ['TH-I1','image','editing',['Thương hiệu','Key visual ra mắt sản phẩm','Hình chủ đạo cho chiến dịch ra mắt, khung ngang 16:9'],['Branding','Product launch key visual','Main launch campaign visual, 16:9 landscape']],
 ['TH-I2','image','editing',['Thương hiệu','Bộ bài đăng mạng xã hội','Ba bài đăng cùng phong cách, khung dọc 4:5'],['Branding','Social media post set','Three posts in one style, 4:5 portrait']],
 ['SK-V1','video','editing',['Sự kiện','Clip mở màn hội nghị','Video ngang 16:9 trình chiếu trên màn LED'],['Events','Conference opening clip','Landscape 16:9 video for the LED screen']],
 ['SK-I1','image','editing',['Sự kiện','Concept sân khấu hội nghị','Phối cảnh sân khấu và backdrop tạo bằng AI'],['Events','Stage concept','AI rendered stage and backdrop concept']],
 ['SK-I2','image','contact',['Sự kiện','Thư mời sự kiện','Thiết kế thư mời theo nhận diện của đơn vị'],['Events','Event invitation','Invitation designed to the brand identity']],
 ['TT-V1','video','editing',['Thời trang','Phim chuyển động chất liệu','Vải chuyển động trong ánh sáng, dọc 9:16'],['Fashion','Fabric in motion film','Fabric moving in light, vertical 9:16']],
 ['TT-I1','image','editing',['Thời trang','Lookbook vải trên người mẫu ảo','Ảnh trang phục từ chất liệu thật, người mẫu tạo bằng AI'],['Fashion','Lookbook on virtual models','Garments from real fabrics on AI models']],
 ['TT-I2','image','editing',['Thời trang','Moodboard chất liệu','Bảng cảm hứng màu sắc và bề mặt vải'],['Fashion','Material moodboard','Colour and surface inspiration board']],
 ['DT-V1','video','enrolled',['Đào tạo','Video bài giảng giọng đọc AI','Bài giảng ngắn có giọng đọc và phụ đề tạo bằng AI'],['Training','Lecture with AI voice','Short lesson with AI narration and subtitles']],
 ['DT-I1','image','enrolled',['Đào tạo','Infographic bài giảng','Tóm tắt một bài học thành một trang hình'],['Training','Lesson infographic','A lesson summed up on one page']],
 ['DT-I2','image','enrolled',['Đào tạo','Nhân vật minh họa cho slide','Nhân vật giảng viên dùng xuyên suốt một bài giảng'],['Training','Slide characters','A lecturer character used across one lesson']],
 ['NB-V1','video','editing',['Nội bộ','Video tổng kết số liệu cuối năm','Motion graphic có giọng đọc, chữ và âm thanh, trình bày kết quả kinh doanh'],['Internal comms','Year end results video','Motion graphics with voice, text and sound presenting business results']],
 ['NB-I1','image','editing',['Nội bộ','Thiệp chúc mừng nội bộ','Thiệp dịp lễ, sinh nhật hoặc vinh danh nhân viên'],['Internal comms','Internal greeting card','Cards for holidays, birthdays or staff recognition']],
 ['NB-I2','image','editing',['Nội bộ','Ảnh bìa bản tin nội bộ','Ảnh bìa cho bản tin hằng tháng, khung ngang'],['Internal comms','Newsletter cover','Cover image for the monthly newsletter']],
 ['CN-V1','video','contact',['Cá nhân','Video giới thiệu bản thân 60 giây','Video dọc giới thiệu năng lực, dùng cho hồ sơ trực tuyến'],['Personal brand','60 second intro video','Vertical self introduction for online profiles']],
 ['CN-I1','image','editing',['Cá nhân','Chân dung chuyên nghiệp','Ảnh chân dung nâng cấp bằng AI từ ảnh chụp thường'],['Personal brand','Professional portrait','An everyday photo upgraded with AI']],
 ['CN-I2','image','editing',['Cá nhân','Ảnh bìa LinkedIn','Ảnh bìa thể hiện lĩnh vực chuyên môn'],['Personal brand','LinkedIn banner','A banner that shows your field']]];
/* Bản phác thảo khung bố cục cho các ô giả lập: chỉ là nét vẽ, không phải sản phẩm thật */
const wR=(x,y,w,h,r=3,f=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"${f?' class="f"':''}/>`,wL=(x,y,w)=>`<path d="M${x} ${y}h${w}"/>`,wC=(x,y,r,f=0)=>`<circle cx="${x}" cy="${y}" r="${r}"${f?' class="f"':''}/>`,wP=d=>`<path d="${d}"/>`,wT=(x,y,v)=>`<text x="155" y="96" text-anchor="end">${v}</text>`;
const wPhone=(x=63)=>wR(x,14,34,62,5)+wL(x+13,18,8);
const WF={
'TH-V1':wPhone()+wC(80,40,9,1)+wL(69,58,22)+wL(72,63,16)+wR(66,69,28,2)+wP('M69 70.5h11')+wP('M52 34l-6-3M52 44l-7 0M52 54l-6 3M108 34l6-3M108 44l7 0M108 54l6 3')+wT(118,90,'9:16 | 20s'),
'TH-I1':wR(56,12,48,60,3)+wL(62,20,26)+wL(62,25,18)+wC(80,44,12,1)+wR(66,60,28,7,3.5,1)+wR(94,16,6,6,1)+wT(118,90,'4:5'),
'TH-I2':[26,65,104].map((x,i)=>wR(x,32,30,30,3)+wC(x+15,44,6+i,i==1)+wL(x+6,55,18)).join('')+wP('M56 47h9M95 47h9')+wT(118,90,'1:1 × 3'),
'SK-V1':wR(26,14,108,58,3)+wP('M60 72v12M100 72v12M52 84h56')+wL(54,38,52)+wL(64,45,32)+wP('M80 22v7M68 25l3 5M92 25l-3 5')+wT(118,94,'16:9 LED'),
'SK-I1':wR(38,14,84,40,2)+wP('M38 54L22 82h116l-16-28')+wP('M30 14v68M130 14v68')+wP('M50 14l-10 40M110 14l10 40')+wL(62,30,36)+wL(70,37,20)+wR(70,62,20,6,1,1)+wT(4,94,'concept'),
'SK-I2':wP('M46 30l34 22 34-22')+wR(46,30,68,52,3)+wR(56,10,48,56,3,1)+wC(80,22,5)+wL(64,34,32)+wL(68,40,24)+wL(66,48,28)+wR(70,55,20,6,3)+wT(118,94,'A5'),
'TT-V1':wPhone()+wP('M66 30c6-6 12 6 18 0s10-6 13 0M66 40c6-6 12 6 18 0s10-6 13 0M66 50c6-6 12 6 18 0s10-6 13 0M66 60c6-6 12 6 18 0s10-6 13 0')+wT(118,90,'9:16'),
'TT-I1':[50,90].map(x=>wR(x-16,12,32,72,3)+wC(x,24,5)+wP(`M${x-5} 30h10l5 34h-20z`)+wP(`M${x-4} 64v14M${x+4} 64v14`)).join('')+wT(118,94,'lookbook'),
'TT-I2':wR(24,12,52,38,2,1)+wR(80,12,56,22,2)+wR(80,38,26,26,2)+wR(110,38,26,26,2,1)+wR(24,54,52,30,2)+wP('M28 76c10-10 20 6 30-4s12-6 14-2')+[88,100,112,124].map(x=>wC(x,76,4)).join('')+wT(4,94,'moodboard'),
'DT-V1':wR(20,12,120,68,3)+wL(30,24,50)+wL(30,32,40)+wL(30,40,44)+wC(118,56,10,1)+wR(40,70,80,6,2)+wP('M86 26v8M90 22v16M94 26v8M98 20v20M102 26v8')+wT(4,94,'16:9 | AI voice'),
'DT-I1':wR(52,8,56,84,3)+wL(60,16,40)+[30,48,66].map(y=>wC(64,y,5,1)+wL(74,y-2,26)+wL(74,y+3,18)).join('')+wP('M60 84v-6M66 84v-10M72 84v-4')+wT(118,94,'A4'),
'DT-I2':[44,80,116].map((x,i)=>wC(x,30,8,i==1)+wP(`M${x-9} 62c0-12 4-20 9-20s9 8 9 20`)+wP(i==0?`M${x+9} 48l8-8`:i==2?`M${x-9} 48l-8-8`:`M${x-6} 50h12`)).join('')+wR(94,8,30,12,6)+wP('M100 20l-3 5 7-5')+wT(4,94,'character set'),
'NB-V1':wR(20,10,120,70,3)+wP('M34 66V52M48 66V44M62 66V48M76 66V34M90 66V26')+wP('M34 66h70')+wP('M100 50l10-10 8 6 12-16')+wL(30,18,30)+wR(108,58,24,12,2,1)+wT(4,94,'16:9 | 2026'),
'NB-I1':wP('M80 16v66')+wR(40,16,80,66,3)+wR(84,16,36,66,0,1)+wP('M60 36l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z')+wL(48,64,24)+wL(52,70,16)+wL(90,40,22)+wL(90,46,16)+wT(4,94,'card'),
'NB-I2':wR(14,14,132,62,3)+wL(24,26,62)+wP('M24 32h40')+wR(96,22,40,46,2,1)+wL(24,48,52)+wL(24,54,46)+wL(24,60,50)+wT(4,94,'cover | 16:9'),
'CN-V1':wPhone()+wC(80,36,8)+wP('M68 58c0-8 5-13 12-13s12 5 12 13')+wR(67,61,26,5,2,1)+wL(70,70,20)+wT(118,90,'9:16 | 60s'),
'CN-I1':wR(56,12,48,60,3)+wC(80,34,10)+wP('M62 72c0-14 8-22 18-22s18 8 18 22')+wP('M50 8v8h-8M110 8v8h8M50 76v-8h-8M110 76v-8h8')+wT(118,90,'4:5'),
'CN-I2':wR(10,24,140,36,3,1)+wC(32,60,12)+wL(52,36,60)+wL(52,43,40)+wP('M120 32l8 8-8 8')+wL(50,74,40)+wT(118,90,'4:1')
};
const shWire=c=>WF[c]?`<svg class="sh-wire" viewBox="0 0 160 100" aria-hidden="true">${WF[c]}</svg>`:'';
let SH=null,shType='';
const shThumb=x=>x.kind==='youtube'?`https://i.ytimg.com/vi/${x.id}/hqdefault.jpg`:(x.id?`https://drive.google.com/thumbnail?id=${x.id}&sz=w640`:'');
const shItem=(x,i)=>x.ph?`<${x.st==='contact'?`a href="${ZALO}" target="_blank" rel="noopener"`:'div'} class="sh-item is-ph" data-st="${x.st}"><span class="sh-img ph-${x.slot.slice(0,2)}">${shWire(x.slot)}<i class="sh-lock">🔒 ${esc(t('shSt')[x.st])}</i>${x.f==='video'?'<i class="sh-play" aria-hidden="true">▶</i>':''}</span><span class="sh-meta"><em>${esc(t('shFmt')[x.f])} · ${esc(x.type)}</em><b>${esc(x.title)}</b><span class="small muted">${esc(x.desc)}</span></span></${x.st==='contact'?'a':'div'}>`:`<button type="button" class="sh-item" data-sh="${i}"><span class="sh-img">${shThumb(x)?`<img src="${esc(shThumb(x))}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`:''}${x.kind==='youtube'||x.kind==='video'?'<i class="sh-play" aria-hidden="true">▶</i>':''}</span><span class="sh-meta"><em>${esc(t('shFmt')[fmtOf(x)])}${x.type?` · ${esc(x.type)}`:''}</em><b>${esc(x.title)}</b>${x.desc?`<span class="small muted">${esc(x.desc)}</span>`:''}</span></button>`;
let shFmt='',SHA=[];
const SLOT_RE=/^\s*\[([A-Z]{2}-[A-Z]\d)\]\s*/;
const shAll=()=>{const real=(SH||[]).map(x=>{const m=String(x.title).match(SLOT_RE);return Object.assign({},x,{slot:m?m[1]:'',title:String(x.title).replace(SLOT_RE,'')})});const used=new Set();
 const out=SLOTS.map(([code,f,st,vi,en])=>{const L=lang==='en'?en:vi;const r=real.find(x=>x.slot===code);if(r){used.add(r);return Object.assign({type:L[0]},r,{type:r.type||L[0],desc:r.desc||L[2]})}return{slot:code,ph:true,f,st,type:L[0],title:L[1],desc:L[2]}});
 return out.concat(real.filter(x=>!used.has(x)))};
const fmtOf=x=>x.ph?x.f:x.kind==='image'?'image':(x.kind==='video'||x.kind==='youtube')?'video':x.kind==='audio'?'audio':x.kind==='link'?'link':'doc';
const shChips=(label,attr,vals,cur,lab)=>vals.length>1?`<div class="aud-bar" style="margin:0 0 10px"><span class="small muted">${esc(label)}</span><div class="aud-chips"><button type="button" ${attr}="" aria-pressed="${!cur}">${esc(t('shAllT'))}</button>${vals.map(k=>`<button type="button" ${attr}="${esc(k)}" aria-pressed="${k===cur}">${esc(lab(k))}</button>`).join('')}</div></div>`:'';
const shGallery=()=>{const A=shAll();SHA=A;const fm=[...new Set(A.map(fmtOf))],tp=[...new Set(A.map(x=>x.type).filter(Boolean))];
 const L=A.map((x,i)=>[x,i]).filter(([x])=>(!shType||x.type===shType)&&(!shFmt||fmtOf(x)===shFmt));
 return `${shChips(t('shFmtL'),'data-shf',fm,shFmt,k=>t('shFmt')[k])}${shChips(t('shTopL'),'data-sht',tp,shType,k=>k)}<div class="sh-gallery" style="margin-top:8px">${L.map(([x,i])=>shItem(x,i)).join('')}</div>`};
const shLoad=async()=>{if(SH)return SH;if(!SHOWCASE_ENDPOINT){SH=[];return SH}try{const c=sess.get('thanh-sh');if(c){const o=JSON.parse(c);if(o&&o.t&&Date.now()-o.t<300000){SH=o.v;return SH}}const j=await fetch(SHOWCASE_ENDPOINT).then(r=>r.json());SH=(j.items||[]);sess.set('thanh-sh',JSON.stringify({t:Date.now(),v:SH}))}catch(_){SH=[]}return SH};
const shPaint=async()=>{const box=document.getElementById('shbox'),tz=document.getElementById('shtz');if(!box&&!tz)return;
 const items=await shLoad()||[];const open=shAll().filter(x=>!x.ph).length;
 document.querySelectorAll('.locked-pill').forEach(p=>{p.classList.toggle('is-open',open>0);p.textContent=open>0?'✓ '+t('shOpenNow'):'⏳ '+t('shUpd')});
 if(box){box.classList.remove('sh-locked');box.innerHTML=shGallery();keep(box)}
 if(tz){const all=shAll(),R=all.filter(x=>!x.ph),A=[...R,...[0,6,12].map(i=>all[i]).filter(x=>x&&x.ph)].slice(0,3);tz.innerHTML=`<div class="sh-mini">${A.map(x=>x.ph?`<span class="ph-${x.slot.slice(0,2)}"></span>`:`<span style="background-image:url('${esc(shThumb(x))}'),linear-gradient(135deg,rgba(139,22,142,.5),rgba(213,31,37,.4))"></span>`).join('')}</div><span class="small muted">${esc(t('shOpened')(open,shAll().length))} →</span>`}};
const shOpen=i=>{const x=SHA[i];if(!x)return;if(x.kind==='link'){window.open(x.link,'_blank','noopener');return}
 const src=x.kind==='youtube'?`https://www.youtube-nocookie.com/embed/${x.id}?autoplay=1`:`https://drive.google.com/file/d/${x.id}/preview`;
 const d=document.createElement('div');d.className='sh-modal';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 d.innerHTML=`<div class="sh-box glass"><div class="row" style="justify-content:space-between;gap:12px"><b>${esc(x.title)}</b><button type="button" class="btn" data-shx>${esc(t('shClose'))} ✕</button></div><div class="sh-frame"><iframe src="${src}" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="${esc(x.title)}"></iframe></div>${x.desc?`<p class="muted" style="margin:0">${esc(x.desc)}</p>`:''}</div>`;
 document.body.appendChild(d);d.querySelector('[data-shx]').focus()};
/* ---------- Soạn lời nhắn gửi giảng viên ---------- */
const CMPT={vi:{
 pickH:'Bạn cần trao đổi về điều gì?',pickP:'Chọn một nhu cầu, điền vài thông tin, lời nhắn sẽ được soạn sẵn để bạn gửi qua email hoặc Zalo.',
 kinds:{school:['Nhà trường','Mời giảng dạy theo môn và lịch của trường'],org:['Doanh nghiệp','Đào tạo nội bộ cho đội ngũ'],private:['Học riêng','Nhóm tối đa 3 người, hiệu quả nhất khi học 1:1'],other:['Trao đổi khác','Tài liệu, nghiên cứu, hợp tác']},
 custom:['Giáo trình theo yêu cầu','Gửi mô tả và tệp minh họa ý tưởng'],
 f:{name:'Họ và tên',role:'Chức vụ',unit:{school:'Tên trường',org:'Tên doanh nghiệp'},course:'Môn quan tâm',level:'Thời lượng',n:{school:'Số sinh viên',org:'Số nhân sự',private:'Số người học'},time:{school:'Thời gian dự kiến',org:'Thời gian dự kiến',private:'Thời gian có thể học'},mode:'Hình thức',topic:'Chủ đề',note:'Nội dung chính',contact:'Số điện thoại hoặc email'},
 ph:{name:'Nguyễn Văn A',role:'Trưởng khoa',unit:{school:'Trường Cao đẳng ...',org:'Công ty ...'},n:'30',time:{school:'Học kỳ 2, tháng 3/2027',org:'Quý 1/2027',private:'Tối thứ 3 và thứ 5'},note:'Điều bạn muốn trao đổi',contact:'09xx xxx xxx'},
 consult:'Chưa chọn, cần thầy tư vấn',modes:['Trực tuyến','Trực tiếp','Linh hoạt'],
 prev:'Lời nhắn soạn sẵn',edit:'Bạn có thể sửa trực tiếp trong khung này.',mail:'Gửi email',wa:'Gửi WhatsApp',zalo:'Sao chép và mở Zalo',copy:'Sao chép',copied:'Đã sao chép lời nhắn. Dán vào Zalo hoặc email để gửi.',copyFail:'Không sao chép tự động được, hãy chọn nội dung và sao chép thủ công.',
 subj:{school:u=>`Mời giảng dạy | ${u||'Nhà trường'}`,org:u=>`Đào tạo nội bộ | ${u||'Doanh nghiệp'}`,private:(u,n)=>`Đăng ký học riêng | ${n||'Học viên'}`,other:(u,n,tp)=>`${tp||'Trao đổi'} | ${n||'Người gửi'}`},
 tpl:{
  school:v=>`Kính gửi thầy Đoàn Tuấn Thanh,\n\nTôi là ${v.name||'[họ và tên]'}${v.role?', '+v.role:''} tại ${v.unit||'[tên trường]'}. Nhà trường có nhu cầu mời thầy giảng dạy môn ${v.course||'[tên môn]'}${v.level?', thời lượng '+v.level:''}${v.n?', cho khoảng '+v.n+' sinh viên':''}${v.time?'. Thời gian dự kiến: '+v.time:''}.\n\nMong thầy sắp xếp thời gian để hai bên trao đổi thêm về nội dung và lịch giảng dạy.${v.contact?'\nThông tin liên hệ: '+v.contact:''}\n\nTrân trọng,\n${v.name||'[họ và tên]'}`,
  org:v=>`Kính gửi thầy Đoàn Tuấn Thanh,\n\nTôi là ${v.name||'[họ và tên]'}${v.role?', '+v.role:''} tại ${v.unit||'[tên doanh nghiệp]'}. Chúng tôi đang lên kế hoạch đào tạo nội bộ về ${v.course||'[chủ đề đào tạo]'}${v.level?', thời lượng '+v.level:''}${v.n?', cho khoảng '+v.n+' nhân sự':''}${v.time?'. Thời gian dự kiến: '+v.time:''}.\n\nMong thầy tư vấn chương trình phù hợp với đội ngũ của chúng tôi.${v.contact?'\nThông tin liên hệ: '+v.contact:''}\n\nTrân trọng,\n${v.name||'[họ và tên]'}`,
  private:v=>`Chào thầy Thanh,\n\nEm là ${v.name||'[họ và tên]'}. Em muốn học riêng cùng thầy về ${v.course||'[kỹ năng muốn học]'}${v.mode?', hình thức '+v.mode.toLowerCase():''}${v.n?(v.n==='1'?', học kèm 1:1':', nhóm '+v.n+' người'):''}.${v.time?' Thời gian em có thể học: '+v.time+'.':''}\n\nMong thầy cho em biết lịch học và cách học phù hợp ạ.${v.contact?'\nThông tin liên hệ: '+v.contact:''}\n\nEm cảm ơn thầy.`,
  other:v=>`Chào thầy Thanh,\n\nTôi là ${v.name||'[họ và tên]'}. Tôi muốn trao đổi với thầy về ${(v.topic||'[chủ đề]').toLowerCase()}.${v.note?'\n\n'+v.note:''}${v.contact?'\n\nThông tin liên hệ: '+v.contact:''}\n\nTrân trọng.`}
},en:{
 pickH:'What would you like to talk about?',pickP:'Pick a need, fill in a few details and a message is drafted for you to send by email or Zalo.',
 kinds:{school:['Schools','Invite the lecturer to teach a course'],org:['Companies','In-house training for your team'],private:['Private learning','Groups of up to 3, best as one to one'],other:['Something else','Materials, research, partnerships']},
 custom:['Custom course','Send a brief and a sample file'],
 f:{name:'Full name',role:'Position',unit:{school:'School',org:'Company'},course:'Course of interest',level:'Length',n:{school:'Number of students',org:'Number of staff',private:'Number of learners'},time:{school:'Planned timing',org:'Planned timing',private:'When you can learn'},mode:'Format',topic:'Topic',note:'Main message',contact:'Phone or email'},
 ph:{name:'Jane Nguyen',role:'Head of faculty',unit:{school:'... College',org:'... Company'},n:'30',time:{school:'Semester 2, March 2027',org:'Q1 2027',private:'Tuesday and Thursday evenings'},note:'What you would like to discuss',contact:'Phone or email'},
 consult:'Not sure yet, please advise',modes:['Online','In person','Either'],
 prev:'Drafted message',edit:'You can edit the text directly.',mail:'Send email',wa:'Send on WhatsApp',zalo:'Copy and open Zalo',copy:'Copy',copied:'Message copied. Paste it into Zalo or your email to send.',copyFail:'Automatic copy did not work. Please select the text and copy it yourself.',
 subj:{school:u=>`Teaching invitation | ${u||'School'}`,org:u=>`In-house training | ${u||'Company'}`,private:(u,n)=>`Private learning | ${n||'Learner'}`,other:(u,n,tp)=>`${tp||'Enquiry'} | ${n||'Sender'}`},
 tpl:{
  school:v=>`Dear Mr Doan Tuan Thanh,\n\nMy name is ${v.name||'[full name]'}${v.role?', '+v.role:''} at ${v.unit||'[school]'}. We would like to invite you to teach ${v.course||'[course]'}${v.level?', '+v.level:''}${v.n?', for about '+v.n+' students':''}${v.time?'. Planned timing: '+v.time:''}.\n\nCould we arrange a time to discuss the content and schedule?${v.contact?'\nContact: '+v.contact:''}\n\nKind regards,\n${v.name||'[full name]'}`,
  org:v=>`Dear Mr Doan Tuan Thanh,\n\nMy name is ${v.name||'[full name]'}${v.role?', '+v.role:''} at ${v.unit||'[company]'}. We are planning in-house training on ${v.course||'[topic]'}${v.level?', '+v.level:''}${v.n?', for about '+v.n+' staff':''}${v.time?'. Planned timing: '+v.time:''}.\n\nWe would appreciate your advice on a suitable programme for our team.${v.contact?'\nContact: '+v.contact:''}\n\nKind regards,\n${v.name||'[full name]'}`,
  private:v=>`Hello Mr Thanh,\n\nMy name is ${v.name||'[full name]'}. I would like private lessons on ${v.course||'[skill]'}${v.mode?', '+v.mode.toLowerCase():''}${v.n?(v.n==='1'?', one to one':', group of '+v.n):''}.${v.time?' I am available '+v.time+'.':''}\n\nCould you let me know a suitable schedule and format?${v.contact?'\nContact: '+v.contact:''}\n\nThank you.`,
  other:v=>`Hello Mr Thanh,\n\nMy name is ${v.name||'[full name]'}. I would like to talk with you about ${(v.topic||'[topic]').toLowerCase()}.${v.note?'\n\n'+v.note:''}${v.contact?'\n\nContact: '+v.contact:''}\n\nKind regards.`}
}};
const CI={school:'<path d="M3 9l9-5 9 5-9 5z"/><path d="M7 11v5c3 2 7 2 10 0v-5"/>',org:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M10 21v-4h4v4"/>',private:'<circle cx="12" cy="8" r="4"/><path d="M5 21c1.2-4 3.8-6 7-6s5.8 2 7 6"/>',other:'<path d="M4 5h16v11H8l-4 4z"/><path d="M8 9h8M8 12h5"/>',custom:'<path d="M5 3h10l4 4v14H5z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'};
let CS={k:'',v:{},dirty:false};
const ct=k=>CMPT[lang][k];
const cmpFields={school:['name','role','unit','course','level','n','time','contact'],org:['name','role','unit','course','level','n','time','contact'],private:['name','course','mode','n','time','contact'],other:['name','topic','note','contact']};
const cLab=(f,k)=>{const x=ct('f')[f];return typeof x==='object'?x[k]:x};
const cPh=(f,k)=>{const x=ct('ph')[f];return x==null?'':typeof x==='object'?(x[k]||''):x};
const cField=(f,k)=>{const v=CS.v[f]||'';const L=esc(cLab(f,k));
 if(f==='course'){const o=[ct('consult'),...COURSES.map(c=>L_(c)[1])];return `<label class="f">${L}<select class="i" data-cf="course"><option value="">${esc(lang==='vi'?'Chọn môn':'Choose')}</option>${o.map(x=>`<option${x===v?' selected':''}>${esc(x)}</option>`).join('')}</select></label>`}
 if(f==='level'){const o=Object.values(t('lvl'));return `<label class="f">${L}<select class="i" data-cf="level"><option value="">${esc(lang==='vi'?'Chọn':'Choose')}</option>${o.map(x=>`<option${x===v?' selected':''}>${esc(x)}</option>`).join('')}</select></label>`}
 if(f==='mode'){return `<label class="f">${L}<select class="i" data-cf="mode"><option value="">${esc(lang==='vi'?'Chọn':'Choose')}</option>${ct('modes').map(x=>`<option${x===v?' selected':''}>${esc(x)}</option>`).join('')}</select></label>`}
 if(f==='n'&&k==='private'){return `<label class="f">${L}<select class="i" data-cf="n"><option value="">${esc(lang==='vi'?'Chọn':'Choose')}</option>${['1','2','3'].map(x=>`<option${x===v?' selected':''}>${x}</option>`).join('')}</select></label>`}
 if(f==='topic'){return `<label class="f">${L}<select class="i" data-cf="topic"><option value="">${esc(lang==='vi'?'Chọn':'Choose')}</option>${t('topics').map(x=>`<option${x===v?' selected':''}>${esc(x)}</option>`).join('')}</select></label>`}
 if(f==='note'){return `<label class="f cmp-wide">${L}<textarea class="i" data-cf="note" rows="3" placeholder="${esc(cPh(f,k))}">${esc(v)}</textarea></label>`}
 return `<label class="f">${L}<input class="i" data-cf="${f}" value="${esc(v)}" placeholder="${esc(cPh(f,k))}"${f==='name'?' autocomplete="name"':''}></label>`};
const L_=c=>c[lang];
const cText=()=>ct('tpl')[CS.k](CS.v);
const cSubj=()=>ct('subj')[CS.k](CS.v.unit,CS.v.name,CS.v.topic);
const cMail=txt=>`mailto:${MAIL}?subject=${encodeURIComponent(cSubj())}&body=${encodeURIComponent(txt)}`;
const WA='https://wa.me/84986164209',TEL='tel:+84986164209';
const cWa=txt=>`${WA}?text=${encodeURIComponent(txt)}`;
const cmpPick=(big)=>`<div class="cmp-pick${big?' big':''}" role="tablist">${Object.entries(ct('kinds')).map(([k,[h,d]])=>`<button type="button" class="cmp-opt${CS.k===k?' on':''}" data-cmp="${k}" role="tab" aria-selected="${CS.k===k}">${svg(CI[k])}<b>${esc(h)}</b>${big?`<small>${esc(d)}</small>`:''}</button>`).join('')}${big?`<a class="cmp-opt" href="#rq">${svg(CI.custom)}<b>${esc(ct('custom')[0])}</b><small>${esc(ct('custom')[1])}</small></a>`:''}</div>`;
const cmpBody=()=>{if(!CS.k)return `<p class="muted cmp-empty">${esc(ct('pickP'))}</p>`;const k=CS.k,txt=cText();
 return `<div class="cmp-grid">${cmpFields[k].map(f=>cField(f,k)).join('')}</div>
 <label class="f cmp-prev">${esc(ct('prev'))}<textarea class="i" id="cmptxt" rows="9">${esc(txt)}</textarea><span class="small muted">${esc(ct('edit'))}</span></label>
 <div class="row cmp-act"><a class="btn pri" id="cmpmail" href="${cMail(txt)}">${svg(CI.other)}${esc(ct('mail'))}</a><a class="btn" id="cmpwa" href="${cWa(txt)}" target="_blank" rel="noopener">${esc(ct('wa'))} ↗</a><button type="button" class="btn" data-cmpz>${esc(ct('zalo'))} ↗</button><button type="button" class="btn" data-cmpc>${esc(ct('copy'))}</button></div>
 <div class="note" id="cmpok" role="status"></div>`};
const cmpPanel=big=>`${cmpPick(big)}<div class="cmp-body" id="cmpbody">${cmpBody()}</div>`;
const cmpSet=k=>{CS.k=k;CS.dirty=false;document.querySelectorAll('[data-cmp]').forEach(b=>{b.classList.toggle('on',b.dataset.cmp===k);b.setAttribute('aria-selected',b.dataset.cmp===k)});const b=document.getElementById('cmpbody');if(b){b.innerHTML=cmpBody();keep(b);const f=b.querySelector('[data-cf]');f&&f.focus({preventScroll:true})}};
const cmpModal=k=>{document.querySelector('.sh-modal')?.remove();CS.k=k||'';CS.dirty=false;const d=document.createElement('div');d.className='sh-modal';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 d.innerHTML=`<div class="sh-box glass cmp-modal"><div class="row" style="justify-content:space-between;gap:12px"><b>${esc(ct('pickH'))}</b><button type="button" class="btn" data-shx>${esc(t('shClose'))} ✕</button></div>${cmpPanel(false)}</div>`;document.body.appendChild(d);keep(d);const f=d.querySelector('[data-cf]');f&&f.focus()};
const cmpRefresh=()=>{const ta=document.getElementById('cmptxt');if(!ta)return;if(!CS.dirty)ta.value=cText();const m=document.getElementById('cmpmail');if(m)m.href=cMail(ta.value);const w=document.getElementById('cmpwa');if(w)w.href=cWa(ta.value)};
const cmpCopy=async open=>{const ta=document.getElementById('cmptxt'),ok=document.getElementById('cmpok');if(!ta)return;try{await navigator.clipboard.writeText(ta.value);ok.textContent=ct('copied')}catch(_){ta.select();ok.textContent=ct('copyFail')}ok.style.display='block';if(open)window.open(ZALO,'_blank','noopener')};
const priCard=sp=>`<section class="glass w cont ${sp} pri-card"><div class="lbl">${esc(t('priLbl'))}</div><h2 style="font-size:23px">${esc(t('priH'))}</h2><p class="muted">${esc(t('priP'))}</p><div class="chips">${t('priChips').map(x=>`<span>${esc(x)}</span>`).join('')}</div><button type="button" class="btn pri" data-cmpo="private" style="align-self:start;margin-top:auto">${esc(t('priBtn'))} →</button></section>`;
const orgCard=sp=>`<section class="glass w cont ${sp}"><div class="lbl">${esc(t('orgLbl'))}</div><h2 style="font-size:23px">${esc(t('orgH'))}</h2><p class="muted">${esc(t('orgP'))}</p><button type="button" class="btn" data-cmpo="school" style="align-self:start;margin-top:auto">${esc(t('orgBtn'))} →</button></section>`;
const shTiles=n=>`<div class="sh-tiles">${t('shTypes').slice(0,n).map((x,i)=>`<div class="sh-tile" style="--d:${i*0.4}s"><span>${esc(x)}</span><i aria-hidden="true">🔒</i></div>`).join('')}</div>`;
const shTeaser=sp=>`<a class="glass w cont ${sp} sh-teaser" href="${PAGES.showcase}" style="text-decoration:none"><div class="row" style="justify-content:space-between"><div class="lbl">${esc(t('shLbl'))}</div><span class="status locked-pill">🔒 ${esc(t('shLocked'))}</span></div><h2 style="font-size:23px">${esc(t('shH'))}</h2><div id="shtz">${shTiles(3)}<span class="small muted">${esc(t('shSoon'))} →</span></div></a>`;
const AUD_KEY='thanh-audience';
const AUDS={thpt:{c:['01','07','11'],l:['A','B'],cta:'courses'},nghe:{c:['01','02','03','04','05','06','07','08','10','11'],l:['A','B'],cta:'courses'},dh:{c:['01','02','03','04','05','06','07','08','09','10','11'],l:['A','B'],cta:'courses'},work:{c:['01','02','03','04','05','06','07','08','09','10','11'],l:['A','B'],cta:'zalo'},org:{c:['01','02','03','04','05','06','07','08','09','10','11'],l:['B','C'],cta:'contact'}};
let aud=AUDS[store.get(AUD_KEY)]?store.get(AUD_KEY):'';
const setAud=k=>{aud=AUDS[k]?k:'';store.set(AUD_KEY,aud);render()};
const audSelect=()=>`<label class="aud-pick">${svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>')}<select id="aud" aria-label="${esc(t('audLbl'))}"><option value="">${esc(t('audPick'))}</option>${Object.keys(AUDS).map(k=>`<option value="${k}"${k===aud?' selected':''}>${esc(t('aud')[k][0])}</option>`).join('')}</select></label>`;
const audChips=withAll=>`<div class="aud-chips" role="group" aria-label="${esc(t('audLbl'))}">${withAll?`<button type="button" data-aud="" aria-pressed="${!aud}">${esc(t('audAll'))}</button>`:''}${Object.keys(AUDS).map(k=>`<button type="button" data-aud="${k}" aria-pressed="${k===aud}">${esc(t('aud')[k][1])}</button>`).join('')}</div>`;
const audCta=()=>{const a=AUDS[aud],x=t('aud')[aud];return a.cta==='zalo'?`<a class="btn pri" href="${ZALO}">${esc(x[3])} ↗</a>`:`<a class="btn ink" href="${a.cta==='contact'?PAGES.contact:PAGES.courses}">${esc(x[3])} →</a>`};
let QZ=null;
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let QB=null;
const mix=q=>{const o=shuffle(q[1].map((x,j)=>[x,j]));return[q[0],o.map(x=>x[0]),o.findIndex(x=>x[1]===q[2])]};
const qzNew=()=>{const B=QB[lang];const iq=shuffle(B.iq).slice(0,3).map(q=>({q:mix(q),k:'iq'})),eq=shuffle(B.eq).slice(0,2).map(q=>({q:mix(q),k:'eq'}));return{list:shuffle([...iq,...eq]),i:0,iq:0,eq:0,lock:false}};
const qzStart=async()=>{if(!QB){try{QB=await fetch('data/quiz.json').then(r=>r.json())}catch(_){return}}QZ=qzNew();qzPaint()};
const qzBody=()=>{
 if(!QZ)return `<p class="muted">${esc(t('qzP'))}</p><div class="qz-orbs" aria-hidden="true"><span>?</span><span>!</span><span>✦</span></div><button type="button" class="btn pri" data-qz="start" style="align-self:start;margin-top:auto">${esc(t('qzStart'))} →</button>`;
 if(QZ.i>=QZ.list.length){const sc=QZ.iq+QZ.eq,r=t('qzRes').find(x=>sc>=x[0]);const n=QZ.eq<QZ.iq*2/3?'02':QZ.iq*2/3<QZ.eq?'05':'03';const c=COURSES.find(x=>x.n===n);
  return `<div class="qz-done"><div class="qz-score"><b>${sc}</b><span>/5</span></div><h3>${esc(r[1])}</h3><p class="muted">${esc(r[2])}</p>
  <div class="qz-bars"><div><span>${esc(t('qzLogic'))}</span><i style="--w:${QZ.iq/3*100}%"></i><b>${QZ.iq}/3</b></div><div><span>${esc(t('qzEmo'))}</span><i style="--w:${QZ.eq/2*100}%"></i><b>${QZ.eq}/2</b></div></div>
  <div class="row" style="gap:8px;margin-top:auto;flex-wrap:wrap"><button type="button" class="btn" data-qz="start">${esc(t('qzAgain'))} ↻</button><a class="btn ink" href="${c.href}">${esc(t('qzGo'))}: ${esc(t('short')[n])} →</a></div></div>`}
 const {q,k}=QZ.list[QZ.i];
 return `<div class="qz-top"><span class="small muted">${esc(t('qzOf'))} ${QZ.i+1}/5 · ${esc(k==='iq'?t('qzLogic'):t('qzEmo'))}</span><div class="qz-dots">${QZ.list.map((_,j)=>`<i class="${j<QZ.i?'done':j===QZ.i?'now':''}"></i>`).join('')}</div></div>
 <h3 class="qz-q">${esc(q[0])}</h3><div class="qz-opts">${q[1].map((o,j)=>`<button type="button" data-qa="${j}">${esc(o)}</button>`).join('')}</div>`};
const quizCard=()=>`<section class="glass w cont span4 qz-card"><div class="lbl">${esc(t('qzLbl'))}</div><h2 style="font-size:23px;margin:0">${esc(t('qzH'))}</h2><div class="qz-body" id="qzb">${qzBody()}</div></section>`;
const qzPaint=()=>{const b=document.getElementById('qzb');if(b){b.innerHTML=qzBody();keep(b);b.classList.remove('swap');void b.offsetWidth;b.classList.add('swap')}};
const qzAnswer=btn=>{if(!QZ||QZ.lock)return;QZ.lock=true;const {q,k}=QZ.list[QZ.i],j=+btn.dataset.qa,ok=j===q[2];
 const all=[...document.querySelectorAll('[data-qa]')];all.forEach(x=>x.disabled=true);all[q[2]].classList.add('ok');if(!ok)btn.classList.add('no');
 if(ok)QZ[k]++;setTimeout(()=>{QZ.i++;QZ.lock=false;qzPaint()},ok?700:1300)};
// Điền địa chỉ ứng dụng web Apps Script sau khi triển khai; để trống thì biểu mẫu chuyển sang Zalo
const REQUEST_ENDPOINT='https://script.google.com/macros/s/AKfycbxBupFISqkPBbqjfAzdKvfXs4HxethvkMuASw-m7Lh_WADmI4PtvR8BuYmozG5zZPhe/exec';
const reqForm=topic=>`<form class="rq-form" id="rqf" novalidate>
 <input class="rq-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
 <div class="rq-grid">
 <label>${esc(t('rqName'))} *<input name="name" required maxlength="120"></label>
 <label>${esc(t('rqContact'))} *<input name="contact" required maxlength="160"></label>
 <label>${esc(t('rqRole'))}<select name="role">${t('rqRoles').map(r=>`<option>${esc(r)}</option>`).join('')}</select></label>
 <label>${esc(t('rqLen'))}<select name="length">${t('rqLens').map(r=>`<option>${esc(r)}</option>`).join('')}</select></label>
 <label class="wide">${esc(t('rqTopic'))} *<input name="topic" required maxlength="200" value="${esc(topic||'')}"></label>
 <label class="wide">${esc(t('rqLearners'))}<input name="learners" maxlength="200" placeholder="${esc(t('rqLearnersPh'))}"></label>
 <label class="wide">${esc(t('rqNeed'))} *<textarea name="need" required maxlength="3000" rows="4" placeholder="${esc(t('rqNeedPh'))}"></textarea></label>
 <label class="wide">${esc(t('rqLink'))}<input name="link" type="url" maxlength="500" placeholder="${esc(t('rqLinkPh'))}"></label>
 <label class="wide rq-file">${esc(t('rqFile'))}<input name="file" type="file" accept=".pdf,.png,.jpg,.jpeg,.webp,.gif,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt"><span class="small muted">${esc(t('rqFileHint'))}</span></label>
 </div>
 <div class="row" style="gap:12px;align-items:center;flex-wrap:wrap"><button class="btn pri" type="submit">${esc(t('rqSend'))} →</button><span class="rq-status small" role="status"></span></div></form>`;
const reqCard=(sp,open,topic)=>`<section class="glass w cont ${sp} rq-card" id="rq"><div class="lbl">${esc(t('rqLbl'))}</div><h2 style="font-size:23px;margin:0">${esc(t('rqH'))}</h2><p class="muted" style="margin:0">${esc(t('rqP'))}</p>
 <div id="rqslot">${open?reqForm(topic):`<button type="button" class="btn pri" data-req style="align-self:start">${esc(t('rqOpen'))} →</button>`}</div></section>`;
let rqT0=0;
const openReq=()=>{const sl=document.getElementById('rqslot');if(!sl)return;sl.innerHTML=reqForm(q);keep(sl);rqT0=Date.now();const f=sl.querySelector('input[name=name]');f&&f.focus()};
const fileB64=f=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=no;r.readAsDataURL(f)});
const sendReq=async form=>{const st=form.querySelector('.rq-status'),btn=form.querySelector('button[type=submit]');const v=n=>(form.elements[n].value||'').trim();
 const d={name:v('name'),contact:v('contact'),role:v('role'),length:v('length'),topic:v('topic'),learners:v('learners'),need:v('need'),link:v('link'),website:v('website'),lang,page:location.pathname,elapsed:Date.now()-(rqT0||Date.now())};
 if(!d.name||!d.contact||!d.topic||!d.need){st.textContent=t('rqMiss');return}
 const f=form.elements.file.files[0];if(f&&f.size>2*1024*1024){st.textContent=t('rqBig');return}
 if(!REQUEST_ENDPOINT){try{await navigator.clipboard.writeText(t('rqMsg')(d)+(f?'\n(File: '+f.name+')':''))}catch(_){}st.textContent=t('rqFallback');window.open(ZALO,'_blank','noopener');return}
 btn.disabled=true;st.textContent=t('rqSending');
 try{if(f)d.file={name:f.name,type:f.type,data:await fileB64(f)};
  const r=await fetch(REQUEST_ENDPOINT,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(d)});
  const j=await r.json();if(!j.ok)throw new Error(j.error);form.innerHTML=`<p class="rq-ok">✓ ${esc(t('rqOk'))}</p>`}
 catch(err){btn.disabled=false;st.innerHTML=`${esc(err.message==='size'?t('rqBig'):t('rqErr'))} <a href="${ZALO}" target="_blank" rel="noopener">Zalo ↗</a>`}};
const audCard=()=>{const body=!aud?`<p class="muted aud-hint">${esc(t('audHint'))}</p>`:(()=>{const a=AUDS[aud],x=t('aud')[aud];
 return `<div class="aud-res"><p class="aud-msg">${esc(x[2])}</p>
 <div class="small muted">${esc(t('audLevel'))}</div><div class="chips">${a.l.map(k=>`<span>${esc(t('lvl')[k])}</span>`).join('')}</div>
 <div class="small muted">${esc(t('audFit'))}</div><div class="aud-courses">${COURSES.filter(c=>a.c.includes(c.n)).map(c=>`<a href="${c.href}" style="--t:${c.c}"><b>${c.n}</b>${esc(t('short')[c.n])}</a>`).join('')}</div>
 <div style="margin-top:auto">${audCta()}</div></div>`})();
 return `<section class="glass w cont span4 aud-card"><div class="lbl">${esc(t('audLbl'))}</div>${audChips(false)}${body}</section>`};
const VIEW={
home:()=>{const a=COURSES[0];return `<div class="grid">
<section class="glass w hero span8"><div class="txt">
 <div class="lbl"><span class="dot"></span>${esc(t('portal'))}</div>
 <h1><span class="l1">${esc(t('l1'))}</span><span class="script">${esc(t('l2'))}<svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14 C 70 4, 160 2, 296 10"/></svg></span></h1>
 <p class="lead">${esc(t('lead'))}</p>
 <div class="row"><a class="btn pri" href="${PAGES.courses}">${esc(t('explore'))} <span aria-hidden="true">→</span></a><a class="btn" href="${PAGES.about}">${esc(t('aboutBtn'))}</a></div>
 </div>${portrait()}</section>
${quizCard()}</div>
<div class="grid" style="margin-top:18px">${brandBand()}</div>
<div class="sechead"><div><div class="lbl">${esc(t('progLbl'))}</div><h2>${esc(t('progH'))}</h2></div><a class="btn" href="${PAGES.courses}">${esc(t('seeAll'))} →</a></div>
<div class="grid">${COURSES.map(card).join('')}</div>
<div class="grid" style="margin-top:18px">${priCard('span6')}${shTeaser('span6')}</div>
<div class="sechead"><div><div class="lbl">Blog</div><h2>${esc(t('blogNew'))}</h2></div><a class="btn" href="${PAGES.blog}">${esc(t('blogAll'))} →</a></div>
<div class="grid blog-tz" id="blogtz"></div>
<div class="sechead"><div><div class="lbl">${esc(t('connLbl'))}</div><h2>${esc(t('connH'))}</h2></div></div>
<div class="grid soc-grid">
${socCard('li',LI,'LinkedIn',lang==='vi'?'15,4k':'15.4k',t('liSub'),t('liTag'),t('socLi'),true)}
${socCard('fb',FB,'Facebook',lang==='vi'?'6,1k':'6.1k',t('fbSub'),t('fbTag'),t('socFb'),false)}
${socCard('yt',YT,'YouTube','Thanh Doan Learning',t('ytSub'),t('ytTag'),t('socYt'),false,true)}
</div>${footer()}`},

courses:()=>`${crumb('courses')}
${spot()}
<section class="glass w page-h" style="margin-top:18px"><div class="lbl">${esc(t('catLbl'))}</div><h1>${esc(t('catH'))}</h1><p>${esc(t('catP'))}</p>
 <div class="row" style="justify-content:space-between;margin-top:8px"><div class="seg" role="group" aria-label="${esc(t('filterAria'))}">
 ${[['all',t('all')],['open',t('open')],['locked',t('locked')]].map(([k,l])=>`<button type="button" data-f="${k}" aria-pressed="${filter===k}">${esc(l)}</button>`).join('')}</div>
 <label class="search" style="display:flex;width:min(340px,100%)">${svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>')}<input id="q2" type="search" placeholder="${esc(t('catSearch'))}" value="${esc(q)}" aria-label="${esc(t('catSearch'))}"></label></div>
 <div class="aud-bar"><span class="small muted">${esc(t('audLbl'))}</span>${audChips(true)}</div>${aud?`<div class="aud-note"><span>${esc(t('aud')[aud][2])}</span>${AUDS[aud].cta==='courses'?'':audCta()}</div>`:''}</section>
${aud==='work'||aud==='org'?`<div class="grid" style="margin-top:18px">${aud==='work'?priCard('span12'):orgCard('span12')}</div>`:''}
<div class="grid" id="cg" style="margin-top:18px">${courseGrid()}</div>
<div class="grid" style="margin-top:18px">${aud==='work'?orgCard('span12'):aud==='org'?priCard('span12'):orgCard('span6')+priCard('span6')}</div>${footer()}`,

about:()=>`${crumb('about')}
<div class="grid">
<section class="glass w span12 about-hero"><div class="page-h" style="justify-content:space-between;gap:20px">
 <div class="lbl">${esc(t('abLbl'))}</div>
 <div style="display:flex;flex-direction:column;gap:12px"><h1>Đoàn Tuấn Thanh</h1><p>${esc(t('abP'))}</p></div>
 <div class="row"><a class="btn pri" href="${PAGES.contact}">${esc(t('contactBtn'))} →</a><a class="btn" href="${LI}">LinkedIn ↗</a></div></div>
 ${portrait(false)}</section>
${t('stats').map(x=>`<section class="glass w span4 stat"><span class="lbl">${esc(x[0])}</span><b>${esc(x[1])}</b><p class="muted">${esc(x[2])}</p></section>`).join('')}
<section class="glass w span7"><div class="lbl" style="margin-bottom:12px">${esc(t('quoteLbl'))}</div><p class="quote">${esc(t('quote'))}</p></section>
<section class="glass w span5 cont"><div class="lbl">${esc(t('eduLbl'))}</div>
 <div class="list">${t('edu').map((x,i)=>`<div><i>${i+1}</i><p>${esc(x)}</p></div>`).join('')}</div></section>
<section class="glass w span12 cont"><div class="row" style="justify-content:space-between"><div><div class="lbl">${esc(t('tLbl'))}</div><h2 style="font-size:24px;margin-top:4px">${esc(t('tH'))}</h2></div><span class="small muted">${esc(t('tRoles'))}</span></div>
 <div class="schools">${t('schools').map((x,i)=>`<div class="school"><span class="sl"><img src="${IMG}${SCHOOL_LOGOS[i]}" alt="" loading="lazy" onerror="this.remove()"></span><div><b>${esc(x[0])}</b>${x[1]?`<span>${esc(x[1])}</span>`:''}</div></div>`).join('')}</div></section>
<section class="glass w span7 lock"><div class="lbl">${esc(t('resLbl'))}</div><h2 style="font-size:24px">${esc(t('resH'))}</h2>
 <p class="muted" style="margin:4px 0 14px">${esc(t('resP'))}</p>
 <div class="row" style="gap:10px;flex-wrap:wrap"><a class="btn pri" href="https://drive.google.com/drive/folders/${RESEARCH_FOLDER}" target="_blank" rel="noopener noreferrer">🔒 ${esc(t('resOpen'))} ↗</a><a class="btn" href="${PAGES.contact}">${esc(t('unlock'))} →</a></div></section>
<section class="glass w span5 cont"><div class="lbl">${esc(t('instLbl'))}</div><div class="school" style="background:none;border:0;padding:0"><span class="sl" style="width:72px;height:72px"><img src="${IMG}institute-logo.webp" alt="" style="width:72px;height:72px;object-fit:cover"></span><h2 style="font-size:21px">${esc(t('inst'))}</h2></div>
 <a class="btn" href="${ZALO}" style="align-self:start;margin-top:auto">${esc(t('instBtn'))} ↗</a></section>
</div>${footer()}`,

blog:()=>`<div class="crumb"><a href="${PAGES.home}">${esc(t('home'))}</a> / Blog</div>
<div class="grid"><section class="glass w page-h span12 blog-hero">${blogVid()}<div class="lbl">${esc(t('blogLbl'))}</div><h1>${esc(t('blogH'))}</h1><p>${esc(t('blogP'))}</p>${t('blogVi')?`<span class="small muted">${esc(t('blogVi'))}</span>`:''}</section>
<section class="span12 blog-box">${POSTS}</section></div>`,
post:()=>`<div class="crumb"><a href="${PAGES.home}">${esc(t('home'))}</a> / <a href="${PAGES.blog}">Blog</a></div>
<div class="grid"><section class="glass w span12 post-wrap">${POST}</section>
<div class="span12 row" style="justify-content:space-between;gap:12px;flex-wrap:wrap"><a class="btn" href="${PAGES.blog}">← ${esc(t('blogBack'))}</a><a class="btn pri" href="${PAGES.contact}">${esc(t('zalo'))} →</a></div></div>`,
classroom:()=>{const S=t('clS'),T=t('clT');
 return `${crumb('classroom')}<div class="grid">
<section class="glass w span12 cl-hero"><canvas class="cl-rain" aria-hidden="true"></canvas><div class="cl-scan" aria-hidden="true"></div>
 <div class="cl-hin"><div class="cl-term"><span>&gt;_</span>${esc(t('clLbl'))}</div><h1 class="cl-h1">${esc(t('nav').classroom)}<i class="cl-caret" aria-hidden="true"></i></h1><p>${esc(t('clP'))}</p></div>
 <div class="cl-clock" aria-hidden="true"><b id="clk">--:--:--</b><small id="clkd"></small></div></section>
<section class="glass w span12 cl-pick"><div class="cl-stepn"><span>01</span>${esc(t('clStep1'))}</div><div class="cl-majors" id="clMaj"><span class="muted small">${esc(t('clLoading'))}</span></div>
 <div class="cl-stepn"><span>02</span>${esc(t('clStep2'))}</div><div class="cl-classes" id="clCls"></div></section>
<section class="glass w span12 cl-det" id="clDet"><p class="muted cl-empty">${esc(t('clPick'))}</p></section>
<section class="glass w span6 cl-card cl-s"><div class="cl-top"><span class="cl-ico">${svg(ICON.classroom)}</span><span class="lbl">${esc(S[0])}</span></div><h2>${esc(S[1])}</h2><p class="muted">${esc(S[2])}</p><ul class="cl-list">${S[3].map(i=>`<li>${esc(i)}</li>`).join('')}</ul><a class="btn pri" id="clSubmit" href="lop/">${esc(S[4])} →</a></section>
<section class="glass w span6 cl-card cl-t"><div class="cl-top"><span class="cl-ico">${svg('<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>')}</span><span class="lbl">${esc(T[0])}</span></div><h2>${esc(T[1])}</h2><p class="muted">${esc(T[2])}</p><a class="btn ink" href="lop/cham.html">${esc(T[3])} →</a></section>
<p class="span12 small muted cl-note">${esc(t('clNote'))}</p></div>${footer()}`},
showcase:()=>`<div class="crumb"><a href="${PAGES.home}">${esc(t('home'))}</a> / ${esc(t('shH'))}</div>
<div class="grid">
<section class="glass w page-h span12"><div class="row" style="justify-content:space-between"><div class="lbl">${esc(t('shLbl'))}</div><span class="status locked-pill">🔒 ${esc(t('shLocked'))}</span></div><h1>${esc(t('shH'))}</h1><p>${esc(t('shP'))}</p><span class="small muted">${esc(t('shCourse'))}</span></section>
<section class="glass w span12 cont sh-locked" id="shbox">${shTiles(6)}<div class="sh-veil"><b>${esc(t('shSoon'))}</b><a class="btn" href="${PAGES.contact}">${esc(t('orgBtn'))} →</a></div></section>
</div>${footer()}`,

contact:()=>{const ch=(k,name,note,val,act)=>`<div class="ch-row">${tile(k)}<div class="ch-name"><b>${name}</b><span>${esc(note)}</span></div><div class="ch-val">${val}</div><div class="ch-act">${act}</div></div>`;
 const ext=(h,l)=>`<a class="btn sm" href="${h}" target="_blank" rel="noopener">${esc(l)} ↗</a>`;
 const ph=lang==='vi'?'0986 164 209':'+84 986 164 209';
 return `${crumb('contact')}
<div class="grid">
<section class="ct-hero span12"><div class="ct-hero-main"><h1>${esc(t('ctH'))}</h1><p>${esc(t('ctP'))}</p>
 <div class="ct-avail"><span class="pulse"></span>${esc(t('ctAvail'))}</div>
 <div class="row ct-quick"><a class="btn pri" href="${ZALO}" target="_blank" rel="noopener">Zalo ↗</a><a class="btn" href="mailto:${MAIL}">Email</a><a class="btn" href="${WA}" target="_blank" rel="noopener">WhatsApp</a><a class="btn" href="${TEL}">${esc(t('call'))}</a></div></div>
 <div class="ct-id"><img class="ct-photo" src="${PHOTO}" alt="${esc(t('photoAlt'))}"><div class="ct-name"><b>Đoàn Tuấn Thanh</b><span>${esc(t('role'))}</span></div>
 <div class="ct-socials"><a href="${LI}" target="_blank" rel="noopener" aria-label="LinkedIn">${tile('li')}</a><a href="${FB}" target="_blank" rel="noopener" aria-label="Facebook">${tile('fb')}</a><a href="${YT}" target="_blank" rel="noopener" aria-label="YouTube">${tile('yt')}</a></div></div></section>
<section class="glass w span12 cmp-card" id="cmp"><h2 style="font-size:26px;margin:0 0 6px">${esc(ct('pickH'))}</h2>${cmpPanel(true)}</section>
<section class="glass w span8 ch-card"><div class="lbl" style="margin-bottom:10px">${esc(t('infoLbl'))}</div>
 <div class="ch-head"><span>${esc(t('chTh')[0])}</span><span>${esc(t('chTh')[1])}</span></div>
 ${ch('zalo','Zalo',t('chZ'),`<b>${ph}</b>`,ext(ZALO,t('open2')))}
 ${ch('mail','Email',t('chE'),`<b class="wrap">${MAIL.replace('@','<wbr>@')}</b>`,`<button type="button" class="btn sm" data-copy="${MAIL}">${esc(t('copy'))}</button>`)}
 ${ch('wa','WhatsApp',t('chW'),`<b>+84 986 164 209</b>`,ext(WA,t('open2')))}
 ${ch('tel',esc(lang==='vi'?'Điện thoại':'Phone'),t('chP'),`<b>${ph}</b>`,`<a class="btn sm" href="${TEL}">${esc(t('call'))}</a>`)}
 ${ch('li','LinkedIn',t('chLi'),`<span class="muted">/in/thanhdoan0990</span>`,ext(LI,t('open2')))}
 ${ch('fb','Facebook',t('chFb'),`<span class="muted">/dtt0990</span>`,ext(FB,t('open2')))}
 ${ch('yt','YouTube',t('chYt'),`<span class="muted">@thanhdoan0990</span>`,ext(YT,t('open2')))}</section>
<section class="span4 qr-fold"><div class="qr-in"><div class="lbl">${esc(t('qrH'))}</div><div class="qr-img"><img src="${QR}" alt="${esc(t('qrAlt'))}" width="180" height="180"></div><p>${esc(t('qrP'))}</p></div></section>
${reqCard('span12',false,'')}
</div>${footer()}`}
};

/* ---------- Vẽ trang và sự kiện ---------- */
let fmtTimer=null;
function setupFormats(){
 clearInterval(fmtTimer);
 const box=document.querySelector('.fmt');if(!box)return;
 const F=t('fmts'),arc=box.querySelector('.fmt-arc'),num=box.querySelector('.fmt-num'),nm=box.querySelector('.fmt-name'),ds=box.querySelector('.fmt-desc'),tabs=[...box.querySelectorAll('.fmt-tab')];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const show=i=>{const f=F[i];box.dataset.i=i;tabs.forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-selected',k===i)});
  arc.setAttribute('stroke-dasharray',`${f[2]/6*314} 314`);
  box.classList.remove('swap');const bar=box.querySelector('.fmt-bar i');bar.style.animation='none';void box.offsetWidth;bar.style.animation='';box.classList.add('swap');
  nm.textContent=`${f[1]} · ${f[3]}`;ds.textContent=f[4];keep(ds);
  if(reduce){num.textContent=f[2];return}
  const from=+num.textContent,to=+f[2],t0=performance.now();
  const step=n=>{const p=Math.min(1,(n-t0)/600);num.textContent=Math.round(from+(to-from)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
 const auto=()=>{clearInterval(fmtTimer);if(!reduce)fmtTimer=setInterval(()=>show((+box.dataset.i+1)%F.length),4500)};
 tabs.forEach((b,i)=>b.addEventListener('click',()=>{show(i);auto()}));
 box.addEventListener('mouseenter',()=>clearInterval(fmtTimer));box.addEventListener('mouseleave',auto);
 box.addEventListener('focusin',()=>clearInterval(fmtTimer));
 auto();
}
/* ---------- Lớp học: chọn ngành, chọn lớp, lịch buổi, hiệu ứng digital ---------- */
let CL=null,clTimers=[],clRaf=0,clIO=null;
const clKey='thanh-lop';
const clStart=(b,end)=>{const g=String(b.gio).split(/\s*-\s*/);return new Date(`${b.ngay}T${(end?g[1]:g[0])||'00:00'}:00+07:00`)};
const clDate=d=>{const x=new Date(d+'T12:00:00+07:00'),w=t('clWd')[x.getUTCDay()],[y,m,dd]=d.split('-');return `${w}, ${dd}/${m}/${y}`};
const VNB=['Diễn viên','điện ảnh','Đạo diễn','sân khấu','Nhiếp ảnh','Hội họa','Thiết kế','thời trang','công nghiệp','Thanh nhạc','Vocal Performance','Stage Directing','Fashion Design','Industrial Design'];
const vnb=x=>VNB.reduce((a,w)=>a.split(w).join(w.replace(' ','\u00a0')),String(x||''));
async function clPaint(){
 clTimers.forEach(clearInterval);clTimers=[];cancelAnimationFrame(clRaf);clIO?.disconnect();
 if(page!=='classroom')return;
 clRain();
 const ck=()=>{const n=new Date(),v=new Date(n.getTime()+(n.getTimezoneOffset()+420)*60000);const a=document.getElementById('clk'),b=document.getElementById('clkd');if(!a)return;a.textContent=`${pad2(v.getHours())}:${pad2(v.getMinutes())}:${pad2(v.getSeconds())}`;b.textContent=`GMT+7 · ${pad2(v.getDate())}/${pad2(v.getMonth()+1)}/${v.getFullYear()}`};
 ck();clTimers.push(setInterval(ck,1000));
 try{if(!CL)CL=await fetch('data/lop-hoc.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.json()})}catch(_){const m=document.getElementById('clMaj');if(m)m.innerHTML=`<span class="small muted">${esc(t('clErr'))}</span>`;return}
 const N=CL.nganh||[];let sel={};try{sel=JSON.parse(localStorage.getItem(clKey))||{}}catch(_){}
 const qp=new URLSearchParams(location.search).get('lop');if(qp){for(const n of N.filter(x=>!x.khoa)){const l=(n.lop||[]).find(x=>x.ma.toUpperCase()===qp.toUpperCase());if(l){sel={n:n.id,l:l.ma}}}}
 const NO=N.filter(n=>!n.khoa);if(!NO.find(n=>n.id===sel.n))sel={n:NO.length===1?NO[0].id:'',l:''};
 const en=lang==='en';
 const save=()=>{try{localStorage.setItem(clKey,JSON.stringify(sel))}catch(_){}};
 const paint=()=>{
  const maj=document.getElementById('clMaj'),cls=document.getElementById('clCls'),det=document.getElementById('clDet');if(!maj)return;
  maj.innerHTML=N.map(n=>n.khoa?`<div class="cl-maj is-lock" aria-disabled="true"><b>${esc(vnb(en&&n.tenEn||n.ten))}</b><small>${esc(en&&n.truongEn||n.truong||'')}</small><em class="cl-lk">${esc(t('clLock'))}</em></div>`:`<button type="button" class="cl-maj" data-n="${esc(n.id)}" aria-pressed="${n.id===sel.n}"><b>${esc(vnb(en&&n.tenEn||n.ten))}</b><small>${esc(en&&n.truongEn||n.truong||'')}</small><em>${(n.lop||[]).length}</em></button>`).join('');
  const n=N.find(x=>x.id===sel.n);
  cls.innerHTML=n?(n.lop||[]).map(l=>`<button type="button" class="cl-cls" data-l="${esc(l.ma)}" aria-pressed="${l.ma===sel.l}"><span class="cl-code">${esc(l.ma)}</span><b>${esc(l.ten)}</b><small>${esc(t('clFirst'))}: ${esc(clDate(l.buoi[0].ngay))}</small><span class="cl-tags"><span>${esc(t('clRoom'))} ${esc(l.phong)}</span><span>${esc(l.siSo)} ${esc(t('clStudents'))}</span></span></button>`).join(''):'';
  const l=n&&(n.lop||[]).find(x=>x.ma===sel.l);
  const sub=document.getElementById('clSubmit');if(sub)sub.href=l?`lop/?l=${encodeURIComponent(l.ma)}`:'lop/';
  clTimers.slice(1).forEach(clearInterval);clTimers=clTimers.slice(0,1);
  if(!l){det.innerHTML=`<p class="muted cl-empty">${esc(t(NO.length?'clPick':'clAllLock'))}</p>`;keep(cls);keep(maj);return}
  const nv=(en&&n.nhiemVuEn)||n.nhiemVu||[];
  det.innerHTML=`<div class="cl-dh"><div><small class="lbl">${esc(t('clCur'))}</small><h2>${esc(l.ten)}</h2><p class="muted">${esc(en&&n.truongEn||n.truong||'')}</p></div>
   <div class="cl-meta"><span><small>${esc(t('clRoom'))}</small><b>${esc(l.phong)}</b></span><span><small>${esc(t('clSize'))}</small><b>${esc(l.siSo)}</b></span><span><small>${esc(t('clB'))}</small><b>${l.buoi.length}</b></span></div></div>
   <div class="cl-count"><small id="cdl"></small><div class="cl-digits" id="cdd"></div></div>
   <ol class="cl-sched">${l.buoi.map((b,i)=>`<li data-i="${i}"><span class="cl-bn">${esc(t('clB'))} ${i+1}</span><span class="cl-when"><b>${esc(clDate(b.ngay))}</b><span>${esc(b.gio)}</span></span><span class="cl-task">${esc(nv[i]||'')}</span><span class="cl-st"></span></li>`).join('')}</ol>
   <div class="row cl-acts"><a class="btn pri cl-go" href="lop/?l=${encodeURIComponent(l.ma)}">${esc(t('clGo')(l.ma))} →</a>${n.hocLieu?`<a class="btn cl-go" href="${esc(n.hocLieu)}" target="_blank" rel="noopener">${esc(t('clMat'))} ↗</a>`:''}</div>${n.hocLieu?`<p class="small muted">${esc(t('clMatNote'))}</p>`:''}`;keep(det);keep(cls);keep(maj);
  const tick=()=>{const now=Date.now(),lab=document.getElementById('cdl'),dd=document.getElementById('cdd');if(!lab)return;
   let target=null,txt=t('clDone');
   l.buoi.forEach((b,i)=>{const a=clStart(b).getTime(),z=clStart(b,1).getTime(),li=det.querySelector(`li[data-i="${i}"]`),st=now>=z?'done':now>=a?'live':'soon';li.className='is-'+st;li.querySelector('.cl-st').textContent=t('clSt')[st];
    if(target==null){if(now<a){target=a;txt=t('clNext')(i+1)}else if(now<z){target=z;txt=t('clLive')(i+1)}}});
   lab.textContent=txt;
   if(target==null){dd.innerHTML='';det.classList.add('is-done');return}
   let s2=Math.max(0,Math.floor((target-now)/1000));const v=[Math.floor(s2/86400),Math.floor(s2%86400/3600),Math.floor(s2%3600/60),s2%60];
   dd.innerHTML=v.map((x,k)=>`<span><b>${pad2(x)}</b><i>${esc(t('clU')[k])}</i></span>`).join('')};
  tick();clTimers.push(setInterval(tick,1000));
 };
 paint();
 const box=document.querySelector('.cl-pick');
 box?.addEventListener('click',e=>{const m=e.target.closest('.cl-maj:not(.is-lock)'),c=e.target.closest('.cl-cls');
  if(m){sel={n:m.dataset.n,l:sel.n===m.dataset.n?sel.l:''};save();paint()}
  if(c){sel.l=c.dataset.l;save();paint();if(innerWidth<900)document.getElementById('clDet')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}});
}
function clRain(){
 const cv=document.querySelector('.cl-rain');if(!cv)return;
 const ctx=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const G='01アイ{}<>/=+*TĐAI#',C=['#C88A24','#8B168E','#D51F25','#E9C46A'];
 let W,H,cols,drops,fs=innerWidth<600?17:15,dpr=Math.min(innerWidth<600?1.5:2,devicePixelRatio||1),last=0,vis=true;
 const size=()=>{const r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);cols=Math.ceil(W/fs);drops=Array.from({length:cols},()=>Math.random()*-H/fs)};
 size();
 const light=()=>document.documentElement.dataset.theme==='light';
 const draw=k=>{
  if(!document.body.contains(cv))return;
  clRaf=requestAnimationFrame(draw);
  if(!vis||document.hidden||k-last<55)return;last=k;
  ctx.fillStyle=light()?'rgba(255,250,252,.16)':'rgba(16,8,20,.14)';ctx.fillRect(0,0,W,H);
  ctx.font=`600 ${fs-2}px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace`;
  for(let i=0;i<cols;i++){const y=drops[i]*fs;if(y>0){ctx.fillStyle=C[i%4];ctx.globalAlpha=.35+.5*Math.random();ctx.fillText(G[Math.random()*G.length|0],i*fs,y)}
   drops[i]+=.55+((i*7)%5)*.12;if(y>H&&Math.random()>.97)drops[i]=Math.random()*-12}
  ctx.globalAlpha=1};
 if(calm){ctx.font='600 13px ui-monospace,monospace';for(let i=0;i<cols;i++)for(let j=0;j<H/fs;j+=3){if(Math.random()>.85){ctx.fillStyle=C[i%4];ctx.globalAlpha=.25;ctx.fillText(G[Math.random()*G.length|0],i*fs,j*fs)}}ctx.globalAlpha=1;return}
 clIO=new IntersectionObserver(es=>{vis=es[0].isIntersecting});clIO.observe(cv);
 addEventListener('resize',size,{passive:true});
 clRaf=requestAnimationFrame(draw);
}
let lastY=0;addEventListener('scroll',()=>{const y=scrollY,d=y-lastY;if(Math.abs(d)<6)return;document.body.classList.toggle('top-hide',d>0&&y>140&&innerWidth<=820);lastY=y},{passive:true});
function render(){
 if(page==='contact'&&!CS.k){const h=location.hash.slice(1);if(['school','org','private','other'].includes(h))CS.k=h}
 document.documentElement.lang=lang;
 if(page!=='post')document.title=t('titles')[page];
 document.body.innerHTML=shell();
 keep(document.body);
 shPaint();blogPaint();postFx();spotInit();reveal();clPaint();
 if(page==='courses'&&q){const i=document.getElementById('q2');if(i){i.focus();i.setSelectionRange(q.length,q.length)}}
}
const isLight=()=>document.documentElement.dataset.theme==='light';
const themeBtn=()=>`<button class="lang theme-t" id="themet" type="button" aria-label="${esc(isLight()?t('themeD'):t('themeL'))}" title="${esc(isLight()?t('themeD'):t('themeL'))}">${isLight()?'<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z\"/></svg>':'<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><path d=\"M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6\"/></svg>'}</button>`;
const blogVid=()=>{const calm=matchMedia('(prefers-reduced-motion: reduce)').matches||navigator.connection?.saveData;return `<div class="bh-media" aria-hidden="true">${calm?'<img src="assets/media/blog-bg.jpg" alt="">':'<video autoplay muted loop playsinline preload="metadata" poster="assets/media/blog-bg.jpg"><source src="assets/media/blog-bg.mp4" type="video/mp4"></video>'}</div>`};
const postFx=()=>{const els=document.querySelectorAll('.fx');const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;const run=el=>{el.classList.add('in');el.querySelectorAll('[data-count]').forEach(n=>{const to=+n.dataset.count;if(calm){n.textContent=to;return}const t0=performance.now();const st=k=>{const q=Math.min(1,(k-t0)/1100);n.textContent=Math.round(to*(1-Math.pow(1-q,3))).toLocaleString('vi-VN');if(q<1)requestAnimationFrame(st)};requestAnimationFrame(st)});if(el.matches('[data-count]'))0};
 if(!('IntersectionObserver' in window)){els.forEach(run);return}const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){run(e.target);io.unobserve(e.target)}}),{threshold:.25});els.forEach(el=>io.observe(el))};
const blogPaint=async()=>{const b=document.getElementById('blogtz');if(!b)return;try{const L=await fetch('data/blog.json').then(r=>r.json());const d=x=>x.split('-').reverse().join('/');
 b.innerHTML=L.slice(0,3).map(p=>`<a class="post-card glass w span4" href="blog/${p.slug}.html">${p.img?`<span class="post-thumb"><img src="${p.img}" alt="" loading="lazy"></span>`:''}<span class="post-meta"><span class="post-cat">${esc(p.cat)}</span><span>${d(p.date)} · ${p.min} ${lang==='vi'?'phút đọc':'min read'}</span></span><h3>${esc(p.title)}</h3><span class="post-go">${esc(t('blogMore'))} →</span></a>`).join('');keep(b)}catch(_){b.closest('.grid')?.remove()}};
const refresh=()=>{const g=document.getElementById('cg');if(g){g.innerHTML=courseGrid();keep(g)}};

document.addEventListener('click',async e=>{
 const co=e.target.closest('[data-cmpo]');if(co){cmpModal(co.dataset.cmpo);return}
 const ck=e.target.closest('[data-cmp]');if(ck){cmpSet(ck.dataset.cmp);return}
 if(e.target.closest('[data-cmpz]')){cmpCopy(true);return}
 if(e.target.closest('[data-cmpc]')){cmpCopy(false);return}
 if(e.target.closest('#themet')){const L=!isLight();if(L)document.documentElement.dataset.theme='light';else delete document.documentElement.dataset.theme;try{localStorage.setItem('thanh-theme',L?'light':'dark')}catch(_){}const b=document.getElementById('themet');if(b)b.outerHTML=themeBtn();return}
 if(e.target.closest('#lang')){QZ=null;lang=lang==='vi'?'en':'vi';store.set(LANG_KEY,lang);render();return}
 const sp=e.target.closest('[data-spot]');if(sp){spotGo(+sp.dataset.spot);return}
 const spd=e.target.closest('[data-spotd]');if(spd){spotGo(SP.i+(+spd.dataset.spotd));return}
 const shb=e.target.closest('[data-sh]');if(shb){shOpen(+shb.dataset.sh);return}
 const shf=e.target.closest('[data-shf]');if(shf){shFmt=shf.dataset.shf;const b=document.getElementById('shbox');if(b){b.innerHTML=shGallery();keep(b)}return}
 const sht=e.target.closest('[data-sht]');if(sht){shType=sht.dataset.sht;const b=document.getElementById('shbox');if(b){b.innerHTML=shGallery();keep(b)}return}
 if(e.target.closest('[data-shx]')||e.target.classList.contains('sh-modal')){document.querySelector('.sh-modal')?.remove();return}
 if(e.target.closest('[data-req]')){openReq();return}
 const qs=e.target.closest('[data-qz]');if(qs){qzStart();return}
 const qa=e.target.closest('[data-qa]');if(qa){qzAnswer(qa);return}
 const au=e.target.closest('[data-aud]');if(au){setAud(au.dataset.aud);return}
 const f=e.target.closest('[data-f]');if(f){filter=f.dataset.f;document.querySelectorAll('[data-f]').forEach(b=>b.setAttribute('aria-pressed',b===f));refresh();return}
 const cp=e.target.closest('[data-copy]');if(cp){try{await navigator.clipboard.writeText(cp.dataset.copy);cp.textContent=t('copied')}catch(_){cp.textContent=t('copyFail')}}
});
document.addEventListener('input',e=>{
 const cf=e.target.closest('[data-cf]');if(cf){CS.v[cf.dataset.cf]=cf.value.trim();cmpRefresh();return}
 if(e.target.id==='cmptxt'){CS.dirty=true;const m=document.getElementById('cmpmail');if(m)m.href=cMail(e.target.value);const w=document.getElementById('cmpwa');if(w)w.href=cWa(e.target.value);return}
 if(e.target.id==='q2'){q=e.target.value.trim();sess.set('thanh-q',q);refresh()}
 if(e.target.id==='q'){q=e.target.value.trim();sess.set('thanh-q',q);if(page==='courses'){const i=document.getElementById('q2');if(i)i.value=q;refresh()}}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelector('.sh-modal')?.remove()}if(e.target.id==='q'&&e.key==='Enter'&&page!=='courses'){location.href=PAGES.courses}});
document.addEventListener('change',e=>{if(e.target.id==='aud'){const k=e.target.value;if(page!=='courses'&&k){store.set(AUD_KEY,k);location.href=PAGES.courses;return}setAud(k);return}if(e.target.id==='q'&&page!=='courses'&&q)location.href=PAGES.courses});
document.addEventListener('submit',async e=>{if(e.target.id==='rqf'){e.preventDefault();sendReq(e.target);return}if(e.target.id!=='msg')return;e.preventDefault();
 const text=t('msg')(document.getElementById('mn').value,document.getElementById('ms').value,document.getElementById('mb').value);
 const ok=document.getElementById('mok');try{await navigator.clipboard.writeText(text);ok.textContent=t('fOk')}catch(_){ok.textContent=t('fFail')}ok.style.display='block'});

render();
}

/* Trợ lý hỏi đáp */
(()=>{const s=document.createElement("script");s.src=new URL("assets/js/chat.js?v=20261215",document.baseURI).href;s.defer=true;document.head.append(s)})();
