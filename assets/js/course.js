/* Cổng thông tin học tập THANH · trang môn học
   Dùng chung khung với site.js (thanh icon, thanh kính, nền dải màu loang).
   Nội dung lấy từ data/courses.json và data/courses.en.json */
try{if(localStorage.getItem('thanh-theme')==='light')document.documentElement.dataset.theme='light'}catch(_){}
{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const LANG_KEY = 'thanh-portal-language', RESUME_KEY = 'thanh-portal-last-section', PROGRESS_KEY = 'thanh-portal-course-progress:';
const store = {get(k){try{return localStorage.getItem(k)}catch(e){return null}}, set(k,v){try{localStorage.setItem(k,v);return true}catch(e){return false}}};
let DB = null, VI = null, EN = null, locale = 'vi', viTitle = '';

const LI='https://www.linkedin.com/in/thanhdoan0990/', FB='https://www.facebook.com/dtt0990', YT='https://www.youtube.com/@thanhdoan0990', ZALO='https://zalo.me/0986164209';
const PAGES = {home:'index.html',courses:'chuong-trinh.html',classroom:'lop-hoc.html',about:'gioi-thieu.html',blog:'blog/',contact:'lien-he.html'};
const S = {
 vi:{portal:'Cổng thông tin học tập',who:'Đoàn Tuấn Thanh · Giảng viên',search:'Tìm môn học',zalo:'Kết nối Zalo',
  nav:{home:'Trang chủ',courses:'Chương trình học',classroom:'Lớp học',about:'Giới thiệu',blog:'Blog',contact:'Liên hệ'},
  tab:{home:'Trang chủ',courses:'Môn học',classroom:'Lớp học',about:'Giảng viên',blog:'Blog',contact:'Liên hệ'},
  themeL:'Chuyển sang nền sáng',themeD:'Chuyển sang nền tối',langBtn:'Switch to English',foot:'© 2026 Cổng thông tin học tập',
  course:'Môn',sections:'Mục của môn học',print:'In / Lưu PDF',startS:'Đọc đề cương',startL:'Xem bài giảng',
  path:'Lộ trình học',pathDone:(a,b)=>`Đã xong ${a}/${b} bước`,pathSave:'Trình duyệt này chưa thể lưu tiến độ.',
  steps:['Đọc đề cương','Xem bài giảng','Làm bài thực hành'],forEnrolled:'Dành cho học viên đã đăng ký',mark:'Đánh dấu đã xong: ',
  explore:'Khám phá môn học',exploreP:'Chọn phần bạn cần xem.',sessions:'nội dung',refs:'tài liệu',tools:'công cụ',
  plan:'Kế hoạch nội dung',planP:'Cuộn xuống để đi qua từng phần của môn học.',output:'Sản phẩm / đầu ra',
  prev:'Trước',next:'Tiếp theo',help:'Cần hỗ trợ? Kết nối giảng viên',back:'Quay lại chương trình học',
  shLbl:'Sản phẩm AI minh họa',shTxt:'Xem các sản phẩm minh họa được làm cùng AI',shGo:'Xem sản phẩm',
  classLbl:'Lớp học',classTxt:'Xem lịch lớp, phòng học và nộp bài theo từng buổi',classBtn:'Vào lớp học',
  locked:'Tạm khóa',evidence:'Minh chứng',free:'Miễn phí',open:'Mở',contactL:'Liên hệ giảng viên',signIn:'Đăng nhập để mở học liệu',lectOf:'Bài giảng',forClass:'Dành cho học viên của lớp',openFolder:'Mở trong thư mục học liệu',accOut:'Đăng nhập bằng tài khoản Google đã đăng ký với giảng viên để mở học liệu của lớp mình.',accNone:e=>`Tài khoản ${e} chưa có trong danh sách lớp học môn này. Nếu bạn đã đăng ký, hãy đăng nhập đúng tài khoản hoặc liên hệ giảng viên.`,accWho:e=>`Đang đăng nhập: ${e}`,accGv:'Quyền giảng viên: xem được toàn bộ học liệu.',signOut:'Đăng xuất',accErr:'Chưa mở được đăng nhập Google, bạn thử tải lại trang hoặc liên hệ giảng viên.',accSv:l=>`Lớp ${l}`,gvView:'Bạn đang xem môn này với quyền giảng viên. Học viên vẫn thấy trang tạm khóa.',grpPick:'Chọn nhóm ngành',grpLock:'Tạm khóa',grpLockH:'Nhóm ngành này đang tạm khóa',grpLockP:'Học liệu của nhóm ngành này sẽ mở khi có lớp. Nếu bạn học ngành này, hãy theo hướng dẫn của giảng viên lớp bạn.',grpCount:(n,g)=>`Có ${n} mục dành riêng cho sinh viên ngành ${g}. Đăng nhập đúng tài khoản đã đăng ký để mở.`,grpNot:(e,g)=>`Tài khoản ${e} không thuộc nhóm ngành ${g}. Bạn chọn đúng nhóm ngành của mình ở trên.`,
  matNote:'Dùng tài khoản Google đã đăng ký với giảng viên. Nếu cần nhập mật khẩu, hãy kiểm tra trang đăng nhập là accounts.google.com.',
  matH:'Tài liệu dành cho học viên tham gia khóa học',matNone:'Liên hệ giảng viên để nhận đường dẫn học liệu của lớp.',
  count:n=>n?`${n} tài liệu`:'Không có tài liệu phù hợp với bộ lọc.',fLang:'Lọc theo ngôn ngữ tài liệu',fType:'Lọc theo loại tài liệu',
  fmtH:'Ba mức thời lượng',fmtP:'Môn học được tổ chức theo ba mức, mỗi mức thiết kế cho một nhóm học viên.',fit:'Phù hợp với bạn',fitChange:'Đổi nhóm của bạn',
  notFound:'Không tìm thấy môn học',loadErr:'Chưa thể tải nội dung môn học',loadErrP:'Vui lòng tải lại trang.'},
 en:{portal:'Learning Portal',who:'Đoàn Tuấn Thanh · Lecturer',search:'Search courses',zalo:'Chat on Zalo',
  nav:{home:'Home',courses:'Courses',classroom:'Classroom',about:'About',blog:'Blog',contact:'Contact'},
  tab:{home:'Home',courses:'Courses',classroom:'Class',about:'Lecturer',blog:'Blog',contact:'Contact'},
  themeL:'Switch to light mode',themeD:'Switch to dark mode',langBtn:'Chuyển sang tiếng Việt',foot:'© 2026 Learning Portal',
  course:'Course',sections:'Course sections',print:'Print / Save PDF',startS:'Read the syllabus',startL:'View lectures',
  path:'Learning path',pathDone:(a,b)=>`${a} of ${b} steps done`,pathSave:'This browser could not save your progress.',
  steps:['Read the syllabus','View lectures','Do the practice activities'],forEnrolled:'For enrolled learners',mark:'Mark complete: ',
  explore:'Explore the course',exploreP:'Pick the part you need.',sessions:'topics',refs:'resources',tools:'tools',
  plan:'Content plan',planP:'Scroll down to walk through each part of the course.',output:'Output',
  prev:'Previous',next:'Next',help:'Need help? Contact the lecturer',back:'Back to courses',
  shLbl:'AI showcase',shTxt:'See sample work made with AI',shGo:'View showcase',
  classLbl:'Classroom',classTxt:'See your class schedule and room, and hand in work for each session',classBtn:'Open classroom',
  locked:'Locked',evidence:'Evidence',free:'Free',open:'Open',contactL:'Contact the lecturer',signIn:'Sign in to open materials',lectOf:'Lectures:',forClass:'For learners in the class',openFolder:'Open in the class folder',accOut:'Sign in with the Google Account you registered with the lecturer to open your class materials.',accNone:e=>`${e} is not on the class list for this course. If you registered, sign in with that account or contact the lecturer.`,accWho:e=>`Signed in: ${e}`,accGv:'Lecturer access: all materials are open.',signOut:'Sign out',accErr:'Google sign-in could not start. Reload the page or contact the lecturer.',accSv:l=>`Class ${l}`,gvView:'You are viewing this course as the lecturer. Learners still see the locked page.',grpPick:'Choose your discipline group',grpLock:'Locked',grpLockH:'This discipline group is locked',grpLockP:'Materials for this group open once classes are scheduled. If you study in this group, follow your own lecturer\'s instructions.',grpCount:(n,g)=>`${n} items are reserved for ${g} students. Sign in with your registered account to open them.`,grpNot:(e,g)=>`${e} is not in the ${g} group. Pick your own group above.`,
  matNote:'Use the Google Account you registered with the lecturer. If Google asks for your password, check that the sign-in page is accounts.google.com.',
  matH:'Learning materials for enrolled learners',matNone:'Contact the lecturer for your class link.',
  count:n=>n?`${n} ${n===1?'resource':'resources'}`:'No resources match these filters.',fLang:'Filter by resource language',fType:'Filter by resource type',
  fmtH:'Choose a format',fmtP:'The course is offered in three lengths, each designed for a different group of learners.',fit:'For you',fitChange:'Change your group',
  notFound:'Course not found',loadErr:'Could not load this course',loadErrP:'Please reload the page.'}
};
const t = k => S[locale][k];
const SECTIONS = [
  {id:'overview',file:'index.html',label:'Tổng quan môn học',icon:'book'},
  {id:'syllabus',file:'de-cuong.html',label:'Đề cương môn học',icon:'outline'},
  {id:'slides',file:'bai-giang.html',label:'Nội dung bài giảng',icon:'slides'},
  {id:'references',file:'tai-lieu.html',label:'Tài liệu tham khảo',icon:'reference'},
  {id:'support',file:'ho-tro.html',label:'Hỗ trợ học viên',icon:'support'}
];
const FOLDERS = {
  'marketing-ban-than':[{code:'MKT-01',slides:'1XuYguQEihQ-JgDk9bnwS1LExYEFYmiV2',support:'1ASccLWvLj_oDRl7fGKwurRfqyhcQq60h'}],
  /* Môn 01: mỗi ngành một thư mục bài giảng riêng, chia sẻ cho đúng lớp của ngành đó */
  'ai-tech':[{code:'AI-01',support:'1cW2qxyItzv5aq1PY5BidUvC_3pr_eGeo'},
    {code:'Thanh nhạc',en:'Vocal Performance',slides:'1PXQNUvYqDIf-S6LL1nuDVtNv5BL5PJtI'},
    {code:'Diễn viên kịch, điện ảnh và Đạo diễn sân khấu',en:'Stage and Screen Acting, Stage Directing',slides:'1gSJH37SC8bI7Xbpq_ZYE5-9XaVMa7MKy'},
    {code:'Nhiếp ảnh, Hội họa, Thiết kế thời trang, Thiết kế công nghiệp',en:'Photography, Painting, Fashion Design, Industrial Design',slides:'17kupRLPTYijAJrWl8Y_S3HJyt6hGBv_V'}],
  'advanced-communication':[{code:'COMM-01',slides:'1_oUSX9WRXSsJt3WTrHyZF0hbtV_wdBlI',support:'1fuwMBgnERwPqLr9UVHPr6pbqSJZVTLvi'}],
  'presentation-negotiation':[{code:'PRES-01',slides:'1adtI4dxkJV2EuI1a_3ncWMZBlXln5tRS',support:'18UiWZvfnmcI2ZTpkporlbTKQTGQY-4aU'}],
  'critical-thinking':[{code:'CRIT-01',slides:'17nJcB6lv1O_AHRao6JTFT-KHv5zI_DQY',support:'1VCKKke518tNV7hPRp9MhNQ6Hp0YbEGnU'}],
  'effective-learning-entrepreneurship':[{code:'LEARN-01',slides:'1fLtx-itgAJ65AkY3yyxQVQtPDc050Ht0',support:'19VRUM9NyOA5fkuJt55Gc5_KU3vKr8Chu'}],
  'teamwork':[{code:'TEAM-PILOT',slides:'140nGjR1xFefs5lL24MlmrP9KH2uNYPDJ',support:'1t8hVFnTqgTlxtAma0Y7CflBlUfHhjOpc'}]
};
/* ---------- Quyền xem học liệu theo lớp, ngành, môn ----------
   Danh sách lớp nằm ở data/quyen-hoc.json dưới dạng mã băm email, không lộ email.
   Khóa thật vẫn là quyền chia sẻ thư mục Drive cho đúng email học viên. */
const ACC_KEY = 'td_acc', ACC_API = 'https://script.google.com/macros/s/AKfycbwEhLP9_tz-QulcEzy7q68RAhMGl62lfUnj_LFegStlFpyTDvdo3o1vphrey_v1KdhOjw/exec';
const NGANH_FOLDER = {'thanh-nhac':'Thanh nhạc','dien-vien':'Diễn viên kịch, điện ảnh và Đạo diễn sân khấu','tao-hinh-thiet-ke':'Nhiếp ảnh, Hội họa, Thiết kế thời trang, Thiết kế công nghiệp'};
let ROSTER = {gv: [], lop: {}, sv: {}}, ACC = null, CUR = null;
try { ACC = JSON.parse(localStorage.getItem(ACC_KEY)); if (!ACC || !ACC.h || ACC.exp < Date.now()) ACC = null; } catch (_) { ACC = null; }
async function loadRoster() {
  try { const r = await fetch(new URL('data/quyen-hoc.json', document.baseURI), {cache: 'no-cache'}); if (r.ok) { const j = await r.json(); ROSTER = {salt: j.salt || '', gv: j.gv || [], lop: j.lop || {}, sv: j.sv || {}}; } } catch (_) {}
}
async function hashEmail(e) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode((ROSTER.salt || '') + String(e).trim().toLowerCase()));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 32);
}
function access(c) {
  if (!ACC) return {st: 'out'};
  if (ROSTER.gv.includes(ACC.h)) return {st: 'ok', gv: true, grp: new Set((c.groups || []).map(g => g.id))};
  const lops = (ROSTER.sv[ACC.h] || []).filter(l => ROSTER.lop[l] && (ROSTER.lop[l].mon || []).includes(c.id));
  if (!lops.length) return {st: 'none'};
  return {st: 'ok', lops, grp: new Set(lops.map(l => ROSTER.lop[l].nganh)), nganh: new Set(lops.map(l => NGANH_FOLDER[ROSTER.lop[l].nganh] || ROSTER.lop[l].nganh))};
}
const supportFolder = c => (FOLDERS[c.id] || []).find(g => g.support)?.support || '';
function accBar(A) {
  if (!ACC) return '';
  const who = A.gv ? t('accGv') : A.lops ? A.lops.map(l => t('accSv')(l)).join(', ') : '';
  return `<p class="acc small"><span>${esc(t('accWho')(ACC.email))}${who ? ' · ' + esc(who) : ''}</span> <button type="button" class="acc-out" data-signout>${esc(t('signOut'))}</button></p>`;
}
let gsiState = 0;
function loadGsi() {
  if (window.google?.accounts?.id) return Promise.resolve();
  return new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.onload = res; s.onerror = rej; document.head.append(s); });
}
async function clientId() {
  const k = 'td_gcid', c = store.get(k); if (c) return c;
  const r = await fetch(ACC_API + '?a=cfg'), j = await r.json();
  if (j && j.clientId) store.set(k, j.clientId);
  return j && j.clientId;
}
function decodeJwt(tok) {
  const b = tok.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
  return JSON.parse(decodeURIComponent([...atob(b + '='.repeat((4 - b.length % 4) % 4))].map(ch => '%' + ch.charCodeAt(0).toString(16).padStart(2, '0')).join('')));
}
async function mountGsi() {
  const box = $('#gsiBtn'); if (!box) return;
  try {
    const id = await clientId(); if (!id) throw new Error('cfg');
    await loadGsi();
    if (gsiState !== 1) {
      google.accounts.id.initialize({client_id: id, ux_mode: 'popup', auto_select: false, callback: async r => {
        try {
          const p = decodeJwt(r.credential); if (!p.email || p.email_verified === false) throw new Error('email');
          ACC = {h: await hashEmail(p.email), email: p.email, exp: Date.now() + 30 * 864e5};
          store.set(ACC_KEY, JSON.stringify(ACC));
          const y = scrollY; render(); scrollTo(0, y);
        } catch (_) { box.insertAdjacentHTML('afterend', `<p class="small muted">${esc(t('accErr'))}</p>`); }
      }});
      gsiState = 1;
    }
    google.accounts.id.renderButton(box, {theme: isLight() ? 'outline' : 'filled_black', size: 'large', shape: 'pill', text: 'signin_with', locale: locale === 'en' ? 'en' : 'vi', width: Math.min(300, box.clientWidth || 280)});
  } catch (_) { box.innerHTML = `<span class="small muted">${esc(t('accErr'))}</span>`; }
}

