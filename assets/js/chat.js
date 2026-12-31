/* Trợ lý tự động của cổng học tập THANH ĐOÀN
   Không dùng API: hiểu câu hỏi bằng so khớp từ khóa (có dấu, không dấu, viết tắt),
   đọc dữ liệu môn học và lịch lớp ngay trên web, khi không chắc thì chuyển sang giảng viên. */
(() => {
if (window.__tdChat) return; window.__tdChat = 1;
const V = '20261215';
const BASE = document.baseURI;
const url = p => new URL(p, BASE).href;
/* Ghi lại câu hỏi chưa trả lời được qua Google Form (điền mã entry sau khi Form xuất bản) */
const LOG = {url: 'https://docs.google.com/forms/d/e/1FAIpQLSeHIFWdLnuhRn8WYo7iiANVeSY6wnWP7xJMAOSrzjMDO4isBw/formResponse', q: 'entry.2038568937', page: 'entry.333365862', lang: 'entry.1804413156'};

const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = url('assets/css/chat.css?v=' + V); document.head.append(css);

const lang = () => (document.documentElement.lang || 'vi').toLowerCase().startsWith('en') ? 'en' : 'vi';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T = {
 vi: {name: 'Trợ lý THANH ĐOÀN', sub: 'Trả lời tự động, mọi lúc', open: 'Mở trợ lý hỏi đáp', close: 'Đóng', ph: 'Nhập câu hỏi của bạn', send: 'Gửi',
  hi: 'Chào bạn, mình là trợ lý tự động của cổng học tập. Mình trả lời về môn học, lịch lớp, cách nộp bài, học riêng cùng giảng viên, và cả kiến thức về AI, kỹ năng mềm, marketing, bền vững. Bạn chọn một chủ đề hoặc gõ câu hỏi nhé.',
  chips: ['Các môn học', 'Lịch học', 'Cách nộp bài', 'Cách viết prompt', 'Greenwashing là gì', 'Liên hệ thầy'],
  teaser: 'Cần hỏi gì? Mình trả lời ngay', reset: 'Bắt đầu lại',
  maybe: 'Mình chưa chắc bạn hỏi ý nào. Có phải một trong các câu này không?',
  none: 'Câu này mình chưa trả lời chắc chắn được. Bạn liên hệ trực tiếp thầy Thanh để được giải đáp nhé.',
  logged: 'Mình đã ghi lại câu hỏi để bổ sung câu trả lời sau.',
  zalo: 'Nhắn Zalo', call: 'Gọi', hours: g => `Giờ liên hệ: ${g}`, after: 'Hiện đã ngoài giờ, bạn cứ nhắn Zalo, thầy trả lời sớm nhất có thể.',
  contact: 'Bạn liên hệ thầy Thanh qua:', mail: 'Email',
  courses: 'Hiện có các môn sau, bạn bấm vào môn để xem nhanh:', lockedTag: 'tạm khóa',
  wd: ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'], buoi: 'Buổi', room: 'phòng', size: 'sĩ số',
  today: 'Hôm nay', tomorrow: 'Ngày mai', noClassDay: d => `${d} lớp không có buổi học.`, nextS: 'Buổi gần nhất:', allDone: 'Lớp đã học xong tất cả các buổi.',
  pickClass: 'Ngành Thanh nhạc có các lớp sau, bạn chọn lớp của mình:', schedLock: 'Lịch dạy các lớp đang tạm khóa để điều chỉnh. Giảng viên sẽ cập nhật lại khi có lịch mới. Cần gấp, bạn liên hệ trực tiếp giảng viên.', classActs: ['Xem lịch trên trang Lớp học', 'Mở bài giảng của ngành', 'Nộp bài'],
  cActs: ['Tổng quan môn', 'Xem đề cương', 'Bài giảng', 'Tài liệu tham khảo'],
  locked: t => `Môn ${t} đang tạm khóa: đã có ý tưởng và đề cương sơ bộ, đang được hoàn thiện.`,
  dur: (t, d) => `Môn ${t} có thời lượng ${d}.`, aud: t => `Môn ${t} dành cho:`, con: t => `Môn ${t} giúp bạn:`,
  mat: 'Bài giảng chỉ mở cho học viên đã đăng ký bằng tài khoản Google, xem trực tuyến, không tải về.', refs: n => `Tài liệu tham khảo công khai: ${n} tài liệu, xem tự do.`,
  fmt: (t, f) => `Môn ${t} học theo hình thức: ${f}. Lớp của trường học trực tiếp; nếu học riêng thì có thể online.`,
  reg: 'Môn này thường được tổ chức qua nhà trường hoặc doanh nghiệp. Cá nhân muốn học riêng thì nhắn thầy: nhóm tối đa 3 người, online hoặc trực tiếp.',
  kMon: 'Môn học', kBlog: 'Bài viết', kGv: 'Giảng viên', kLop: 'Lớp học', kTl: 'Tài liệu', kKnow: 'Kiến thức', readMore: 'Xem trang gốc', src: 'Nguồn',
  sug: 'Bạn có thể hỏi tiếp:', sugQ: ['Học mấy buổi?', 'Dành cho ai?', 'Học những gì?', 'Đăng ký thế nào?']},
 en: {name: 'THANH ĐOÀN Assistant', sub: 'Automatic answers, any time', open: 'Open the help assistant', close: 'Close', ph: 'Type your question', send: 'Send',
  hi: 'Hi, I am the automatic assistant of this learning portal. I can quickly help with courses, class schedules, submissions and private lessons. Pick a topic or type a question.',
  chips: ['All courses', 'Class schedule', 'How to submit', 'Private lessons', 'Fees', 'Contact the lecturer'],
  teaser: 'Any questions? Ask me', reset: 'Start over',
  maybe: 'I am not sure which one you mean. Is it one of these?',
  none: 'I cannot answer this one reliably. Please contact Mr Thanh directly.',
  logged: 'I have noted your question so the answer can be added later.',
  zalo: 'Zalo', call: 'Call', hours: g => `Contact hours: ${g}`, after: 'It is outside contact hours now. Leave a Zalo message and he will reply as soon as he can.',
  contact: 'You can reach Mr Thanh by:', mail: 'Email',
  courses: 'These are the courses. Tap one for a quick overview:', lockedTag: 'locked',
  wd: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], buoi: 'Session', room: 'room', size: 'class size',
  today: 'Today', tomorrow: 'Tomorrow', noClassDay: d => `${d} the class has no session.`, nextS: 'Next session:', allDone: 'The class has finished all its sessions.',
  pickClass: 'The Vocal Performance major has these classes. Pick yours:', schedLock: 'Class schedules are on hold while they are being adjusted. The lecturer will post them again once they are confirmed. If it is urgent, contact the lecturer directly.', classActs: ['See it on the Classroom page', 'Open your major\'s lectures', 'Submit work'],
  cActs: ['Course overview', 'Syllabus', 'Lectures', 'References'],
  locked: t => `${t} is locked for now: it has a draft outline and is still being prepared.`,
  dur: (t, d) => `${t} runs for ${d}.`, aud: t => `${t} is for:`, con: t => `${t} helps you:`,
  mat: 'Lectures open only to registered learners with their Google account, view only.', refs: n => `Public references: ${n} items, free to read.`,
  fmt: (t, f) => `${t} format: ${f}. School classes are in person; private lessons can be online.`,
  reg: 'This course is usually run through schools or companies. For private lessons, message the lecturer: groups of up to 3, online or in person.',
  kMon: 'Course', kBlog: 'Blog', kGv: 'Lecturer', kLop: 'Classroom', kTl: 'Reading', kKnow: 'Knowledge', readMore: 'Open the page', src: 'Source',
  sug: 'You can also ask:', sugQ: ['How many sessions?', 'Who is it for?', 'What will I learn?', 'How do I sign up?']}
};
const t = k => T[lang()][k];

/* ---------- Xử lý tiếng Việt ---------- */
const strip = s => String(s || '').toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9: ]+/g, ' ').replace(/\s+/g, ' ').trim();
const ABBR = {k: 'khong', ko: 'khong', kh: 'khong', hk: 'khong', hong: 'khong', khg: 'khong', dc: 'duoc', duoc: 'duoc', ntn: 'nhu the nao', bn: 'bao nhieu', bnh: 'bao nhieu', sv: 'sinh vien', gv: 'giang vien',
  j: 'gi', z: 'vay', r: 'roi', vs: 'voi', zl: 'zalo', sdt: 'so dien thoai', dt: 'dien thoai', tg: 'thoi gian', hp: 'hoc phi', ad: 'thay', mik: 'minh', mn: 'moi nguoi', ptt: 'phong', lh: 'lien he', thx: 'thanks', ty: 'thanks', pls: 'please', tl: 'tai lieu'};
