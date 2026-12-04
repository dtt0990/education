/* Cổng thông tin học tập THANH · giao diện mới
   Dùng cho: index.html, chuong-trinh.html, gioi-thieu.html, lien-he.html
   Các trang trong mon-hoc/ vẫn dùng assets/css/portal.css và assets/js/portal.js như cũ */
{
const LANG_KEY='thanh-portal-language';
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const sess={get(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}};
let lang=store.get(LANG_KEY)==='en'?'en':'vi';

const LI='https://www.linkedin.com/in/thanhdoan0990/',FB='https://www.facebook.com/dtt0990',ZALO='https://zalo.me/0986164209',MAIL='tuanthanhdoanphd@gmail.com';
const IMG='assets/images/',PHOTO=IMG+'thanh-portrait.jpg',QR=IMG+'zalo-qr.png';
const PAGES={home:'index.html',courses:'chuong-trinh.html',about:'gioi-thieu.html',contact:'lien-he.html'};

/* ---------- Nội dung song ngữ ---------- */
const T={
vi:{
 portal:'Cổng thông tin học tập',who:'Đoàn Tuấn Thanh · Giảng viên',search:'Tìm môn học',zalo:'Kết nối Zalo',
 nav:{home:'Trang chủ',courses:'Chương trình học',about:'Giới thiệu',contact:'Liên hệ'},
 tab:{home:'Trang chủ',courses:'Môn học',about:'Giảng viên',contact:'Liên hệ'},
 l1:'Học có định hướng',l2:'Làm có kết quả',lead:'Đề cương, bài giảng và thực hành theo từng môn học',
 explore:'Khám phá chương trình',aboutBtn:'Về giảng viên',role:'Giảng viên thỉnh giảng',
 cont:'Tiếp tục học',course:'Môn',practice:'thực hành',ringAria:'Thực hành chiếm 80% thời lượng',
 meta:[['08','tiết'],['02','buổi trực tiếp'],['20/80','lý thuyết / thực hành']],resume:'Học tiếp',
 progLbl:'Chương trình đào tạo',progH:'Chọn môn học',seeAll:'Xem tất cả chương trình',
 open:'Đang mở',locked:'Tạm khóa',all:'Tất cả',
 connLbl:'Cùng giữ kết nối',connH:'Kết nối và chia sẻ',
 liTag:'Góc nhìn chuyên môn',liSub:'người theo dõi LinkedIn, hơn 500 kết nối',fbTag:'Câu chuyện và trải nghiệm',fbSub:'người theo dõi Facebook',
 foot:'© 2026 Cổng thông tin học tập',
 catLbl:'Danh mục chương trình',catH:'Danh mục môn học',catP:'Mở theo kế hoạch đào tạo',catSearch:'Tìm theo tên hoặc nhóm kỹ năng',filterAria:'Lọc trạng thái',
 none:'Chưa có môn học phù hợp',noneQ:q=>`Chưa có môn học phù hợp với “${q}”`,
 abLbl:'Về giảng viên',abP:'Kết nối kinh nghiệm marketing thực tiễn với nghiên cứu và giảng dạy',contactBtn:'Liên hệ giảng viên',
 stats:[['Marketing','15+ năm','Bán lẻ, B2B, thương hiệu và sự kiện'],['Bán lẻ B2C','8 năm','Trưởng bộ phận Marketing, hệ thống Co.opmart'],['Marketing B2B','6 năm','Thương hiệu, truyền thông, triển lãm quốc tế']],
 quoteLbl:'Góc nhìn của giảng viên',quote:'Chia sẻ lại những gì đã học, đã làm và đã quan sát. Có cơ sở học thuật, luôn gắn với tình huống thực tế, để người học tự tin vận dụng vào công việc',
 eduLbl:'Nền tảng học thuật',edu:['Cử nhân Marketing','Thạc sĩ Marketing','Nghiên cứu sinh Tiến sĩ Kinh tế và Quản trị, Đại học Tomas Bata ở Zlín, Cộng hòa Séc'],
 tLbl:'Hoạt động giảng dạy',tH:'Các cơ sở đã tham gia giảng dạy',tRoles:'Giảng viên thỉnh giảng, báo cáo viên, cố vấn chuyên môn',
 schools:[['Cao đẳng Văn hóa Nghệ thuật TP.HCM','Đơn vị triển khai Môn 01'],['Cao đẳng Kinh tế Kỹ thuật TP.HCM',''],['Đại học Mở TP.HCM',''],['Đại học Văn Lang','']],
 resLbl:'Nghiên cứu học thuật · Cần quyền truy cập',resH:'Công trình khoa học và bài báo công bố',unlock:'Liên hệ để mở khóa',
 instLbl:'Đơn vị kết nối giảng viên',inst:'Viện Ứng dụng Khoa học Tâm lý – Giáo dục',instBtn:'Trao đổi về chương trình đào tạo',
 ctLbl:'Kết nối với giảng viên',ctH:'Kết nối với giảng viên',ctP:'Chương trình học, bài giảng, tài liệu hoặc hợp tác đào tạo',
 infoLbl:'Thông tin liên hệ',lecturer:'Giảng viên',email:'Email',copy:'Sao chép',copied:'Đã sao chép',copyFail:'Hãy chọn và sao chép',phone:'Điện thoại / Zalo',openZalo:'Mở Zalo',
 qrH:'Quét mã bằng Zalo',qrP:'Gửi lời nhắn trực tiếp',qrAlt:'Mã QR Zalo của giảng viên Đoàn Tuấn Thanh',
 formLbl:'Soạn lời nhắn',fName:'Họ và tên',fTopic:'Chủ đề',fBody:'Nội dung',topics:['Chương trình học','Nội dung bài giảng','Tài liệu tham khảo','Hợp tác đào tạo','Mở khóa công trình nghiên cứu'],
 fBtn:'Sao chép lời nhắn',fHint:'Dán vào Zalo hoặc email',fOk:'Đã sao chép. Mở Zalo hoặc email và dán để gửi cho giảng viên',fFail:'Không sao chép tự động được. Hãy chọn nội dung và sao chép thủ công',
 msg:(n,t,b)=>`Chào thầy Thanh, em là ${n}.\nChủ đề: ${t}\n\n${b}`,
 photoAlt:'Giảng viên Đoàn Tuấn Thanh trình bày tại hội nghị',profile:'Xem hồ sơ giảng viên',home:'Trang chủ',
 titles:{home:'Cổng thông tin học tập | THANH',courses:'Chương trình học | THANH',about:'Giới thiệu | THANH',contact:'Liên hệ | THANH'},
 langBtn:'Switch to English'
},
en:{
 portal:'Learning Portal',who:'Đoàn Tuấn Thanh · Lecturer',search:'Search courses',zalo:'Chat on Zalo',
 nav:{home:'Home',courses:'Courses',about:'About',contact:'Contact'},
 tab:{home:'Home',courses:'Courses',about:'Lecturer',contact:'Contact'},
 l1:'Learn with purpose',l2:'Deliver results',lead:'Syllabi, lectures and practice for every course',
 explore:'Explore courses',aboutBtn:'Meet the lecturer',role:'Visiting Lecturer',
 cont:'Continue learning',course:'Course',practice:'practice',ringAria:'Practice makes up 80% of class time',
 meta:[['08','class periods'],['02','in person sessions'],['20/80','theory / practice']],resume:'Resume',
 progLbl:'Programs',progH:'Choose a course',seeAll:'View all courses',
 open:'Open',locked:'Paused',all:'All',
 connLbl:'Follow along',connH:'Stay connected',
 liTag:'Professional insights',liSub:'LinkedIn followers and 500+ connections',fbTag:'Stories from work and life',fbSub:'Facebook followers',
 foot:'© 2026 Learning Portal',
 catLbl:'Course catalog',catH:'All courses',catP:'Courses open in line with the teaching schedule',catSearch:'Search by name or skill area',filterAria:'Filter by status',
 none:'No matching courses yet',noneQ:q=>`No courses match “${q}”`,
 abLbl:'About the lecturer',abP:'Bringing hands on marketing experience into research and the classroom',contactBtn:'Contact the lecturer',
 stats:[['Marketing','15+ years','Retail, B2B, branding and events'],['B2C retail','8 years','Head of Marketing at Co.opmart supermarkets'],['B2B marketing','6 years','Branding, communications and international trade shows']],
 quoteLbl:'In his words',quote:'I want to pass on what I have learned, done and seen for myself. Every lesson rests on sound theory and stays close to real situations, so students can use it with confidence at work',
 eduLbl:'Education',edu:['Bachelor of Marketing','Master of Marketing','PhD candidate in Economics and Management at Tomas Bata University in Zlín, Czech Republic'],
 tLbl:'Teaching',tH:'Where he has taught',tRoles:'Visiting lecturer, guest speaker and academic advisor',
 schools:[['Ho Chi Minh City College of Culture and Arts','Home of Course 01'],['Ho Chi Minh City Technical Economic College',''],['Ho Chi Minh City Open University',''],['Van Lang University','']],
 resLbl:'Research · Access on request',resH:'Publications and research papers',unlock:'Ask for access',
 instLbl:'Partner institute',inst:'Institute of Applied Psychology and Education Sciences',instBtn:'Discuss a training program',
 ctLbl:'Get in touch',ctH:'Talk to the lecturer',ctP:'Questions about courses, lectures, reading materials or training partnerships',
 infoLbl:'Contact details',lecturer:'Lecturer',email:'Email',copy:'Copy',copied:'Copied',copyFail:'Select and copy it',phone:'Phone and Zalo',openZalo:'Open Zalo',
 qrH:'Scan with Zalo',qrP:'Send a message straight away',qrAlt:'Zalo QR code for lecturer Đoàn Tuấn Thanh',
 formLbl:'Write a message',fName:'Your name',fTopic:'Topic',fBody:'Message',topics:['Courses','Lecture content','Reading materials','Training partnership','Access to research papers'],
 fBtn:'Copy message',fHint:'Then paste it into Zalo or an email',fOk:'Copied. Open Zalo or your email and paste it to send',fFail:'Automatic copy did not work. Please select the text and copy it yourself',
 msg:(n,t,b)=>`Hello Mr Thanh, my name is ${n}.\nTopic: ${t}\n\n${b}`,
 photoAlt:'Lecturer Đoàn Tuấn Thanh speaking at a conference',profile:'View lecturer profile',home:'Home',
 titles:{home:'Learning Portal | THANH',courses:'Courses | THANH',about:'About | THANH',contact:'Contact | THANH'},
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
 {s:'effective-learning-entrepreneurship',n:'06',img:'course06-cover.webp',c:'#c6ff3d',i:'<path d="M12 3c3 2 5 5 5 9l-2 3H9l-2-3c0-4 2-7 5-9z"/><circle cx="12" cy="10" r="1.5"/><path d="M9 18l-2 3M15 18l2 3"/>',
  vi:['Học tập và phát triển nghề nghiệp','Kỹ năng học tập hiệu quả và tư duy khởi nghiệp đổi mới sáng tạo','Tìm cách học của mình, giải quyết vấn đề của ngành'],
  en:['Learning and Career Growth','Effective Learning and Entrepreneurial Thinking','Find the way you learn best and take on a real problem in your field']}
].map(c=>({...c,open:true,href:`mon-hoc/${c.s}/index.html`}));
const SCHOOL_LOGOS=['logo-cd-van-hoa-nghe-thuat-tphcm.png','logo-cd-kinh-te-ky-thuat-tphcm.webp','logo-dh-mo-tphcm.png','logo-dh-van-lang.webp'];

/* Giữ các cụm từ tiếng Việt trên cùng một dòng */
const KEEP=['Đoàn Tuấn Thanh','kết quả','định hướng','học tập','công nghệ','thời đại','giảng viên','thỉnh giảng','chương trình','bài giảng','thực hành','môn học','mục tiêu','trách nhiệm','phối hợp','giao tiếp','nâng cao','làm việc','thuyết trình','đàm phán','thương mại','phản biện','xử lý','vấn đề','hiệu quả','tư duy','khởi nghiệp','đổi mới','sáng tạo','ứng dụng','năng lực','kỹ năng','cá nhân','hợp tác','nghề nghiệp','giải quyết','phát triển','theo dõi','kết nối','chia sẻ','trải nghiệm','nghiên cứu','Tomas Bata','Cộng hòa Séc','Kinh tế','Quản trị','bán lẻ','thương hiệu','truyền thông','doanh nghiệp','sự kiện','triển lãm','quốc tế','lý thuyết','trực tiếp','nguyên nhân','điều khoản','đề xuất','thương lượng','kiểm chứng','lắng nghe','diễn đạt','tài liệu','tham khảo','đào tạo','cơ sở','báo cáo viên','cố vấn','chuyên môn','Cao đẳng','Đại học','Văn hóa','Nghệ thuật','Kỹ thuật','Văn Lang','TP.HCM','Co.opmart','Tâm lý','Giáo dục','khoa học','bài báo','công bố','truy cập','mở khóa','học thuật','Thạc sĩ','Cử nhân','Tiến sĩ','Nghiên cứu sinh','thực tiễn','tình huống','thực tế','vận dụng','công việc','người học','quan sát','15+ năm','8 năm','6 năm','Môn 01','Trang chủ','Liên hệ','Giới thiệu','lời nhắn','Đang mở','Tạm khóa','Tomas Bata University','Czech Republic','Van Lang','Ho Chi Minh City','15+ years','8 years','6 years','Course 01','Mr Thanh'];
const KRE=new RegExp('('+KEEP.map(k=>k.replace(/[.+]/g,'\\$&')).join('|')+')','gi');
function keep(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const L=[];let n;while(n=w.nextNode())L.push(n);for(const x of L){const v=x.nodeValue.replace(KRE,m=>m.replace(/ /g,' '));if(v!==x.nodeValue)x.nodeValue=v}}

const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const page=document.body.dataset.page||'home';
let filter='all',q=sess.get('thanh-q')||'';

/* ---------- Khung trang ---------- */
const ICON={
 home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 courses:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
 about:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
 contact:'<path d="M4 5h16v11H8l-4 4z"/>'};
const svg=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const logo=`<a class="logo" href="${PAGES.home}" aria-label="${esc(t('nav').home)}"><img src="${IMG}thanh-mark.svg" alt=""></a>`;

function shell(){
 const nav=t('nav'),tab=t('tab');
 return `<div class="bgfx" aria-hidden="true"><i class="b1"></i><i class="b2"></i><i class="b3"></i><div class="grid"></div></div>
<div class="shell">
<nav class="rail glass" aria-label="${esc(t('portal'))}">${logo}
 ${Object.keys(PAGES).map(k=>`<a class="ic" href="${PAGES[k]}" title="${esc(nav[k])}" aria-label="${esc(nav[k])}"${k===page?' aria-current="page"':''}>${svg(ICON[k])}</a>`).join('')}
 <span class="sp"></span>
 <a class="ic" href="${LI}" title="LinkedIn" aria-label="LinkedIn">${svg('<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>')}</a>
 <a class="ic" href="${FB}" title="Facebook" aria-label="Facebook">${svg('<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>')}</a>
</nav>
<div>
<header class="top glass">${logo}
 <div class="who"><a href="${PAGES.home}"><b>${esc(t('portal'))}</b></a><span>${esc(t('who'))}</span></div>
 <label class="search">${svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>')}<input id="q" type="search" placeholder="${esc(t('search'))}" aria-label="${esc(t('search'))}"></label>
 <button class="lang" id="lang" type="button" aria-label="${esc(t('langBtn'))}" title="${esc(t('langBtn'))}">${lang==='vi'?'<b>VI</b><span>/EN</span>':'<b>EN</b><span>/VI</span>'}</button>
 <a class="btn pri zbtn" href="${PAGES.contact}" aria-label="${esc(t('zalo'))}">${svg(ICON.contact)}<span class="t">${esc(t('zalo'))}</span></a>
</header>
<main id="view" tabindex="-1">${VIEW[page]()}</main>
</div></div>
<nav class="tabbar glass" aria-label="${esc(t('portal'))}">${Object.keys(PAGES).map(k=>`<a href="${PAGES[k]}"${k===page?' aria-current="page"':''}>${svg(ICON[k])}${esc(tab[k])}</a>`).join('')}</nav>`;
}

const footer=()=>`<footer class="foot glass"><span class="row" style="gap:14px"><img class="wm" src="${IMG}thanh-wordmark.svg" alt="THANH"><span>${esc(t('foot'))}</span></span><span class="row" style="gap:18px"><a href="${LI}">LinkedIn ↗</a><a href="${FB}">Facebook ↗</a><a href="${ZALO}">Zalo ↗</a></span></footer>`;
const crumb=k=>`<div class="crumb"><a href="${PAGES.home}">${esc(t('home'))}</a> / ${esc(t('nav')[k])}</div>`;
const L=c=>c[lang];
const card=c=>`<a class="course glass span4" href="${c.href}" style="--t:${c.c}">
 <div class="cover"><img src="${IMG}${c.img}" alt="" loading="lazy" onerror="this.remove()"><span class="ico">${svg(c.i)}</span></div>
 <div class="row top-row" style="justify-content:space-between"><span class="grp">${esc(t('course'))} ${c.n}</span><span class="status"><span class="dot"></span>${esc(c.open?t('open'):t('locked'))}</span></div>
 <div class="body"><h3>${esc(L(c)[1])}</h3><p>${esc(L(c)[2])}</p></div>
 <div class="go"><span>${esc(L(c)[0])}</span><span class="arrow" aria-hidden="true">→</span></div></a>`;
const courseGrid=()=>{const ql=q.toLowerCase();const l=COURSES.filter(c=>(filter==='all'||(filter==='open')===c.open)&&(!ql||(c.vi.join(' ')+' '+c.en.join(' ')).toLowerCase().includes(ql)));
 return l.length?l.map(card).join(''):`<div class="glass empty span12">${esc(q?t('noneQ')(q):t('none'))}</div>`};
const ring=p=>`<svg class="ring" viewBox="0 0 120 120" role="img" aria-label="${esc(t('ringAria'))}"><circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" stroke-opacity=".12" stroke-width="12"/><circle cx="60" cy="60" r="50" fill="none" stroke="var(--blue)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${p*3.14} 314" transform="rotate(-90 60 60)"/><text x="60" y="58" text-anchor="middle" font-size="24" font-weight="700" fill="currentColor">${p}%</text><text x="60" y="78" text-anchor="middle" font-size="11" fill="currentColor" opacity=".6">${esc(t('practice'))}</text></svg>`;
const portrait=(cap=true)=>`<div class="portrait"><img src="${PHOTO}" alt="${esc(t('photoAlt'))}">${cap?`<div class="cap"><div><b>Đoàn Tuấn Thanh</b><span>${esc(t('role'))}</span></div><a class="btn pri" href="${PAGES.about}" style="min-height:40px;padding:0 14px" aria-label="${esc(t('profile'))}">→</a></div>`:''}</div>`;

/* ---------- Các trang ---------- */
const VIEW={
home:()=>{const a=COURSES[0];return `<div class="grid">
<section class="glass w hero span8"><div class="txt">
 <div class="lbl"><span class="dot"></span>${esc(t('portal'))}</div>
 <h1><span class="l1">${esc(t('l1'))}</span><span class="script">${esc(t('l2'))}<svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14 C 70 4, 160 2, 296 10"/></svg></span></h1>
 <p class="lead">${esc(t('lead'))}</p>
 <div class="row"><a class="btn pri" href="${PAGES.courses}">${esc(t('explore'))} <span aria-hidden="true">→</span></a><a class="btn" href="${PAGES.about}">${esc(t('aboutBtn'))}</a></div>
 </div>${portrait()}</section>
<section class="glass w cont span4">
 <div class="lbl">${esc(t('cont'))}</div>
 <div class="row" style="gap:16px;flex-wrap:nowrap">${ring(80)}<div><div class="small muted">${esc(t('course'))} ${a.n}</div><h2 style="font-size:20px;line-height:1.2">${esc(L(a)[1])}</h2></div></div>
 <div class="meta">${t('meta').map(m=>`<div><b>${m[0]}</b><span>${esc(m[1])}</span></div>`).join('')}</div>
 <a class="btn ink" href="${a.href}" style="margin-top:auto">${esc(t('resume'))} <span aria-hidden="true">→</span></a>
</section></div>
<div class="sechead"><div><div class="lbl">${esc(t('progLbl'))}</div><h2>${esc(t('progH'))}</h2></div><a class="btn" href="${PAGES.courses}">${esc(t('seeAll'))} →</a></div>
<div class="grid">${COURSES.map(card).join('')}</div>
<div class="sechead"><div><div class="lbl">${esc(t('connLbl'))}</div><h2>${esc(t('connH'))}</h2></div></div>
<div class="grid">
<a class="glass w social span6" href="${LI}" style="text-decoration:none"><div class="row" style="justify-content:space-between"><span class="tag" style="background:#0a66c2">in</span><span class="small muted">${esc(t('liTag'))} ↗</span></div>
 <div><div class="big">${lang==='vi'?'14,8k':'14.8k'}</div><div class="muted">${esc(t('liSub'))}</div></div></a>
<a class="glass w social span6" href="${FB}" style="text-decoration:none"><div class="row" style="justify-content:space-between"><span class="tag" style="background:#1877f2">f</span><span class="small muted">${esc(t('fbTag'))} ↗</span></div>
 <div><div class="big">${lang==='vi'?'5,9k':'5.9k'}</div><div class="muted">${esc(t('fbSub'))}</div></div></a>
</div>${footer()}`},

courses:()=>`${crumb('courses')}
<section class="glass w page-h"><div class="lbl">${esc(t('catLbl'))}</div><h1>${esc(t('catH'))}</h1><p>${esc(t('catP'))}</p>
 <div class="row" style="justify-content:space-between;margin-top:8px"><div class="seg" role="group" aria-label="${esc(t('filterAria'))}">
 ${[['all',t('all')],['open',t('open')],['locked',t('locked')]].map(([k,l])=>`<button type="button" data-f="${k}" aria-pressed="${filter===k}">${esc(l)}</button>`).join('')}</div>
 <label class="search" style="display:flex;width:min(340px,100%)">${svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>')}<input id="q2" type="search" placeholder="${esc(t('catSearch'))}" value="${esc(q)}" aria-label="${esc(t('catSearch'))}"></label></div></section>
<div class="grid" id="cg" style="margin-top:18px">${courseGrid()}</div>${footer()}`,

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
 <div class="blurred" aria-hidden="true"><span style="width:90%"></span><span style="width:70%"></span><span style="width:80%"></span></div>
 <a class="btn" href="${PAGES.contact}" style="align-self:start">${esc(t('unlock'))} →</a></section>
<section class="glass w span5 cont"><div class="lbl">${esc(t('instLbl'))}</div><div class="school" style="background:none;border:0;padding:0"><span class="sl" style="width:72px;height:72px"><img src="${IMG}institute-logo.webp" alt="" style="width:72px;height:72px;object-fit:cover"></span><h2 style="font-size:21px">${esc(t('inst'))}</h2></div>
 <a class="btn" href="${ZALO}" style="align-self:start;margin-top:auto">${esc(t('instBtn'))} ↗</a></section>
</div>${footer()}`,

contact:()=>`${crumb('contact')}
<div class="grid">
<section class="glass w page-h span12"><div class="lbl">${esc(t('ctLbl'))}</div><h1>${esc(t('ctH'))}</h1><p>${esc(t('ctP'))}</p></section>
<section class="glass w span5"><div class="lbl" style="margin-bottom:6px">${esc(t('infoLbl'))}</div>
 <div class="contact-row"><div class="prof"><img class="avatar" src="${PHOTO}" alt=""><div><div class="small muted">${esc(t('lecturer'))}</div><b>Đoàn Tuấn Thanh</b></div></div></div>
 <div class="contact-row"><div><div class="small muted">${esc(t('email'))}</div><b style="overflow-wrap:anywhere">${MAIL}</b></div><button type="button" data-copy="${MAIL}">${esc(t('copy'))}</button></div>
 <div class="contact-row"><div><div class="small muted">${esc(t('phone'))}</div><b style="white-space:nowrap">${lang==='vi'?'0986 164 209':'+84 986 164 209'}</b></div><a class="btn pri" href="${ZALO}">${esc(t('openZalo'))} ↗</a></div>
 <div class="qr"><img src="${QR}" alt="${esc(t('qrAlt'))}" width="132" height="132"><div class="hint"><b>${esc(t('qrH'))}</b><p>${esc(t('qrP'))}</p></div></div></section>
<section class="glass w span7"><div class="lbl" style="margin-bottom:14px">${esc(t('formLbl'))}</div>
 <form id="msg"><div class="grid" style="gap:14px"><label class="f span6">${esc(t('fName'))}<input class="i" id="mn" required autocomplete="name"></label>
 <label class="f span6">${esc(t('fTopic'))}<select class="i" id="ms">${t('topics').map(x=>`<option>${esc(x)}</option>`).join('')}</select></label></div>
 <label class="f">${esc(t('fBody'))}<textarea class="i" id="mb" required></textarea></label>
 <div class="row"><button class="btn ink" type="submit">${esc(t('fBtn'))}</button><span class="small muted">${esc(t('fHint'))}</span></div>
 <div class="note" id="mok" role="status"></div></form></section>
</div>${footer()}`
};

/* ---------- Vẽ trang và sự kiện ---------- */
function render(){
 document.documentElement.lang=lang;
 document.title=t('titles')[page];
 document.body.innerHTML=shell();
 keep(document.body);
 if(page==='courses'&&q){const i=document.getElementById('q2');if(i){i.focus();i.setSelectionRange(q.length,q.length)}}
}
const refresh=()=>{const g=document.getElementById('cg');if(g){g.innerHTML=courseGrid();keep(g)}};

document.addEventListener('click',async e=>{
 if(e.target.closest('#lang')){lang=lang==='vi'?'en':'vi';store.set(LANG_KEY,lang);render();return}
 const f=e.target.closest('[data-f]');if(f){filter=f.dataset.f;document.querySelectorAll('[data-f]').forEach(b=>b.setAttribute('aria-pressed',b===f));refresh();return}
 const cp=e.target.closest('[data-copy]');if(cp){try{await navigator.clipboard.writeText(cp.dataset.copy);cp.textContent=t('copied')}catch(_){cp.textContent=t('copyFail')}}
});
document.addEventListener('input',e=>{
 if(e.target.id==='q2'){q=e.target.value.trim();sess.set('thanh-q',q);refresh()}
 if(e.target.id==='q'){q=e.target.value.trim();sess.set('thanh-q',q);if(page==='courses'){const i=document.getElementById('q2');if(i)i.value=q;refresh()}}
});
document.addEventListener('keydown',e=>{if(e.target.id==='q'&&e.key==='Enter'&&page!=='courses'){location.href=PAGES.courses}});
document.addEventListener('change',e=>{if(e.target.id==='q'&&page!=='courses'&&q)location.href=PAGES.courses});
document.addEventListener('submit',async e=>{if(e.target.id!=='msg')return;e.preventDefault();
 const text=t('msg')(document.getElementById('mn').value,document.getElementById('ms').value,document.getElementById('mb').value);
 const ok=document.getElementById('mok');try{await navigator.clipboard.writeText(text);ok.textContent=t('fOk')}catch(_){ok.textContent=t('fFail')}ok.style.display='block'});

render();
}