const VNB = ['Diễn viên','điện ảnh','Đạo diễn','sân khấu','Nhiếp ảnh','Hội họa','Thiết kế','thời trang','công nghiệp','Thanh nhạc','Vocal Performance','Stage Directing','Fashion Design','Industrial Design'];
const vnb = x => VNB.reduce((a, w) => a.split(w).join(w.replace(' ', '\u00a0')), String(x || ''));
/* Môn có phần nộp bài trực tuyến */
const CLASSROOM = ['ai-tech'];

function C(section, key, fallback = '') { return DB?.portal?.copy?.[section]?.[key] ?? fallback; }
function asset(p) { if (!p) return ''; if (/^(data:|https?:|blob:)/i.test(p)) return p; return new URL(p, document.baseURI).href; }
const courseUrl = c => `mon-hoc/${encodeURIComponent(c.id)}/`;
const secUrl = (c, id) => { const s = SECTIONS.find(x => x.id === id) || SECTIONS[0]; return courseUrl(c) + (s.file === 'index.html' ? '' : s.file); };
const secLabel = s => C('course', s.id, s.label);

function merge(src, tr) {
  if (Array.isArray(src) && Array.isArray(tr)) return src.map((item, i) => { const k = ['id','number','image'].find(k => item?.[k] != null); return merge(item, k ? tr.find(e => e?.[k] === item[k]) : tr[i]); });
  if (!tr || typeof tr !== 'object' || Array.isArray(tr)) return tr ?? src;
  const m = {...src}; for (const [k, v] of Object.entries(tr)) m[k] = merge(src?.[k], v); return m;
}
async function selectLocale(next) {
  if (next === 'en' && !EN) {
    const r = await fetch(new URL('data/courses.en.json', document.baseURI), {cache:'no-cache'});
    if (!r.ok) throw new Error('English copy unavailable');
    EN = await r.json();
  }
  locale = next;
  DB = next === 'vi' ? VI : {...VI, portal: merge(VI.portal, EN.portal), courses: VI.courses.map(c => merge(c, EN.courses?.[c.id]))};
  document.documentElement.lang = locale;
}