const STOP = new Set('a ah oi nhe nha nhi voi cho em minh toi la cua va thi ma co duoc khong vay roi di ha a the ah kia nay do ak u uh co anh chi xin hoi cau muon can biet the i you we the is are do does can to of and or my me please on in at it this that what s'.split(' '));
const CANON = [
  [/\b(hoc phi|chi phi hoc|bao nhieu tien|gia tien|gia ca|phi hoc|gia khoa|gia mon|gia lop|gia hoc|fee|fees|price|cost|tuition)\b|\bgia\b(?! (vang|xang|dien|nha|dat|tri|tang|giam|tot|re|usd|do|vai))/, 'hocphi'],
  [/\b(nop bai|upload|gui bai|nop file|submit|submission)\b/, 'nopbai'],
  [/\b(bai giang|slide|slides|lecture|lectures)\b/, 'baigiang'],
  [/\b(lien he|so dien thoai|dien thoai|zalo|email|goi dien|contact|phone)\b/, 'lienhe'],
  [/\b(hoc rieng|kem 1 1|1 kem 1|1:1|private|one to one|day kem)\b/, 'hocrieng'],
  [/\b(lich hoc|lich lop|thoi khoa bieu|schedule)\b/, 'lichhoc'],
  [/\b(dang nhap|login|sign in)\b/, 'dangnhap'],
  [/\b(de thi|dap an|ngan hang cau hoi|exam)\b/, 'dethi']
];
function toks(s) {
  let n = ' ' + strip(s) + ' ';
  n = n.split(' ').map(w => ABBR[w] || w).join(' ');
  const out = new Set();
  CANON.forEach(([re, tk]) => { if (re.test(n)) out.add(tk); });
  const w = n.split(' ').filter(x => x && !STOP.has(x));
  w.forEach(x => out.add(x));
  for (let i = 0; i < w.length - 1; i++) out.add(w[i] + '_' + w[i + 1]);
  return out;
}
const ed1 = (a, b) => { if (Math.abs(a.length - b.length) > 1) return false; let i = 0, j = 0, d = 0; while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++d > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } } return d + (a.length - i) + (b.length - j) <= 1; };

