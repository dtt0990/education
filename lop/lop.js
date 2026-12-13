/* Dùng chung cho 3 trang lớp học: nộp bài, chấm, màn hình chiếu */
const API_URL = 'https://script.google.com/macros/s/AKfycbwEhLP9_tz-QulcEzy7q68RAhMGl62lfUnj_LFegStlFpyTDvdo3o1vphrey_v1KdhOjw/exec';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const fmt = n => n === null || n === undefined || n === '' ? '' : String(Math.round(Number(n) * 100) / 100).replace('.', ',');
const qs = k => new URLSearchParams(location.search).get(k) || '';
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};

/* Lỗi do máy chủ đang bận (nhiều người gửi cùng lúc): được phép tự gửi lại */
const BUSY_RE = /lock|timeout|too many|simultaneous|service invoked|bận|quá tải/i;

async function api(body, tries = 3, onRetry) {
  let last;
  for (let i = 0; i < tries; i++) {
    if (i > 0) {
      if (onRetry) onRetry(i + 1, tries);
      const wait = 1500 * i + Math.random() * 2500; /* giãn cách ngẫu nhiên để các máy không gửi lại cùng một lúc */
      await new Promise(r => setTimeout(r, wait));
    }
    try {
      const r = await fetch(API_URL, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify(body)});
      const j = await r.json();
      if (j.error) throw Object.assign(new Error(j.error), {server: !BUSY_RE.test(j.error)});
      return j;
    } catch (e) {
      last = e;
      if (e.server) throw e;
    }
  }
  throw new Error('Hệ thống đang đông, bài chưa gửi được. Bài làm vẫn còn nguyên trên trang, bạn chờ khoảng nửa phút rồi bấm Nộp bài lại nhé.');
}

async function apiGet(params) {
  const u = API_URL + '?' + new URLSearchParams(params);
  const r = await fetch(u);
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j;
}

const FILE_MAX = 30 * 1024 * 1024;

/* Đọc tệp thành base64. Ảnh lớn được thu nhỏ còn cạnh dài 2400px: vẫn đủ nét để giảng viên chép chữ. */
async function readFile(file) {
  if (/^image\/(jpeg|png|webp|heic|heif)/.test(file.type) && file.size > 900 * 1024) {
    try {
      const bmp = await createImageBitmap(file);
      const k = Math.min(1, 2400 / Math.max(bmp.width, bmp.height));
      const c = document.createElement('canvas');
      c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
      c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
      const data = c.toDataURL('image/jpeg', 0.88).split(',')[1];
      return {name: file.name.replace(/\.\w+$/, '') + '.jpg', mime: 'image/jpeg', data, size: Math.round(data.length * 0.75)};
    } catch (e) { /* trình duyệt không hỗ trợ: gửi bản gốc */ }
  }
  if (file.size > FILE_MAX) throw new Error(`Tệp "${file.name}" nặng ${(file.size / 1048576).toFixed(1)}MB, vượt mức 30MB. Hãy xuất lại nhẹ hơn (video 720p, tối đa 60 giây).`);
  const data = await new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => res(String(fr.result).split(',')[1]);
    fr.onerror = () => rej(new Error('Không đọc được tệp ' + file.name));
    fr.readAsDataURL(file);
  });
  return {name: file.name, mime: file.type || 'application/octet-stream', data, size: file.size};
}

function msg(el, text, kind = 'info') {
  if (!el) return;
  el.className = 'msg ' + kind;
  el.innerHTML = text;
  el.classList.toggle('hide', !text);
}

function timeVN(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleTimeString('vi-VN', {hour: '2-digit', minute: '2-digit'}) + ' ' + d.toLocaleDateString('vi-VN', {day: '2-digit', month: '2-digit'});
}

function studentLink(lop) {
  return new URL('./?l=' + encodeURIComponent(lop), location.href.replace(/[^/]*$/, '')).href;
}