function icon(name) {
  const P = {
    book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M4 5.5v14A2.5 2.5 0 0 1 6.5 17H20"/>',
    outline:'<path d="M4 5h16v14H4z"/><path d="M8 9h8M8 13h8"/>',
    slides:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="m8 21 4-4 4 4M12 17v4"/>',
    reference:'<path d="M10 4H4v16h16v-6"/><circle cx="15" cy="9" r="5"/><path d="m19 13 3 3"/>',
    support:'<path d="M12 3 14.5 9.5 21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z"/>',
    contact:'<path d="M4 5h16v11H8l-4 4z"/>',
    arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
    back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
    lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    check:'<path d="m5 12 4 4L19 6"/>',
    image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 15-5-5L5 20"/>',
    print:'<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3"/><rect x="7" y="14" width="10" height="7"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    cap:'<path d="M2.5 9 12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v4.6c3.2 2.4 7.8 2.4 11 0V11M21.5 9v5"/>',
    home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    courses:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    about:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    blog:'<path d="M5 4h10l4 4v12H5z"/><path d="M14 4v5h5M8 12h8M8 16h6"/>'
  };
  P.classroom = P.cap;
  return `<svg class="ic-s" viewBox="0 0 24 24" aria-hidden="true">${P[name] || P.book}</svg>`;
}

/* ---------- Khung trang, giống site.js ---------- */
const isLight = () => document.documentElement.dataset.theme === 'light';
const themeBtn = () => `<button class="lang theme-t" id="themet" type="button" aria-label="${esc(isLight()?t('themeD'):t('themeL'))}" title="${esc(isLight()?t('themeD'):t('themeL'))}">${isLight()?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>'}</button>`;
function frame(inner) {
  const nav = t('nav'), tab = t('tab'), sv = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const logo = `<a class="logo" href="${PAGES.home}" aria-label="${esc(nav.home)}"><img src="assets/images/thanh-td.webp" alt="THANH ĐOÀN"></a>`;
  const cur = k => k === 'courses' ? ' aria-current="page"' : '';
  return `<div class="bgfx" aria-hidden="true"><i class="b1"></i><i class="b2"></i><i class="b3"></i><div class="grid"></div></div>
<div class="shell">
<nav class="rail glass" aria-label="${esc(t('portal'))}">${logo}
 ${Object.keys(PAGES).map(k => `<a class="ic" href="${PAGES[k]}" title="${esc(nav[k])}" aria-label="${esc(nav[k])}"${cur(k)}>${icon(k)}</a>`).join('')}
 <span class="sp"></span>
 <a class="ic" href="${LI}" title="LinkedIn" aria-label="LinkedIn">${sv('<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>')}</a>
 <a class="ic" href="${FB}" title="Facebook" aria-label="Facebook">${sv('<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>')}</a>
 <a class="ic" href="${YT}" title="YouTube" aria-label="YouTube">${sv('<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.2v5.6l4.8-2.8z"/>')}</a>
</nav>
<div>
<header class="top glass">${logo}
 <div class="who"><a href="${PAGES.home}"><b>${esc(t('portal'))}</b></a><span>${esc(t('who'))}</span></div>
 <label class="search">${sv('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>')}<input id="q" type="search" placeholder="${esc(t('search'))}" aria-label="${esc(t('search'))}"></label>
 ${themeBtn()}<button class="lang" id="lang" type="button" aria-label="${esc(t('langBtn'))}" title="${esc(t('langBtn'))}">${locale==='vi'?'<b>VI</b><span>/EN</span>':'<b>EN</b><span>/VI</span>'}</button>
 <a class="btn pri zbtn" href="${PAGES.contact}" aria-label="${esc(t('zalo'))}">${sv('<path d="M4 5h16v11H8l-4 4z"/>')}<span class="t">${esc(t('zalo'))}</span></a>
</header>
<main id="view" tabindex="-1">${inner}
<footer class="foot glass"><span class="row" style="gap:14px"><img class="wm" src="assets/images/thanh-doan-logo.webp" alt="THANH ĐOÀN"><span>${esc(t('foot'))}</span></span><span class="row" style="gap:18px"><a href="${LI}">LinkedIn ↗</a><a href="${FB}">Facebook ↗</a><a href="${YT}">YouTube ↗</a><a href="${ZALO}">Zalo ↗</a></span></footer>
</main>
</div></div>
<nav class="tabbar glass" aria-label="${esc(t('portal'))}">${Object.keys(PAGES).map(k => `<a href="${PAGES[k]}"${cur(k)}>${icon(k)}${esc(tab[k])}</a>`).join('')}</nav>`;
}

/* ---------- Khối dùng chung ---------- */
const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const crumb = (c, s) => `<div class="crumb"><a href="${PAGES.home}">${esc(t('nav').home)}</a> / <a href="${PAGES.courses}">${esc(t('nav').courses)}</a> / ${s.id === 'overview' ? esc(c.shortTitle || c.title) : `<a href="${courseUrl(c)}">${esc(c.shortTitle || c.title)}</a> / ${esc(secLabel(s))}`}</div>`;