/* ---------- Dữ liệu ---------- */
let KB = null, IDX = null, IDF = null;
const ctx = {course: null, intent: null, cls: null};
async function load() {
  if (KB) return KB;
  const get = p => fetch(url(p), {cache: 'no-cache'}).then(r => r.ok ? r.json() : null).catch(() => null);
  const [bot, vi, en, lop, kb, know] = await Promise.all([get('data/chatbot.json'), get('data/courses.json'), get('data/courses.en.json'), get('data/lop-hoc.json'), get('data/chat-kb.json'), get('data/chat-know.json')]);
  KB = {bot: bot || {faq: []}, vi, en, lop: lop || {nganh: []}, kb: kb?.d || [], know: know?.d || []};
  return KB;
}
function buildIndex() {
  const L = lang();
  IDX = [];
  KB.bot.faq.forEach(f => {
    const qs = (L === 'en' ? [...(f.en?.q || []), ...f.q] : [...f.q, ...(f.en?.q || [])]);
    qs.forEach(q => IDX.push({f, set: toks(q), label: q}));
  });
  /* Kho kiến thức mở rộng: câu hỏi mẫu được so khớp như kho câu hỏi thường gặp */
  if (L !== 'en') (KB.know || []).forEach(k => { const f = {id: k.id, a: k.a, src: k.src, know: true, t: k.t, q: k.q}; k.q.forEach(q => IDX.push({f, set: toks(q), label: q})); });
  const df = {}; IDX.forEach(e => e.set.forEach(x => df[x] = (df[x] || 0) + 1));
  IDF = x => Math.log(1 + IDX.length / (df[x] || 0.5));
  IDX.lang = L;
}
function rank(text) {
  if (!IDX || IDX.lang !== lang()) buildIndex();
  const q = toks(text); if (!q.size) return [];
  const qw = [...q].reduce((s, x) => s + IDF(x), 0);
  const best = new Map();
  IDX.forEach(e => {
    let m = 0;
    q.forEach(x => {
      if (e.set.has(x)) m += IDF(x);
      else if (x.length >= 4 && !x.includes('_')) { for (const y of e.set) if (y.length >= 4 && !y.includes('_') && ed1(x, y)) { m += IDF(x) * 0.7; break; } }
    });
    if (!m) return;
    const ew = [...e.set].reduce((s, x) => s + IDF(x), 0);
    const sc = 0.65 * (m / qw) + 0.35 * (m / ew);
    const cur = best.get(e.f.id);
    if (!cur || sc > cur.sc) best.set(e.f.id, {f: e.f, sc, label: e.label});
  });
  return [...best.values()].sort((a, b) => b.sc - a.sc);
}


/* ---------- Tìm trong toàn bộ nội dung web (BM25) ---------- */
const SYN = [[/\b(tri tue nhan tao|artificial intelligence|chatgpt|gemini|claude|copilot)\b/g, 'ai'], [/\b(trinh bay|noi truoc dam dong|public speaking)\b/g, 'thuyet trinh'], [/\b(lam viec nhom|teamwork|team work)\b/g, 'nhom'],
  [/\b(tu duy phan bien|critical thinking)\b/g, 'phan bien'], [/\b(xin viec|tuyen dung|ung tuyen|job)\b/g, 'nghe nghiep viec lam'], [/\b(ben vung|sustainability|sustainable)\b/g, 'ben vung'], [/\b(green|xanh hoa)\b/g, 'xanh'],
  [/\b(prompt|cau lenh|yeu cau cho ai)\b/g, 'prompt'], [/\b(branding|brand)\b/g, 'thuong hieu'], [/\b(portfolio|ho so nang luc)\b/g, 'portfolio'], [/\b(dam phan|negotiation|thuong luong)\b/g, 'dam phan'],
  [/\b(khoi nghiep|startup|start up)\b/g, 'khoi nghiep'], [/\b(cv|so yeu ly lich|resume)\b/g, 'cv'], [/\b(ban quyen|copyright)\b/g, 'ban quyen'], [/\b(kiem chung|fact check|xac minh)\b/g, 'kiem chung'],
  [/\b(phong van|interview)\b/g, 'phong van'], [/\b(danh gia|cham diem|assessment|rubric)\b/g, 'danh gia'], [/\b(tai lieu tham khao|references|sach)\b/g, 'tai lieu'], [/\b(dau ra|outcomes|ket qua can dat)\b/g, 'ket qua']];