function hero(c, s) {
  const big = s.id === 'overview';
  const facts = [c.duration, c.format, c.method, c.classSize].filter(Boolean);
  const img = c.coverImage ? `<img src="${esc(asset(c.coverImage))}" alt="${esc(c.title)}" ${big ? 'fetchpriority="high"' : 'loading="lazy"'} width="900" height="600">` : '';
  if (!big) return `<section class="ch ch-sm glass"><div class="ch-txt"><div class="lbl"><span class="ch-num">${esc(c.number)}</span>${esc(c.category || '')}</div><h1>${esc(c.title)}</h1></div>${img ? `<div class="ch-thumb">${img}</div>` : ''}</section>`;
  return `<section class="ch glass">
  <div class="ch-txt"><span class="ch-big" aria-hidden="true">${esc(c.number)}</span>
   <div class="lbl"><span class="dot"></span>${esc(c.category || '')} · ${esc(t('course'))} ${esc(c.number)}</div>
   <h1>${esc(c.title)}</h1>
   ${c.subtitle ? `<p class="ch-lead">${esc(c.subtitle)}</p>` : ''}
   ${c.audienceLabel ? `<p class="ch-aud">${esc(c.audienceLabel)}</p>` : ''}
   ${c.schoolNote ? `<p class="ch-aud">${esc(c.schoolNote)}</p>` : ''}
   <p class="ch-desc">${esc(c.description || c.syllabus?.overview || '')}</p>
   <div class="row ch-act"><a class="btn pri" href="${secUrl(c,'syllabus')}">${esc(t('startS'))} →</a><a class="btn" href="${secUrl(c,'slides')}">${esc(t('startL'))}</a></div>
  </div>
  <div class="ch-art">${img}<div class="ch-shade"></div>${facts.length ? `<div class="ch-facts">${facts.map(f => `<span>${esc(f)}</span>`).join('')}</div>` : ''}</div>
 </section>`;
}
function tabs(c, s) {
  const i = SECTIONS.findIndex(x => x.id === s.id);
  return `<nav class="ctabs glass" aria-label="${esc(t('sections'))}"><div class="ctabs-in" role="list">${SECTIONS.map((x, k) => `<a role="listitem" href="${secUrl(c, x.id)}"${k === i ? ' aria-current="page"' : ''}>${icon(x.icon)}<span>${esc(secLabel(x))}</span></a>`).join('')}</div><button type="button" class="ctabs-print" data-print aria-label="${esc(t('print'))}" title="${esc(t('print'))}">${icon('print')}</button></nav>`;
}
function pager(c, s) {
  const i = SECTIONS.findIndex(x => x.id === s.id), p = SECTIONS[i - 1], n = SECTIONS[i + 1];
  const cell = (x, dir) => x ? `<a class="pg glass pg-${dir}" href="${secUrl(c, x.id)}"><small>${esc(dir === 'p' ? t('prev') : t('next'))}</small><b>${dir === 'p' ? '← ' : ''}${esc(secLabel(x))}${dir === 'n' ? ' →' : ''}</b></a>` : `<a class="pg glass pg-${dir}" href="${dir === 'p' ? PAGES.courses : PAGES.contact}"><small>${esc(dir === 'p' ? t('nav').courses : t('nav').contact)}</small><b>${dir === 'p' ? '← ' + esc(t('back')) : esc(t('help')) + ' →'}</b></a>`;
  return `<div class="pager">${cell(p, 'p')}${cell(n, 'n')}</div>`;
}
const intro = (eyebrow, title, text, extra = '') => `<header class="sec-h"><div class="lbl">${esc(eyebrow)}</div><h2>${esc(title)}</h2>${text ? `<p>${esc(text)}</p>` : ''}${extra}</header>`;
function bullets(items) {
  return `<ul class="ck">${(items || []).map(x => x && typeof x === 'object' ? `<li>${icon('check')}<span>${esc(x.text)}${x.evidence ? `<small><b>${esc(t('evidence'))}:</b> ${esc(x.evidence)}</small>` : ''}</span></li>` : `<li>${icon('check')}<span>${esc(x)}</span></li>`).join('')}</ul>`;
}
function material(c, section) {
  const pending = section === 'slides' && c.lectureAccess?.pending === true;
  const A = access(c);
  const all = (FOLDERS[c.id] || []).filter(g => /^[A-Za-z0-9_-]+$/.test(g[section] || ''));
  /* Môn có nhiều thư mục bài giảng theo ngành: học viên chỉ thấy thư mục ngành mình */
  const links = pending || A.st !== 'ok' ? [] : A.gv || all.length < 2 || section !== 'slides' ? all : all.filter(g => A.nganh.has(g.code));
  const text = pending ? c.lectureAccess.pendingMessage : A.st === 'out' ? t('accOut') : A.st === 'none' ? t('accNone')(ACC.email) : t('matNote');
  const acts = pending ? '' : A.st === 'out' ? '<div id="gsiBtn" class="gsi-btn"></div>'
    : A.st === 'none' ? '' : links.length ? links.map(g => `<a class="btn pri" href="https://drive.google.com/drive/folders/${g[section]}" target="_blank" rel="noopener noreferrer">${all.length > 1 && section === 'slides' ? esc(t('lectOf')) + ' ' + esc(vnb(locale === 'en' && g.en || g.code)) : esc(t('openFolder')) + ' · ' + esc(locale === 'en' && g.en || g.code)} ↗</a>`).join('') : `<span class="small muted">${esc(t('matNone'))}</span>`;
  return `<section class="glass w span12 mat"><span class="mat-ic">${icon('lock')}</span><div class="mat-txt"><h3>${esc(t('matH'))}</h3><p>${esc(text)}</p>${accBar(A)}</div>
  <div class="row mat-act">${acts}<a class="btn" href="${PAGES.contact}">${esc(t('contactL'))}</a></div></section>`;
}
/* Nút mở một mục đang khóa: chỉ hiện khi đã đăng nhập đúng lớp của môn */
function lockedAct(c, url, label) {
  const A = access(c), f = supportFolder(c);
  if (url && url[0] === '#') return A.st === 'ok' ? `<a class="rs-go" href="${esc(url)}" data-tc="${esc(url.slice(1))}">${esc(label || t('open'))} ${icon('arrow')}</a>` : `<span class="rs-lock">${icon('lock')} ${esc(t('forClass'))}</span>`;
  const href = url ? asset(url) : f ? `https://drive.google.com/drive/folders/${f}` : '';
  if (A.st === 'ok' && href) return `<a class="rs-go" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(label || t('openFolder'))} ${icon('arrow')}</a>`;
  return `<span class="rs-lock">${icon('lock')} ${esc(t('forClass'))}</span>`;
}

/* ---------- Tổng quan ---------- */
function overview(c) {
  const locked = c.lectureAccess?.mode === 'enrolled_only' && access(c).st !== 'ok';
  const st = read(PROGRESS_KEY + c.id), done = Array.isArray(st) ? st : [];
  const steps = [['syllabus', secUrl(c,'syllabus'), false], ['slides', secUrl(c,'slides'), locked], ['practice', secUrl(c,'syllabus') + '#course-practice', false]];
  const s = c.syllabus || {};
  const nDone = steps.filter(x => !x[2] && done.includes(x[0])).length, nAll = steps.filter(x => !x[2]).length;
  const cards = [
    ['syllabus', 'span7 tall', C('course','syllabusCardDescription','Xem mục tiêu, nội dung và kế hoạch học tập.'), (s.sessions || []).length ? `${(s.sessions || []).length} ${t('sessions')}` : ''],
    ['slides', 'span5', C('course','slidesCardDescription','Truy cập slide và tài liệu theo từng buổi.'), locked ? t('forEnrolled') : ''],
    ['references', 'span5', C('course','referencesCardDescription','Xem trước tài liệu của giảng viên và danh mục tài liệu cho học viên.'), (c.references || []).length ? `${c.references.length} ${t('refs')}` : ''],
    ['support', 'span7', C('course','supportCardDescription','Sử dụng công cụ và kết nối với giảng viên.'), (c.support || []).length ? `${c.support.length} ${t('tools')}` : '']
  ];
  return `<div class="grid cgrid">
  <section class="glass w span12 lp"><div class="lp-h"><h2>${esc(t('path'))}</h2><span class="lp-st" role="status">${esc(t('pathDone')(nDone, nAll))}</span></div>
   <div class="lp-bar" aria-hidden="true"><i style="width:${nAll ? Math.round(nDone / nAll * 100) : 0}%"></i></div>
   <ol class="lp-steps">${steps.map(([id, href, lk], i) => `<li class="${lk ? 'is-lock' : done.includes(id) ? 'is-done' : ''}"><span class="lp-n">${i + 1}</span><a href="${href}">${esc(t('steps')[i])}</a>${lk ? `<small>${icon('lock')} ${esc(t('forEnrolled'))}</small>` : `<label class="lp-ck"><input type="checkbox" data-step="${id}" aria-label="${esc(t('mark') + t('steps')[i])}"${done.includes(id) ? ' checked' : ''}><span></span></label>`}</li>`).join('')}</ol></section>
  ${CLASSROOM.includes(c.id) ? `<a class="glass span6 strip strip-class" href="lop-hoc.html"><span class="strip-ic">${icon('cap')}</span><span><small>${esc(t('classLbl'))}</small><b>${esc(t('classTxt'))}</b></span><span class="strip-go">${esc(t('classBtn'))} →</span></a>
  <a class="glass span6 strip" href="san-pham-ai.html"><span class="strip-ic">${icon('image')}</span><span><small>${esc(t('shLbl'))}</small><b>${esc(t('shTxt'))}</b></span><span class="strip-go">${esc(t('shGo'))} →</span></a>` : ''}
  <div class="sechead span12"><div><div class="lbl">${esc(t('explore'))}</div><h2>${esc(C('labels','courseContentTitle','Nội dung môn học'))}</h2></div></div>
  ${cards.map(([id, sp, d, meta]) => { const x = SECTIONS.find(z => z.id === id); return `<a class="glass w bento ${sp} b-${id}" href="${secUrl(c, id)}"><span class="bento-ic">${icon(x.icon)}</span><h3>${esc(secLabel(x))}</h3><p>${esc(d)}</p><span class="bento-foot">${meta ? `<span class="status">${esc(meta)}</span>` : '<span></span>'}<span class="bento-go">${icon('arrow')}</span></span></a>`; }).join('')}
 </div>`;
}

/* ---------- Đề cương ---------- */
function formats(c) {
  const f = c.formats || []; if (!f.length) return '';
  const aud = store.get('thanh-audience') || '';
  const fit = {thpt:['A','B'], nghe:['A','B'], dh:['A','B'], work:['A','B'], org:['B','C']}[aud] || [];
  const only = aud === 'thpt' && !['ai-tech','marketing-ban-than'].includes(c.id);
  const match = x => !only && fit.includes(x.id);
  return `<section class="glass w span12">${intro('', t('fmtH'), t('fmtP'), fit.length ? `<a class="small" href="${PAGES.courses}">${esc(t('fitChange'))}</a>` : '')}<div class="fmt3">${f.map(x => `<article class="fmt-c${match(x) ? ' is-match' : ''}"><span class="lbl">${esc(x.name)}${match(x) ? `<em class="fit">${esc(t('fit'))}</em>` : ''}</span><strong>${esc(x.duration)}</strong><h3>${esc(x.audience)}</h3><p>${esc(x.focus)}</p></article>`).join('')}</div></section>`;
}
function syllabus(c) {
  const s = c.syllabus || {}, tracks = c.tracks || [];
  const sessions = s.sessions || [];
  return `<div class="grid cgrid">
  <section class="glass w span12 lead-card">${intro(C('labels','courseOutlineEyebrow','Đề cương'), C('labels','syllabusOverviewTitle','Giới thiệu môn học'), '')}${String(s.overview || '').split(/\n\s*\n/).map(p => `<p>${esc(p)}</p>`).join('')}</section>
  <section class="glass w span6">${intro('01', C('labels','objectivesTitle','Mục tiêu học tập'), '')}${bullets(s.objectives)}</section>
  <section class="glass w span6">${intro('02', C('labels','outcomesTitle','Kết quả cần đạt'), '')}${bullets(s.outcomes)}</section>
  ${formats(c)}
  ${sessions.length ? `<section class="span12 tl-wrap">${intro(t('plan'), C('labels','sessionPlanTitle','Kế hoạch nội dung'), c.sessionPlanNote || t('planP'))}
   <ol class="tl" id="tl"><span class="tl-line" aria-hidden="true"><i></i></span>${sessions.map(x => `<li class="tl-it"><span class="tl-node">${String(x.number).padStart(2,'0')}</span><article class="glass tl-card"><div class="tl-top">${x.method ? `<span class="chip-s">${esc(x.method)}</span>` : ''}${x.duration ? `<span class="tl-dur">${icon('clock')} ${esc(x.duration)}</span>` : ''}</div><h3>${esc(x.title)}</h3><p>${esc(x.focus)}</p>${x.output ? `<div class="tl-out"><small>${esc(C('labels','outputLabel',t('output')))}</small><span>${esc(x.output)}</span></div>` : ''}</article></li>`).join('')}</ol></section>` : ''}
  ${tracks.length ? `<section class="glass w span12" id="course-practice">${intro(C('labels','tracksTitle','Thực hành'), c.tracksTitle || C('labels','tracksTitle','Thực hành theo chuyên ngành'), c.tracksIntro || C('course','trackIntro',''))}
   <div class="trk">${tracks.map(x => `<article class="trk-c">${x.image ? `<div class="trk-img"><img src="${esc(asset(x.image))}" alt="${esc(x.title)}" loading="lazy" decoding="async" width="900" height="600"><span>${esc(x.short || '')}</span></div>` : ''}<div class="trk-copy"><h3>${esc(vnb(x.title))}</h3><p>${esc(x.subtitle || '')}</p><details><summary>${esc(C('course','trackDetails',C('labels','trackDetailsLabel','Xem nhiệm vụ và sản phẩm')))}</summary><dl><dt>${esc(C('labels','taskLabel','Nhiệm vụ'))}</dt><dd>${esc(x.task)}</dd><dt>${esc(C('labels','workflowLabel','Các bước'))}</dt><dd>${esc(x.workflow)}</dd><dt>${esc(C('labels','productLabel','Sản phẩm'))}</dt><dd>${esc(x.product)}</dd><dt>${esc(C('labels','toolsLabel','Công cụ'))}</dt><dd>${esc(x.tools)}</dd></dl></details></div></article>`).join('')}</div>
   ${c.portfolio ? `<div class="pf"><div><small>${esc(c.portfolio.meta || '')}</small><h3>${esc(c.portfolio.title)}</h3></div><ul>${(c.portfolio.items || []).map(i => `<li>${icon('check')}<span>${esc(i)}</span></li>`).join('')}</ul></div>` : ''}</section>` : ''}
  <section class="glass w span6">${intro('', C('labels','teachingApproachTitle','Phương pháp học tập'), '')}${bullets(s.teachingApproach)}</section>
  <section class="glass w span6">${intro('', C('labels','assessmentTitle','Đánh giá kết quả'), '')}<div class="asm">${(s.assessment || []).map(x => `<div class="asm-r"><strong>${esc(x.weight)}</strong><div><b>${esc(x.name)}</b><p>${esc(x.description)}</p></div></div>`).join('')}</div>${s.assessmentNote ? `<p class="note">${esc(s.assessmentNote)}</p>` : ''}</section>
  ${s.assessmentMatrix ? `<section class="glass w span12">${intro('', s.assessmentMatrix.title, '')}<div class="mx-wrap"><table class="mx"><thead><tr><th></th>${s.assessmentMatrix.cols.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${s.assessmentMatrix.rows.map(r => `<tr><th><b>${esc(r.name)}</b><small>${esc(r.desc || '')}</small></th>${r.vals.map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}${s.assessmentMatrix.total ? `<tr class="tot"><th><b>${esc(s.assessmentMatrix.total.name)}</b></th>${s.assessmentMatrix.total.vals.map(v => `<td>${esc(v)}</td>`).join('')}</tr>` : ''}</tbody></table></div></section>` : ''}
  ${(s.projectRubric || []).length ? `<section class="glass w span12">${intro('', s.projectRubricTitle || C('labels','projectRubricTitle','Tiêu chí đánh giá Mini Project'), s.projectRubricNote || '')}<div class="rb">${s.projectRubric.map(x => { const w = parseFloat(String(x.weight).replace(',', '.')) || 0; return `<div class="rb-r"><div class="rb-t"><span>${esc(x.name)}${x.detail ? `<small>${esc(x.detail)}</small>` : ''}</span><strong>${esc(x.weight)}</strong></div><div class="rb-bar" aria-hidden="true"><i style="--w:${Math.min(100, w)}%"></i></div></div>`; }).join('')}</div></section>` : ''}
 </div>`;
}

/* ---------- Bài giảng, tài liệu, hỗ trợ ---------- */
function resourceCard(x) {
  const lk = x.language === 'Tiếng Anh' ? 'English' : x.language;
  const langLbl = lk === 'English' ? C('course','english','English') : lk === 'Tiếng Việt' ? C('course','vietnamese','Tiếng Việt') : lk === 'Tiếng Việt / English' ? C('labels','bilingualResource',lk) : lk || '';
  return `<article class="glass rs" data-lang="${esc(lk || '')}" data-type="${esc(x.type || '')}"><div class="rs-meta"><span class="chip-s">${esc(x.type || '')}</span><small>${esc(langLbl)}</small></div><h3>${esc(x.title)}</h3><p>${esc(x.description || '')}</p>${x.publisher ? `<small class="rs-pub">${esc(x.publisher)}</small>` : ''}${x.locked || !x.url ? lockedAct(CUR, x.locked ? x.url : '') : `<a class="rs-go" href="${esc(asset(x.url))}" target="_blank" rel="noopener">${x.preview ? `<span class="fit">${esc(t('free'))}</span>` : ''}${esc(x.access || C('course','defaultResourceAction',C('course','openResource','Mở tài liệu')))} ${icon('arrow')}</a>`}</article>`;
}
function slides(c) {
  const head = `<section class="glass w span12">${intro(C('labels','classMaterials','Học liệu theo lớp'), C('course','slides','Nội dung bài giảng'), C('course','slidesIntro','Slide và tài liệu giảng dạy được cập nhật theo từng buổi học.'))}</section>`;
  if (c.lectureAccess?.mode === 'enrolled_only') return `<div class="grid cgrid">${head}${material(c, 'slides')}</div>`;
  const L = c.slides || [];
  if (!L.length) return `<div class="grid cgrid">${head}<section class="glass w span12 empty">${icon('slides')}<h3>${esc(C('course','emptySlidesTitle','Bài giảng sẽ được cập nhật'))}</h3><p>${esc(C('course','emptySlidesText',''))}</p></section></div>`;
  return `<div class="grid cgrid">${head}<div class="span12 rs-grid">${L.map(x => `<article class="glass rs"><div class="rs-meta"><span class="chip-s">${esc(x.type || C('course','defaultSlideType','Bài giảng'))}</span><small>${esc(x.session || '')}</small></div><h3>${esc(x.title)}</h3><p>${esc(x.description || '')}</p><a class="rs-go" href="${esc(asset(x.url))}" target="_blank" rel="noopener">${esc(x.access || C('course','downloadResource','Xem / tải tài liệu'))} ${icon('arrow')}</a></article>`).join('')}</div></div>`;
}
/* ---------- Chia học liệu theo nhóm ngành ---------- */
function grpState(c) {
  const G = c.groups || [], A = access(c), open = G.filter(g => !g.khoa);
  let sel = store.get('td_grp_' + c.id) || '';
  if (!G.find(g => g.id === sel)) sel = (A.grp && open.find(g => A.grp.has(g.id)) || open[0] || G[0] || {}).id || '';
  const g = G.find(x => x.id === sel) || {};
  return {G, A, sel, g, ok: !g.khoa && A.st === 'ok' && A.grp && A.grp.has(sel)};
}
function grpBar(S) {
  return `<section class="glass w span12 grp-bar"><small class="lbl">${esc(t('grpPick'))}</small><div class="grp-row">${S.G.map(g => g.khoa
    ? `<div class="grp-c is-lock" aria-disabled="true"><b>${esc(vnb(g.ten))}</b><em>${icon('lock')} ${esc(t('grpLock'))}</em></div>`
    : `<button type="button" class="grp-c" data-grp="${esc(g.id)}" aria-pressed="${g.id === S.sel}"><b>${esc(vnb(g.ten))}</b>${S.A.grp && S.A.grp.has(g.id) ? `<em class="ok">${icon('check')}</em>` : ''}</button>`).join('')}</div></section>`;
}
function grpGate(c, S, n) {
  if (S.g.khoa) return `<section class="glass w span12 empty">${icon('lock')}<h3>${esc(t('grpLockH'))}</h3><p>${esc(t('grpLockP'))}</p></section>`;
  if (S.A.st !== 'ok') return `${material(c, 'support')}<p class="span12 small muted grp-n">${esc(t('grpCount')(n, S.g.ten))}</p>`;
  return `<section class="glass w span12 empty">${icon('lock')}<h3>${esc(t('grpLockH'))}</h3><p>${esc(t('grpNot')(ACC.email, S.g.ten))}</p>${accBar(S.A)}</section>`;
}
const inGrp = (x, sel) => !x.nhom || x.nhom.includes(sel);
function references(c) {
  let items = c.references || [];
  const S = c.groups ? grpState(c) : null;
  if (S) items = items.filter(x => inGrp(x, S.sel));
  const head = `<section class="glass w span12">${intro(C('labels','referenceLibraryEyebrow','Thư viện tham khảo'), C('course','references','Tài liệu tham khảo'), C('course','referencesIntro','Nguồn tài liệu công khai để học viên đọc, tra cứu và tải về.'), c.referenceDisclosure ? `<p class="small muted">${esc(c.referenceDisclosure)}</p>` : '')}</section>`;
  if (S && !S.ok) return `<div class="grid cgrid">${head}${grpBar(S)}${grpGate(c, S, items.length)}</div>`;
  if (!items.length) return `<div class="grid cgrid">${head}${S ? grpBar(S) : ''}<section class="glass w span12 empty">${icon('reference')}<h3>${esc(C('course','emptyReferencesTitle','Tài liệu tham khảo đang được cập nhật'))}</h3></section></div>`;
  const types = [...new Set(items.map(x => x.type).filter(Boolean))];
  return `<div class="grid cgrid">${head}${S ? grpBar(S) : ''}
  <div class="span12 rs-bar"><div class="seg" role="group" aria-label="${esc(t('fLang'))}" data-seg="lang"><button type="button" data-v="all" aria-pressed="true">${esc(C('course','allLanguages','Tất cả ngôn ngữ'))}</button><button type="button" data-v="Tiếng Việt" aria-pressed="false">${esc(C('course','vietnamese','Tiếng Việt'))}</button><button type="button" data-v="English" aria-pressed="false">${esc(C('course','english','English'))}</button></div>
   <label class="sel"><span class="sr">${esc(t('fType'))}</span><select id="typeFilter" aria-label="${esc(t('fType'))}"><option value="all">${esc(C('course','filterType','Tất cả loại tài liệu'))}</option>${types.map(x => `<option value="${esc(x)}">${esc(x)}</option>`).join('')}</select></label>
   <span class="rs-count small muted" role="status"></span></div>
  <div class="span12 rs-grid" id="resourceGrid">${items.map(resourceCard).join('')}</div>
  ${S ? `<div class="span12">${accBar(S.A)}</div>` : items.some(x => x.locked) ? material(c, 'support') : ''}</div>`;
}
function support(c) {
  let items = c.support || []; const contact = DB.portal.contact || {};
  const S = c.groups ? grpState(c) : null;
  const nG = S ? items.filter(x => x.nhom && x.nhom.includes(S.sel)).length : 0;
  if (S) items = items.filter(x => !x.nhom || (S.ok && x.nhom.includes(S.sel)));
  const head = `<section class="glass w span12">${intro(C('labels','learnerSupportEyebrow','Hỗ trợ học viên'), C('course','support','Hỗ trợ học viên'), C('course','supportIntro','Công cụ, hướng dẫn thực hành và kênh trao đổi với giảng viên.'))}</section>`;
  const cards = items.map(x => {
    const link = x.id === 'consult' ? contact.zaloUrl : '';
    const act = x.url && x.status === 'open' ? `<a class="rs-go" href="${esc(asset(x.url))}">${esc(x.action || t('open'))} ${icon('arrow')}</a>`
      : link ? `<a class="rs-go" href="${esc(asset(link))}" target="_blank" rel="noopener">${esc(C('course','consult','Kết nối Zalo với giảng viên'))} ${icon('arrow')}</a>`
      : x.id === 'consult' ? `<span class="small muted">${esc(t('contactL'))}</span>`
      : lockedAct(c, x.url, x.action);
    return `<article class="glass sp-c"><span class="bento-ic">${icon(x.id === 'consult' ? 'contact' : x.icon === 'image' || x.id === 'prompts' ? 'image' : x.icon === 'book' || x.id === 'tutorials' ? 'book' : 'support')}</span><div><small class="lbl">${esc(x.category || '')}</small><h3>${esc(x.title)}</h3><p>${esc(x.description || '')}</p>${act}</div></article>`;
  }).join('');
  const tkSrc = S ? (TOOLKIT[c.id] || {})[S.sel] : null;
  const tk = tkSrc && S.ok ? `<div id="tcBox" class="span12" data-src="${esc(tkSrc)}"></div>` : '';
  if (S) return `<div class="grid cgrid">${head}${grpBar(S)}${S.ok ? material(c, 'support') : grpGate(c, S, nG)}${items.length ? `<div class="span12 sp-grid">${cards}</div>` : ''}${tk}</div>`;
  return `<div class="grid cgrid">${head}${material(c, 'support')}${items.length ? `<div class="span12 sp-grid">${cards}</div>` : ''}</div>`;
}
/* ---------- Bộ thực chiến: chỉ tải khi học viên đã đăng nhập đúng lớp ---------- */
const TOOLKIT = {'ai-tech': {'thanh-nhac': 'data/thuc-chien/ai-tech.json'}};
const TCL = {vi: {upd: 'Cập nhật', out: 'Đầu ra', chk: 'Kiểm tra', err: 'Lỗi hay gặp', use: 'Dùng khi', call: 'Cách gọi', desc: 'Mô tả skill', body: 'Nội dung skill', copy: 'Chép', copied: 'Đã chép', how: 'Làm cùng AI', tpl: 'Câu lệnh mẫu', note: 'Nhớ', sit: 'Tình huống', pdf: 'Tải bản PDF', load: 'Đang tải bộ thực chiến…', fail: 'Chưa tải được bộ thực chiến, bạn tải lại trang nhé.'},
  en: {upd: 'Updated', out: 'Output', chk: 'Check', err: 'Common mistake', use: 'Use when', call: 'How to call it', desc: 'Skill description', body: 'Skill content', copy: 'Copy', copied: 'Copied', how: 'With AI', tpl: 'Prompt template', note: 'Remember', sit: 'Situation', pdf: 'Download PDF', load: 'Loading the toolkit…', fail: 'The toolkit could not load. Please reload the page.'}};
let TC_N = 0;
const tcCopy = (txt, label) => { const id = 'tcc' + (++TC_N); return `<div class="tc-copy"><div class="tc-cbar"><span>${esc(label || '')}</span><button type="button" class="tc-cbtn" data-copy="${id}">${esc(TCL[locale === 'en' ? 'en' : 'vi'].copy)}</button></div><pre id="${id}">${esc(txt).replace(/(\d) - (\d)/g, '$1&nbsp;-&nbsp;$2')}</pre></div>`; };
const rng = x => esc(x).replace(/(\d) - (\d)/g, '$1&nbsp;-&nbsp;$2');
function tcBlock(b, L) {
  switch (b.loai) {
    case 'doan': return `<p class="tc-txt">${rng(b.x)}</p>`;
    case 'the': return `<div class="tc-cards">${b.muc.map(m => `<div class="tc-card"><b>${rng(m.t)}</b><p>${rng(m.x)}</p></div>`).join('')}</div>`;
    case 'bang': return `${b.tieuDe ? `<h4>${rng(b.tieuDe)}</h4>` : ''}<div class="tc-tbl"><table><thead><tr>${b.cot.map(h => `<th>${rng(h)}</th>`).join('')}</tr></thead><tbody>${b.dong.map(r => `<tr>${r.map((v, i) => `<td data-h="${rng(b.cot[i])}">${rng(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    case 'check': return `${b.tieuDe ? `<h4>${rng(b.tieuDe)}</h4>` : ''}<ul class="tc-check">${b.muc.map(m => `<li>${icon('check')}<span>${rng(m)}</span></li>`).join('')}</ul>`;
    case 'copy': return `<h4>${rng(b.tieuDe)}</h4>${b.ghiChu ? `<p class="tc-txt">${rng(b.ghiChu)}</p>` : ''}${tcCopy(b.x, b.tieuDe)}`;
    case 'skills': return `<div class="tc-skills">${b.muc.map(k => `<details class="tc-sk"><summary><b>${rng(k.ten)}</b><code>/${rng(k.id)}</code></summary><dl><dt>${rng(L.use)}</dt><dd>${rng(k.dung)}</dd><dt>${rng(L.call)}</dt><dd>${rng(k.goi)}</dd></dl>${tcCopy(k.moTa, L.desc)}${tcCopy(k.noiDung, L.body)}</details>`).join('')}</div>`;
    case 'buoc': return `<ol class="tc-steps">${b.muc.map((m, i) => `<li class="tc-step"><span class="tc-moc">${rng(m.moc)}</span><h4><i>${i + 1}</i>${rng(m.t)}</h4><p>${rng(m.x)}</p><p class="tc-out"><b>${rng(L.out)}:</b> ${rng(m.ra)}</p><ul class="tc-check">${m.kt.map(k => `<li>${icon('check')}<span>${rng(k)}</span></li>`).join('')}</ul><p class="tc-err"><b>${rng(L.err)}:</b> ${rng(m.loi)}</p></li>`).join('')}</ol>`;
    case 'case': return `<div class="tc-cases">${b.muc.map(m => `<article class="tc-case"><h4>${rng(m.t)}</h4><p class="tc-sit"><b>${rng(L.sit)}:</b> ${rng(m.tinhHuong)}</p><p class="tc-lbl">${rng(L.how)}</p><ol>${m.lam.map(x => `<li>${rng(x)}</li>`).join('')}</ol>${tcCopy(m.mau, L.tpl)}<p class="tc-err"><b>${rng(L.note)}:</b> ${rng(m.luuY)}</p></article>`).join('')}</div>`;
  }
  return '';
}
async function mountTc() {
  const box = $('#tcBox'); if (!box) return;
  const L = TCL[locale === 'en' ? 'en' : 'vi'];
  box.innerHTML = `<p class="small muted">${esc(L.load)}</p>`;
  try {
    const r = await fetch(new URL(box.dataset.src, document.baseURI), {cache: 'no-cache'}); if (!r.ok) throw 0;
    const d = await r.json();
    box.innerHTML = `<section class="glass w tc"><div class="tc-top"><small class="lbl">${esc(d.nhom)} · ${esc(L.upd)} ${esc(d.capNhat)}</small><h2>${esc(d.tieuDe)}</h2><p>${esc(d.gioiThieu)}</p><p class="tc-warn">${esc(d.luuY)}</p>
      <nav class="tc-nav">${d.phan.map(p => `<a href="#${esc(p.id)}"><i>${esc(p.so)}</i>${esc(p.ten)}</a>`).join('')}${d.pdf ? `<a class="tc-pdf" href="${esc(d.pdf)}" target="_blank" rel="noopener">${esc(L.pdf)} ↗</a>` : ''}</nav></div>
      ${d.phan.map(p => `<section class="tc-p" id="${esc(p.id)}"><div class="tc-h"><span class="tc-n">${esc(p.so)}</span><div><h3>${esc(vnb(p.ten))}</h3><p class="muted">${esc(p.ngan)}</p></div></div><p class="tc-lead">${rng(p.dan)}</p>${p.khoi.map(b => tcBlock(b, L)).join('')}</section>`).join('')}${d.ghiChuAI ? `<p class="tc-ai small muted">${esc(d.ghiChuAI)}</p>` : ''}</section>`;
    if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) setTimeout(() => el.scrollIntoView({block: 'start'}), 60); }
  } catch (_) { box.innerHTML = `<p class="small muted">${esc(L.fail)}</p>`; }
}
function lockedPage(c) {
  const fm = (c.formats || []).map(f => `<li><b>${esc(f.name)}: ${esc(f.duration)}</b><span>${esc(f.audience)}</span></li>`).join('');
  return `<div class="crumb"><a href="${PAGES.home}">${esc(t('nav').home)}</a> / <a href="${PAGES.courses}">${esc(t('nav').courses)}</a> / ${esc(c.shortTitle || c.title)}</div>
 <section class="ch glass ch-lock"><div class="ch-txt"><span class="ch-big" aria-hidden="true">${esc(c.number)}</span><div class="lbl"><span class="status">${icon('lock')} ${esc(t('locked'))}</span>${esc(t('course'))} ${esc(c.number)}</div><h1>${esc(c.title)}</h1>${c.subtitle ? `<p class="ch-lead">${esc(c.subtitle)}</p>` : ''}${c.description ? `<p class="ch-desc">${esc(c.description)}</p>` : ''}${c.audienceLabel ? `<p class="ch-aud">${esc(c.audienceLabel)}</p>` : ''}${fm ? `<ul class="lk-f">${fm}</ul>` : ''}<p class="note">${esc(c.lockedMessage || C('course','lockedMessage','Nội dung hiện đang tạm khóa, liên hệ quản trị viên để mở.'))}</p><div class="row"><a class="btn pri" href="${PAGES.contact}">${esc(t('zalo'))} →</a><a class="btn" href="${PAGES.courses}">← ${esc(t('back'))}</a></div></div>
 <div class="ch-art">${c.coverImage ? `<img src="${esc(asset(c.coverImage))}" alt="" onerror="this.remove()">` : ''}<div class="ch-shade"></div></div></section>`;
}

/* ---------- Giữ cụm từ không ngắt dòng ---------- */
function keepPhrases(root) {
  if (!root) return;
  const common = /(?<![\p{L}\p{N}])(hoặc đào tạo nội bộ doanh nghiệp|hoặc người đi làm|học sinh THPT|học viên trường nghề|chủ đề|cốt lõi|lắng nghe|câu hỏi|diễn đạt|phản hồi|giao tiếp|cuộc họp|kỹ năng|luyện lại|hoàn chỉnh|trọn vẹn|thỏa thuận|phân công|theo dõi|tiến độ|quyết định|dự án|xuyên suốt|đồng đẳng|nhìn lại|hoạt động|làm việc|phòng ban|thực hiện|đơn vị|thuyết trình|đề xuất|đàm phán|tài trợ|hợp tác|quay video|xem lại|mô phỏng|nhiều vòng|trình bày|thứ ba|thương lượng|kiểm tra|lập luận|chẩn đoán|xử lý|vấn đề|ngụy biện|nguồn tin|nội dung|tạo ra|phản biện|dữ liệu|giải quyết|bộ phận|cách học|hiệu quả|kiểm chứng|tư duy|khởi nghiệp|học tập|người dùng|công việc|đổi mới|nội bộ|cải tiến|cơ hội|minh chứng|hoàn thiện|hồ sơ|tìm hiểu|bản thân|phỏng vấn|góp ý|nhân viên|đại diện|thương hiệu|giới thiệu|trực tuyến|chia sẻ|chuyên môn|chiến dịch|kinh tế|mini project|kế hoạch 30 ngày|sinh viên cao đẳng|cao đẳng và đại học|đào tạo nội bộ doanh nghiệp|người đi làm|đào tạo nội bộ|doanh nghiệp|học sinh|sinh viên|thời gian|luyện tập|trung cấp|cao đẳng nghề|cao đẳng|đại học|trường nghề|dự án thật|tình huống|quản lý|kế hoạch|đánh giá|mục tiêu|sản phẩm|bằng chứng|phương án|giảng viên|học viên|tài liệu|công nghệ|thời đại|ứng dụng|chuyên ngành|thực hành|Mức ngắn|Mức chuẩn|Mức mở rộng|\d+ buổi|\d+ ngày|\d+ phút|30 ngày)(?![\p{L}\p{N}])/giu;
  const tidyRE = /([.!?:;])\s+(\S{1,7})\s+(?=\S)/gu;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode: n => n.parentElement?.closest('script,style,select,option,svg,input') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT});
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    let v = n.nodeValue.replace(common, p => p.replaceAll(' ', ' ')).replace(tidyRE, (m, p, x) => `${p} ${x} `);
    if (v.trim().split(/\s+/).length > 5) v = v.replace(/(\S{2,})\s+(\S{1,8}[.!?…]?)(\s*)$/u, '$1 $2$3');
    if (v !== n.nodeValue) n.nodeValue = v;
  }
}