function dtoks(s) {
  let n = ' ' + (' ' + strip(s) + ' ').split(' ').map(w => ABBR[w] || w).join(' ') + ' ';
  SYN.forEach(([re, r]) => { n = n.replace(re, ' ' + r + ' '); });
  const w = n.split(' ').filter(x => x && !STOP.has(x) && !DSTOP.has(x) && x.length > 1);
  const out = [...w]; for (let i = 0; i < w.length - 1; i++) out.push(w[i] + '_' + w[i + 1]);
  return out;
}
const DSTOP = new Set('da chua dang se cung nhu nao gi lam de dung cach nhung cac mot nhieu hon rat khi neu vi nen tai trong ra vao bang theo tu den sau truoc moi tung sao bi bao gio luc hay hoac tot nhat phai can tim hieu hom nay gium giup duoc ve how why when which who where about tell know use using best way get make'.split(' '));
let DOC = null;
function buildDocs() {
  const L = lang(); DOC = {L, d: [], df: {}, avg: 0};
  const add = (o, title, body) => { const tt = dtoks(title), bb = dtoks(body), tf = {}; tt.forEach(x => tf[x] = (tf[x] || 0) + 2.2); bb.forEach(x => tf[x] = (tf[x] || 0) + 1);
    o.tf = tf; o.len = tt.length * 2 + bb.length; Object.keys(tf).forEach(x => DOC.df[x] = (DOC.df[x] || 0) + 1); DOC.d.push(o); };
  (KB.kb || []).forEach(p => { if (p.l === L || (L === 'en' && !p.l)) add({k: p.k, t: p.t, x: p.x, u: p.u}, p.t, p.x); });
  if (L !== 'en') (KB.know || []).forEach(k => add({k: 'know', t: k.q[0], x: k.a, src: k.src, id: k.id}, k.q.join(' '), k.a));
  DOC.avg = DOC.d.reduce((s, o) => s + o.len, 0) / (DOC.d.length || 1);
}
function search(text, n = 4) {
  if (!DOC || DOC.L !== lang()) buildDocs();
  const q = [...new Set(dtoks(text))]; if (!q.length) return [];
  const N = DOC.d.length, idf = x => Math.log(1 + (N - (DOC.df[x] || 0) + 0.5) / ((DOC.df[x] || 0) + 0.5));
  const uni = q.filter(x => !x.includes('_')), wq = uni.reduce((s, x) => s + idf(x), 0) || 1;
  const res = [];
  DOC.d.forEach(o => {
    let sc = 0, cov = 0;
    q.forEach(x => { const f = o.tf[x]; if (!f) return; sc += idf(x) * (f * 2.2) / (f + 1.2 * (0.25 + 0.75 * o.len / DOC.avg)) * (x.includes('_') ? 1.4 : 1); if (!x.includes('_')) cov += idf(x); });
    if (!sc) return;
    let c = cov / wq; const bg = q.filter(x => x.includes('_'));
    if (bg.length && uni.length <= 3 && !bg.some(x => o.tf[x])) c *= 0.5;
    if (uni.length === 1 && uni[0].length <= 4 && (o.tf[uni[0]] || 0) < 2.2) c *= 0.5;
    res.push({o, sc, cov: c});
  });
  return res.sort((a, b) => b.sc - a.sc).slice(0, n);
}
function snippet(x, text) {
  const q = new Set(dtoks(text).filter(w => !w.includes('_')));
  const ss = (x.match(/[^.!?]+[.!?]*\s*/g) || [x]).map(z => z.trim()).filter(Boolean);
  if (ss.length <= 2) return x.length > 420 ? x.slice(0, 400).replace(/\s\S*$/, '') + '…' : x;
  let bi = 0, bs = -1; ss.forEach((s, i) => { const h = new Set(dtoks(s).filter(w => q.has(w))).size - (s.length < 40 ? 0.5 : 0); if (h > bs) { bs = h; bi = i; } });
  let out = ss[bi]; if (out.length < 200 && ss[bi + 1]) out += ' ' + ss[bi + 1];
  return out.length > 420 ? out.slice(0, 400).replace(/\s\S*$/, '') + '…' : out;
}
const kindLabel = k => ({mon: t('kMon'), blog: t('kBlog'), gv: t('kGv'), lop: t('kLop'), tl: t('kTl'), know: t('kKnow')}[k] || '');
function docAnswer(R, text) {
  const top = R[0].o;
  if (top.k === 'know') { const f = (KB.know || []).find(k => k.id === top.id); return knowAnswer(f, R); }
  const parts = top.t.split(' | '), title = parts.pop(), path = [kindLabel(top.k), ...parts.filter(x => x !== 'Blog')].filter(Boolean).join(' · ');
  const out = {text: (path ? path + '\n' : '') + title + ': ' + snippet(top.x, text), acts: top.u ? [[t('readMore'), top.u]] : []};
  const more = R.slice(1).filter(r => r.sc >= R[0].sc * 0.55 && r.o.t !== top.t).slice(0, 2).map(r => r.o.k === 'know' ? cap(r.o.t) : r.o.t.split(' | ').slice(-1)[0]);
  if (more.length) out.chips = more;
  return out;
}
function knowAnswer(k, R) {
  const src = k.src || '', m = src.match(/môn (\d\d)/), out = {text: k.a};
  if (m) { const c = courses().find(x => x.number === m[1]); if (c) out.acts = [[(lang() === 'en' ? 'Course ' : 'Xem môn ') + m[1] + ': ' + clean(c.shortTitle || c.title), `mon-hoc/${c.id}/`]]; }
  else if (src && !/^(Tổng hợp|Hồ sơ)/.test(src)) out.text += '\n' + t('src') + ': ' + src;
  const more = (R || []).slice(1).filter(r => r.o.k === 'know' && r.o.id !== k.id && r.sc >= R[0].sc * 0.6).slice(0, 2).map(r => cap(r.o.t));
  if (more.length) out.chips = more;
  return out;
}
/* Bước 2 (sau này): nối AI qua một Apps Script riêng. Để trống thì bot chỉ dùng tìm kiếm. */
const AI = {url: '', timeout: 9000};
async function aiAnswer(q, R) {
  if (!AI.url) return null;
  try {
    const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), AI.timeout);
    const r = await fetch(AI.url, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify({q, lang: lang(), ctx: R.slice(0, 4).map(r => ({t: r.o.t, x: r.o.x.slice(0, 900), u: r.o.u || ''}))}), signal: ctl.signal});
    clearTimeout(tm); const j = await r.json(); return j && j.a ? {text: j.a, acts: j.u ? [[t('readMore'), j.u]] : []} : null;
  } catch (_) { return null; }
}