/* ---------- Hiệu ứng ---------- */
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
let io = null, scrollBound = false;
function motion() {
  io?.disconnect();
  const els = $$('#view .glass.w, #view .tl-it, #view .pg, #view .strip, #view .rs, #view .sp-c');
  if (calm() || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  els.forEach((e, i) => { e.classList.add('rv'); e.style.setProperty('--d', `${(i % 4) * 60}ms`); });
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .12, rootMargin: '0px 0px -6% 0px'});
  els.forEach(e => { const r = e.getBoundingClientRect(); if (r.top < innerHeight) e.classList.add('in'); else io.observe(e); });
  if (!scrollBound) { scrollBound = true; addEventListener('scroll', onScroll, {passive: true}); addEventListener('resize', onScroll); }
  onScroll();
}
let ticking = false;
function onScroll() {
  if (ticking) return; ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    const vh = innerHeight;
    $$('.rv:not(.in)').forEach(e => { if (e.getBoundingClientRect().top < vh) e.classList.add('in'); });
    const tl = $('#tl'); if (!tl) return;
    const r = tl.getBoundingClientRect(), mark = vh * .55;
    const p = Math.max(0, Math.min(1, (mark - r.top) / Math.max(1, r.height)));
    tl.style.setProperty('--p', p.toFixed(4));
    $$('.tl-it', tl).forEach(it => { const b = it.getBoundingClientRect(); it.classList.toggle('on', b.top < mark); it.classList.toggle('now', b.top < mark && b.bottom > mark - 40); });
  });
}