/* ---------- Môn học ---------- */
const ALIAS = {
  'ai-tech': ['mon ai', 'khoa ai', 'lop ai', 'hoc ai', 'ung dung ai', 'ung dung cong nghe', 'tri tue nhan tao', 'thoi dai ai', 'artificial intelligence', 'ai course'],
  'advanced-communication': ['giao tiep', 'communication'],
  'teamwork': ['lam viec nhom', 'teamwork', 'team work'],
  'presentation-negotiation': ['thuyet trinh', 'dam phan', 'presentation', 'negotiation'],
  'critical-thinking': ['phan bien', 'xu ly van de', 'critical thinking', 'problem solving'],
  'effective-learning-entrepreneurship': ['hoc tap hieu qua', 'khoi nghiep', 'doi moi sang tao', 'entrepreneurship', 'effective learning'],
  'marketing-ban-than': ['marketing ban than', 'dinh huong nghe nghiep', 'personal branding', 'personal marketing'],
  'marketing-sang-tao': ['marketing sang tao', 'nguoi lam sang tao', 'creative marketing', 'marketing cho nguoi lam sang tao'],
  'marketing-xanh': ['marketing xanh', 'truyen thong ben vung', 'green marketing'],
  'quan-ly-thoi-gian': ['quan ly thoi gian', 'to chuc cong viec', 'sap xep thoi gian', 'lap ke hoach', 'tri hoan', 'time management', 'organising work', 'organizing work'],
  'lang-nghe-thau-hieu': ['lang nghe', 'thau hieu', 'nghe hieu', 'lang nghe tich cuc', 'tiep nhan gop y', 'listening', 'active listening']
};
const INTENT = [
  ['dur', /\b(may buoi|bao lau|bao nhieu buoi|thoi luong|keo dai|may ngay|bao nhieu ngay|how long|how many sessions|duration|sessions)\b/],
  ['aud', /\b(danh cho ai|doi tuong|ai hoc|ai nen hoc|phu hop voi ai|for whom|who is it for|audience)\b/],
  ['con', /\b(hoc gi|hoc nhung gi|noi dung|de cuong|muc tieu|gioi thieu|what will i learn|what do i learn|syllabus|content|outline)\b/],
  ['mat', /\b(bai giang|slide|tai lieu|reference|references|lecture|lectures|material|materials)\b/],
  ['fmt', /\b(online|truc tiep|truc tuyen|hinh thuc|format|in person)\b/],
  ['reg', /\b(dang ky|tham gia|hoc o dau|sign up|enrol|enroll|register|join)\b/]
];
function courses() {
  const vi = KB.vi?.courses || [];
  if (lang() !== 'en' || !KB.en) return vi;
  const E = KB.en.courses || {};
  return vi.map(c => {
    const e = Array.isArray(E) ? E.find(x => x.id === c.id) : E[c.id];
    if (!e) return c;
    const m = {...c, ...e};
    if (c.syllabus || e.syllabus) m.syllabus = {...(c.syllabus || {}), ...(e.syllabus || {})};
    if (Array.isArray(c.formats) && Array.isArray(e.formats)) m.formats = c.formats.map(f => ({...f, ...(e.formats.find(x => x.id === f.id) || {})}));
    return m;
  });
}
function findCourse(n) {
  const m = n.match(/\b(?:mon|course|khoa)\s*(?:so\s*)?0?([1-9]|1[0-9])\b/);
  const C = courses();
  if (m) { const c = C.find(x => +x.number === +m[1]); if (c) return c; }
  let hit = null, len = 0;
  for (const [id, al] of Object.entries(ALIAS)) for (const a of al) if ((' ' + n + ' ').includes(' ' + a + ' ') && a.length > len) { hit = id; len = a.length; }
  return hit ? C.find(x => x.id === hit) : null;
}
const clean = s => String(s || '').replace(/\s*\n\s*/g, ' ').trim();
const firstSentence = s => { s = clean(s); const i = s.search(/[.!?](\s|$)/); return i > 0 ? s.slice(0, i + 1) : s; };
function courseAnswer(c, intent) {
  const L = lang(), tt = clean(c.title), base = `mon-hoc/${c.id}/`;
  const acts = [[t('cActs')[0], base]];
  if (c.status !== 'open') return {text: t('locked')(tt) + '\n\n' + clean(c.description), acts: [[t('cActs')[0], base], ...contactActs()]};
  let text;
  if (intent === 'dur') {
    text = t('dur')(tt, clean(c.duration));
    if (c.formats?.length) text += '\n' + c.formats.map(f => `• ${f.name}: ${f.duration}`).join('\n');
    else if (c.sessionPlanNote) text += '\n' + clean(c.sessionPlanNote);
    acts.push([t('cActs')[1], base + 'de-cuong.html']);
  } else if (intent === 'aud') {
    text = t('aud')(tt) + '\n' + (c.formats?.length ? c.formats.map(f => `• ${f.name}: ${f.audience}`).join('\n') : '• ' + clean(c.audienceLabel));
    acts.push([t('cActs')[1], base + 'de-cuong.html']);
  } else if (intent === 'con') {
    const ob = (c.syllabus?.objectives || []).slice(0, 4).map(x => '• ' + clean(typeof x === 'object' ? x.text : x));
    text = (ob.length ? t('con')(tt) + '\n' + ob.join('\n') : firstSentence(c.description));
    acts.push([t('cActs')[1], base + 'de-cuong.html']);
  } else if (intent === 'mat') {
    text = t('mat') + (c.references?.length ? '\n' + t('refs')(c.references.length) : '');
    acts.push([t('cActs')[2], base + 'bai-giang.html'], [t('cActs')[3], base + 'tai-lieu.html']);
  } else if (intent === 'fmt') {
    text = t('fmt')(tt, clean(c.format));
  } else if (intent === 'reg') {
    text = t('reg'); acts.push(...contactActs());
  } else {
    text = `${tt}\n${firstSentence(c.description)}\n• ${clean(c.duration)}\n• ${clean(c.audienceLabel)}`;
    acts.push([t('cActs')[1], base + 'de-cuong.html']);
  }
  return {text, acts, chips: intent ? null : t('sugQ')};
}