/* ---------- Dựng trang ---------- */
function render() {
  const id = document.body.dataset.courseId, sid = document.body.dataset.courseSection || 'overview';
  const c = DB.courses.find(x => x.id === id);
  CUR = c;
  let inner;
  if (!c) inner = `<section class="glass w"><h1>${esc(t('notFound'))}</h1><p><a class="btn" href="${PAGES.courses}">${esc(t('back'))}</a></p></section>`;
  else if (c.status !== 'open' && !access(c).gv) inner = lockedPage(c);
  else {
    const s = SECTIONS.find(x => x.id === sid) || SECTIONS[0];
    store.set(RESUME_KEY, JSON.stringify({courseId: id, section: s.id}));
    const body = s.id === 'syllabus' ? syllabus(c) : s.id === 'slides' ? slides(c) : s.id === 'references' ? references(c) : s.id === 'support' ? support(c) : overview(c);
    inner = `${crumb(c, s)}${c.status !== 'open' ? `<p class="note gv-note">${esc(t('gvView'))}</p>` : ''}${hero(c, s)}${tabs(c, s)}<div class="cmain" data-sec="${s.id}"><div class="print-only"><strong>${esc(c.title)}</strong><p>${esc(secLabel(s))} · ${esc(DB.portal.teacher?.name || DB.portal.owner || '')}</p></div>${body}${pager(c, s)}</div>`;
  }
  if (c) document.title = locale === 'vi' ? viTitle : `${c.title} | Doan Tuan Thanh`;
  document.body.innerHTML = frame(inner);
  keepPhrases($('#view'));
  setupFilters(); motion(); mountGsi(); mountTc();
  const tab = $('.ctabs [aria-current]'), row = $('.ctabs-in'); if (tab && row) row.scrollLeft = tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2;
  if (location.hash) { const tg = document.getElementById(location.hash.slice(1)); if (tg) setTimeout(() => tg.scrollIntoView(), 60); }
}
function setupFilters() {
  const grid = $('#resourceGrid'); if (!grid) return;
  const type = $('#typeFilter'), seg = $('[data-seg="lang"]'), st = $('.rs-count');
  let lang = 'all';
  const upd = () => { let n = 0; $$('.rs', grid).forEach(card => { const ok = (lang === 'all' || card.dataset.lang.split(' / ').includes(lang)) && (type.value === 'all' || card.dataset.type === type.value); card.hidden = !ok; if (ok) { n++; card.classList.add('in'); } }); st.textContent = t('count')(n); };
  seg.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; lang = b.dataset.v; $$('button', seg).forEach(x => x.setAttribute('aria-pressed', String(x === b))); upd(); });
  type.addEventListener('change', upd); upd();
}