/* ---------- Lớp học ---------- */
const VN = () => new Date(Date.now() + (new Date().getTimezoneOffset() + 420) * 60000);
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dLabel = s => { const x = new Date(s + 'T12:00:00+07:00'); const [y, m, d] = s.split('-'); return `${t('wd')[x.getUTCDay()]}, ${d}/${m}/${y}`; };
function findClass(n) {
  const m = n.match(/\bk\s?(\d{2})\s?([a-z])\b/);
  if (!m) return null;
  const code = ('K' + m[1] + m[2]).toUpperCase();
  for (const g of KB.lop.nganh || []) { if (g.khoa) continue; const l = (g.lop || []).find(x => x.ma.toUpperCase() === code || x.ma.toUpperCase().startsWith(code + '-')); if (l) return {g, l}; }
  return null;
}
function classAnswer({g, l}, n) {
  const en = lang() === 'en', nv = (en && g.nhiemVuEn) || g.nhiemVu || [];
  const rows = l.buoi.map((b, i) => `• ${t('buoi')} ${i + 1}: ${dLabel(b.ngay)} | ${b.gio}${nv[i] ? ' | ' + nv[i] : ''}`);
  let head = `${l.ten} | ${t('room')} ${l.phong} | ${t('size')} ${l.siSo}`;
  const now = VN(), today = ymd(now), tm = ymd(new Date(now.getTime() + 864e5));
  const want = /\b(hom nay|today)\b/.test(n) ? today : /\b(ngay mai|mai|tomorrow)\b/.test(n) ? tm : null;
  if (want) {
    const lbl = want === today ? t('today') : t('tomorrow');
    const idx = l.buoi.map((b, i) => b.ngay === want ? i : -1).filter(i => i >= 0);
    if (idx.length) head += '\n' + lbl + ':\n' + idx.map(i => rows[i]).join('\n');
    else {
      const nx = l.buoi.findIndex(b => b.ngay > want);
      head += '\n' + t('noClassDay')(lbl) + (nx >= 0 ? '\n' + t('nextS') + '\n' + rows[nx] : '\n' + t('allDone'));
    }
  } else head += '\n' + rows.join('\n');
  const acts = [[t('classActs')[0], 'lop-hoc.html?lop=' + encodeURIComponent(l.ma)]];
  if (g.hocLieu) acts.push([t('classActs')[1], g.hocLieu]);
  acts.push([t('classActs')[2], 'lop/?l=' + encodeURIComponent(l.ma)]);
  return {text: head, acts};
}

/* ---------- Liên hệ ---------- */
const LH = () => KB?.bot?.lienHe || {phone: '0986164209', phoneText: '0986 164 209', zalo: 'https://zalo.me/0986164209', gio: '9:00 - 17:00', email: ''};
const contactActs = () => [[t('zalo'), LH().zalo], [t('call') + ' ' + LH().phoneText, 'tel:' + LH().phone]];
const inHours = () => { const n = VN(), h = n.getHours() + n.getMinutes() / 60; return h >= 9 && h < 17; };
function contactBlock(lead) {
  return {text: (lead ? lead + '\n' : '') + t('hours')(LH().gio) + (inHours() ? '' : '\n' + t('after')), acts: contactActs(), contact: true};
}