document.addEventListener('click', async e => {
  const cb = e.target.closest('[data-copy]');
  if (cb) { const pre = document.getElementById(cb.dataset.copy), txt = pre ? pre.textContent : '', L = TCL[locale === 'en' ? 'en' : 'vi'];
    const done = () => { cb.textContent = L.copied; cb.classList.add('ok'); setTimeout(() => { cb.textContent = L.copy; cb.classList.remove('ok'); }, 1600); };
    try { await navigator.clipboard.writeText(txt); done(); } catch (_) { const r = document.createRange(); r.selectNodeContents(pre); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); try { document.execCommand('copy'); done(); } catch (__) {} }
    return; }
  const gb = e.target.closest('[data-grp]');
  if (gb && CUR) { store.set('td_grp_' + CUR.id, gb.dataset.grp); const y = scrollY; render(); scrollTo(0, y); return; }
  const tl = e.target.closest('a[data-tc]');
  if (tl) { const el = document.getElementById(tl.dataset.tc); if (el) { e.preventDefault(); el.scrollIntoView({behavior: 'smooth', block: 'start'}); history.replaceState(null, '', '#' + tl.dataset.tc); } return; }
  if (e.target.closest('[data-signout]')) { ACC = null; store.del ? store.del(ACC_KEY) : localStorage.removeItem(ACC_KEY); try { google.accounts.id.disableAutoSelect(); } catch (_) {} const y = scrollY; render(); scrollTo(0, y); return; }
  if (e.target.closest('[data-print]')) { window.print(); return; }
  if (e.target.closest('#themet')) { const L = !isLight(); if (L) document.documentElement.dataset.theme = 'light'; else delete document.documentElement.dataset.theme; store.set('thanh-theme', L ? 'light' : 'dark'); const b = $('#themet'); if (b) b.outerHTML = themeBtn(); return; }
  const lb = e.target.closest('#lang');
  if (lb) { lb.disabled = true; try { await selectLocale(locale === 'vi' ? 'en' : 'vi'); store.set(LANG_KEY, locale); const y = scrollY; render(); scrollTo(0, y); } catch (_) { lb.disabled = false; } }
});
document.addEventListener('change', e => {
  const ck = e.target.closest('[data-step]'); if (!ck) return;
  const id = document.body.dataset.courseId, all = $$('[data-step]');
  const done = all.filter(x => x.checked).map(x => x.dataset.step);
  if (!store.set(PROGRESS_KEY + id, JSON.stringify(done))) { ck.checked = !ck.checked; $('.lp-st').textContent = t('pathSave'); return; }
  ck.closest('li').classList.toggle('is-done', ck.checked);
  $('.lp-st').textContent = t('pathDone')(done.length, all.length);
  const bar = $('.lp-bar i'); if (bar) bar.style.width = `${Math.round(done.length / all.length * 100)}%`;
});
document.addEventListener('keydown', e => { if (e.target.id === 'q' && e.key === 'Enter') { try { sessionStorage.setItem('thanh-q', e.target.value.trim()); } catch (_) {} location.href = PAGES.courses; } });

/* Ẩn thanh trên khi cuộn xuống trên điện thoại, hiện lại khi cuộn lên */
let lastY = 0;
addEventListener('scroll', () => { const y = scrollY, d = y - lastY; if (Math.abs(d) < 6) return; document.body.classList.toggle('top-hide', d > 0 && y > 140 && innerWidth <= 820); lastY = y; }, {passive: true});

async function init() {
  viTitle = document.title;
  try {
    const r = await fetch(new URL('data/courses.json', document.baseURI), {cache: 'no-cache'});
    if (!r.ok) throw new Error('data');
    [VI] = await Promise.all([r.json(), loadRoster()]); DB = VI;
    if (!Array.isArray(DB.courses)) throw new Error('schema');
    if (store.get(LANG_KEY) === 'en') { try { await selectLocale('en'); } catch (_) {} }
    render();
  } catch (err) {
    console.error(err);
    const m = $('#courseContent') || $('main');
    if (m) m.insertAdjacentHTML('afterbegin', `<p style="padding:16px 20px;font:15px Roboto,system-ui,sans-serif"><b>${esc(t('loadErr'))}</b>. ${esc(t('loadErrP'))}</p>`);
  }
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
}

/* Trợ lý hỏi đáp */
(()=>{const s=document.createElement("script");s.src=new URL("assets/js/chat.js?v=20261215",document.baseURI).href;s.defer=true;document.head.append(s)})();