/* ---------- Trả lời ---------- */
function faqAnswer(f, R) {
  if (f.know) return knowAnswer(f, null);
  const en = lang() === 'en' && f.en;
  let a = en ? f.en.a : f.a, acts = (en && f.en.act) || f.act || [];
  acts = acts.map(([l, h]) => [l, h === '@ZALO' ? LH().zalo : h]);
  if (a === '@COURSES') {
    const C = courses();
    return {text: t('courses'), chips: C.map(c => `${t('buoi') === 'Session' ? 'Course' : 'Môn'} ${c.number}: ${clean(c.shortTitle || c.title)}${c.status !== 'open' ? ' (' + t('lockedTag') + ')' : ''}`), acts};
  }
  if (a === '@CONTACT') return contactBlock(t('contact') + (LH().email ? `\n${t('mail')}: ${LH().email}` : ''));
  const out = {text: a, acts};
  if (f.handoff) { out.text += '\n' + t('hours')(LH().gio); if (!acts.some(x => x[1].startsWith('tel:'))) out.acts = [...acts, [t('call') + ' ' + LH().phoneText, 'tel:' + LH().phone]]; }
  return out;
}
let logged = 0;
function log(q) {
  if (!LOG.url || logged >= 5) return false;
  logged++;
  const b = new URLSearchParams(); b.append(LOG.q, q.slice(0, 500)); if (LOG.page) b.append(LOG.page, location.pathname); if (LOG.lang) b.append(LOG.lang, lang());
  fetch(LOG.url, {method: 'POST', mode: 'no-cors', body: b}).catch(() => {});
  return true;
}
function answer(text) {
  const n = ' ' + (' ' + strip(text) + ' ').split(' ').map(w => ABBR[w] || w).join(' ').replace(/\s+/g, ' ').trim() + ' ';
  const R = rank(text), top = R[0];
  /* Một số chủ đề luôn ưu tiên trả lời theo kho câu hỏi, dù câu có nhắc tên môn */
  const PRI = [[/\b(hocphi)\b/, 'hoc-phi'], [/\b(diem cua|may diem|xem diem|phuc khao|khieu nai|sua diem|diem thap|my score|grade appeal)\b/, 'nhay-cam-diem'], [/\b(dethi|de thi|dap an|exam)\b/, 'nhay-cam-thi'],
    [/\b(chung chi|chung nhan|certificate)\b/, 'chung-nhan'], [/\b(hocrieng)\b/, 'hoc-rieng'], [/\b(tru diem|dung ai lam|chep ai|lam ho|is ai cheating|can i use ai)\b/, 'ai-dao-van']];
  const qn = n + [...toks(text)].join(' ');
  const pri = PRI.find(([re]) => re.test(' ' + qn + ' '));
  if (pri) { const f = KB.bot.faq.find(x => x.id === pri[1]); if (f) return faqAnswer(f); }
  const strongFaq = top && top.sc >= 0.62 && ['hoc-rieng', 'moi-giang', 'giao-trinh-rieng', 'danh-gia', 'giang-vien'].includes(top.f.id);
  /* Lớp K31... */
  const cl = findClass(n);
  if (cl && !strongFaq) { ctx.cls = cl; return classAnswer(cl, n); }
  if (!cl && /\bk\s?\d{2}\s?[a-z]\b/.test(n) && !strongFaq) return contactBlock(t('schedLock'));
  if (/\b(thanh nhac|vocal)\b/.test(n) && /\b(lop|lich|class|schedule)\b/.test(n) && !strongFaq) {
    const g = (KB.lop.nganh || []).find(x => x.id === 'thanh-nhac');
    if (g && (g.khoa || !(g.lop || []).length)) return contactBlock(t('schedLock'));
    if (g) return {text: t('pickClass'), chips: g.lop.map(l => (lang() === 'en' ? 'Schedule ' : 'Lịch lớp ') + l.ma)};
  }
  if (ctx.cls && /\b(hoc|lich|phong|buoi|lop|class|room|schedule)\b/.test(n) && /\b(hom nay|ngay mai|mai|today|tomorrow|phong|room|lich|buoi nao)\b/.test(n) && n.split(' ').length <= 8 && !findCourse(n)) return classAnswer(ctx.cls, n);
  /* Môn học */
  const intent = (INTENT.find(([, re]) => re.test(n)) || [])[0] || null;
  const c = findCourse(n);
  const knowFirst = top && top.f.know && top.sc >= 0.55 && !intent && !/\b(mon|khoa|course|chuyen de|de cuong|bai giang)\b/.test(n);
  if (c && !strongFaq && !knowFirst) { ctx.course = c.id; ctx.intent = intent; return courseAnswer(c, intent); }
  if (!c && intent && ctx.course && n.trim().split(' ').length <= 6 && !(top && top.sc >= 0.7)) {
    const cc = courses().find(x => x.id === ctx.course); if (cc) { ctx.intent = intent; return courseAnswer(cc, intent); }
  }
  /* Kho câu hỏi */
  if (top && top.sc >= 0.5) { const a = faqAnswer(top.f); if (top.f.know && !a.chips) { const more = R.slice(1, 6).filter(r => r.f.know && r.sc >= 0.4).slice(0, 2).map(r => cap(r.label)); if (more.length) a.chips = more; } return a; }
  /* Tìm trong toàn bộ nội dung web và kho kiến thức */
  const D = search(text);
  if (D.length && D[0].cov >= 0.6 && D[0].sc >= 4.5) return docAnswer(D, text);
  if (top && top.sc >= (top.f.know ? 0.33 : 0.26)) return {text: t('maybe'), chips: R.slice(0, 3).map(r => cap(r.label))};
  if (D.length && D[0].cov >= 0.55 && D[0].sc >= 4) return {text: t('maybe'), chips: D.slice(0, 3).map(r => r.o.k === 'know' ? cap(r.o.t) : r.o.t.split(' | ').slice(-1)[0]).filter((x, i, a) => a.indexOf(x) === i)};
  return {pending: true, D};
}
function fallback(text) {
  const lg = log(text);
  const b = contactBlock(t('none'));
  if (lg) b.text += '\n' + t('logged');
  return b;
}
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

/* ---------- Giao diện ---------- */
const KEY = 'td-chat-v1';
let hist = []; try { hist = JSON.parse(sessionStorage.getItem(KEY)) || []; } catch (_) {}
const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(hist.slice(-40))); } catch (_) {} };
const root = document.createElement('div'); root.className = 'tdc';
const icon = {
  chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h.01M12 10h.01M16 10h.01"/></svg>',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  send: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12 20 4l-6 16-3-7z"/></svg>',
  re: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/></svg>',
  zalo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg>',
  call: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/></svg>',
  go: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
};
function shell() {
  root.innerHTML = `<button class="tdc-fab" type="button" aria-expanded="false" aria-label="${esc(t('open'))}">${icon.chat}<span class="tdc-dot" aria-hidden="true"></span></button>
<div class="tdc-teaser" hidden><span>${esc(t('teaser'))}</span><button type="button" aria-label="${esc(t('close'))}">${icon.x}</button></div>
<section class="tdc-panel" role="dialog" aria-modal="false" aria-label="${esc(t('name'))}" hidden>
 <header class="tdc-h"><img src="${url('assets/images/thanh-td.webp')}" alt="" width="40" height="40"><div><b>${esc(t('name'))}</b><small><i class="tdc-on"></i>${esc(t('sub'))}</small></div>
  <button type="button" class="tdc-ib tdc-re" aria-label="${esc(t('reset'))}" title="${esc(t('reset'))}">${icon.re}</button><button type="button" class="tdc-ib tdc-x" aria-label="${esc(t('close'))}" title="${esc(t('close'))}">${icon.x}</button></header>
 <div class="tdc-log" aria-live="polite"></div>
 <form class="tdc-f"><label class="tdc-sr" for="tdc-in">${esc(t('ph'))}</label><input id="tdc-in" autocomplete="off" maxlength="300" placeholder="${esc(t('ph'))}" enterkeyhint="send"><button type="submit" aria-label="${esc(t('send'))}">${icon.send}</button></form>
</section>`;
  const fab = root.querySelector('.tdc-fab'), panel = root.querySelector('.tdc-panel');
  fab.onclick = () => toggle(panel.hidden);
  root.querySelector('.tdc-x').onclick = () => toggle(false);
  root.querySelector('.tdc-re').onclick = () => { hist = []; save(); ctx.course = ctx.intent = ctx.cls = null; paint(); greet(); };
  root.querySelector('.tdc-teaser button').onclick = e => { e.stopPropagation(); hideTeaser(); };
  root.querySelector('.tdc-teaser span').onclick = () => { hideTeaser(); toggle(true); };
  root.querySelector('.tdc-f').onsubmit = e => { e.preventDefault(); const i = root.querySelector('#tdc-in'); const v = i.value.trim(); if (v) { i.value = ''; ask(v); } };
  root.querySelector('.tdc-log').onclick = e => { const c = e.target.closest('[data-q]'); if (c) ask(c.dataset.q); };
  paint();
  if (sessionStorage.getItem('td-chat-open') === '1') toggle(true, true);
}
function toggle(on, quiet) {
  const panel = root.querySelector('.tdc-panel'), fab = root.querySelector('.tdc-fab');
  panel.hidden = !on; fab.setAttribute('aria-expanded', String(on)); root.classList.toggle('is-open', on);
  document.documentElement.classList.toggle('tdc-lock', on && innerWidth <= 600);
  try { sessionStorage.setItem('td-chat-open', on ? '1' : '0'); } catch (_) {}
  hideTeaser();
  if (on) { load().then(() => { if (!hist.length) greet(); }); if (!quiet || innerWidth > 600) setTimeout(() => root.querySelector('#tdc-in')?.focus({preventScroll: true}), 60); scrollEnd(); }
  else if (!quiet) fab.focus();
}
function greet() { push({who: 'bot', text: t('hi'), chips: t('chips')}); }
function push(m) { hist.push(m); save(); paintOne(m); scrollEnd(); }
const scrollEnd = () => { const l = root.querySelector('.tdc-log'); if (l) requestAnimationFrame(() => l.scrollTop = l.scrollHeight); };
function paint() { const l = root.querySelector('.tdc-log'); if (!l) return; l.innerHTML = ''; hist.forEach(paintOne); scrollEnd(); }
function paintOne(m) {
  const l = root.querySelector('.tdc-log'); if (!l) return;
  const d = document.createElement('div'); d.className = 'tdc-m tdc-' + m.who;
  const body = esc(m.text).replace(/(\d) - (\d)/g, '$1&nbsp;-&nbsp;$2').replace(/\n/g, '<br>');
  const acts = (m.acts || []).map(([lb, h]) => { const ext = /^(https?:|tel:)/.test(h); const kind = h.startsWith('tel:') ? 'call' : /zalo\.me/.test(h) ? 'zalo' : 'go'; return `<a class="tdc-a tdc-a-${kind}" href="${esc(ext ? h : url(h))}"${/^https?:/.test(h) ? ' target="_blank" rel="noopener"' : ''}>${icon[kind]}<span>${esc(lb)}</span></a>`; }).join('');
  const chips = (m.chips || []).map(c => `<button type="button" class="tdc-c" data-q="${esc(c)}">${esc(c)}</button>`).join('');
  d.innerHTML = `<div class="tdc-b">${body}</div>${acts ? `<div class="tdc-acts">${acts}</div>` : ''}${chips ? `<div class="tdc-chips">${chips}</div>` : ''}`;
  l.append(d);
}
let busy = false;
async function ask(q) {
  if (busy) return; busy = true;
  push({who: 'me', text: q});
  const l = root.querySelector('.tdc-log'), ty = document.createElement('div'); ty.className = 'tdc-m tdc-bot tdc-typing'; ty.innerHTML = '<div class="tdc-b"><i></i><i></i><i></i></div>'; l.append(ty); scrollEnd();
  await load();
  let a; try { a = answer(q); if (a.pending) a = (await aiAnswer(q, a.D)) || fallback(q); } catch (e) { console.error(e); a = contactBlock(t('none')); }
  const wait = Math.min(900, 280 + a.text.length * 3);
  setTimeout(() => { ty.remove(); push({who: 'bot', ...a}); busy = false; }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : wait);
}
function hideTeaser() { const x = root.querySelector('.tdc-teaser'); if (x) x.hidden = true; try { sessionStorage.setItem('td-chat-teased', '1'); } catch (_) {} }

let curLang = lang();
function mount() { if (!document.body.contains(root)) document.body.append(root); }
shell(); mount();
new MutationObserver(() => { mount(); if (lang() !== curLang) { curLang = lang(); const open = !root.querySelector('.tdc-panel').hidden; shell(); if (open) toggle(true, true); } }).observe(document.body, {childList: true});
new MutationObserver(() => { if (lang() !== curLang) { curLang = lang(); IDX = null; const open = !root.querySelector('.tdc-panel').hidden; shell(); if (open) toggle(true, true); } }).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
addEventListener('keydown', e => { if (e.key === 'Escape' && !root.querySelector('.tdc-panel').hidden) toggle(false); });
try { if (!sessionStorage.getItem('td-chat-teased')) setTimeout(() => { const x = root.querySelector('.tdc-teaser'); if (x && root.querySelector('.tdc-panel').hidden) { x.hidden = false; setTimeout(() => x.hidden = true, 9000); } }, 7000); } catch (_) {}
window.tdChat = {ask: q => { toggle(true); ask(q); }, answer: q => load().then(() => answer(q)), dbg: q => ({r: rank(q).slice(0, 3).map(r => [r.label, +r.sc.toFixed(2)]), d: search(q).slice(0, 3).map(r => [r.o.t.slice(0, 40), +r.sc.toFixed(1), +r.cov.toFixed(2)]), t: [...toks(q)]})};
})();
