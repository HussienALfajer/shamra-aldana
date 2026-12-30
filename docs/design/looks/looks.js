// Three looks on the same data and the same markup. Only looks.css differs per look.
// Every name, price, rate and number here is invented.
const RATE = 120, BUY = 118;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fmt = (n) => Math.round(n).toLocaleString('en-US');
const amt = (n, cur = 'ل.س', cls = '') => `<span class="amt ${cls}"><bdi>${fmt(n)}</bdi> <i>${cur}</i></span>`;
const ltr = (s) => `<bdi class="num">${s}</bdi>`;

const ICON = {
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-4-4', cart: 'M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.8L20 8H6M9 20h.01M17 20h.01',
  home: 'M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1Z', grid: 'M4 4h6v6H4ZM14 4h6v6h-6ZM4 14h6v6H4ZM14 14h6v6h-6Z',
  box: 'M4 8l8-4 8 4v8l-8 4-8-4ZM4 8l8 4 8-4M12 12v8', user: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM5 20c.6-3.6 3.400-5 7-5s6.400 1.400 7 5',
  back: 'M9 5l7 7-7 7', pin: 'M12 21s7-6.200 7-11a7 7 0 1 0-14 0c0 4.800 7 11 7 11ZM12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z',
  truck: 'M21 7H10v10h11ZM10 10H6l-3 3.500V17h7M7 19.500a1.800 1.800 0 1 0 0-3.600 1.800 1.800 0 0 0 0 3.600ZM17 19.500a1.800 1.800 0 1 0 0-3.600 1.800 1.800 0 0 0 0 3.600Z',
  wifi: 'M3 9.500a13 13 0 0 1 18 0M6.500 13a8 8 0 0 1 11 0M10 16.500a3 3 0 0 1 4 0M12 19.500h.01', nowifi: 'M4 4l16 16M3 9.500a13 13 0 0 1 4.500-2.900M12 6a13 13 0 0 1 9 3.500M6.500 13a8 8 0 0 1 4-2.200M10 16.500a3 3 0 0 1 4 0M12 19.500h.01',
  print: 'M7 9V4h10v5M7 17H4V9h16v8h-3M7 14h10v6H7Z', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', x: 'M6 6l12 12M18 6L6 18', check: 'M5 12.500l4.500 4.500L19 7.500',
  cash: 'M3 7h18v10H3ZM12 14.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5M6 10v4M18 10v4', users: 'M9 5a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7ZM3 19c.5-3 2.700-4.500 6-4.500s5.500 1.500 6 4.500M16 5.500a3.200 3.200 0 0 1 0 6.200M17.500 14.800c2 .5 3.200 1.900 3.500 4.200',
  book: 'M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2ZM5 17.500h14M9 8h6', chart: 'M4 20h16M7 17v-6M12 17V6M17 17v-9', bag: 'M6 8h12l1 12H5ZM9 8a3 3 0 0 1 6 0', send: 'M20 4L10 14M20 4l-6 16-4-6-6-4Z', warn: 'M12 4l9 16H3ZM12 10v4M12 17h.01', shield: 'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6Z', heart: 'M12 20s-7-4.500-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 10c0 5.500-7 10-7 10Z',
};
const ico = (n) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[n]}"/></svg>`;

// ---- Placeholder product drawings, until there are real photos ----
let gid = 0;
function art(kind, c = '#2B3350') {
  const g = 'g' + ++gid, dark = `color-mix(in srgb, ${c} 72%, #000)`, light = `color-mix(in srgb, ${c} 70%, #fff)`;
  const grad = `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${light}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>`;
  const f = `fill="url(#${g})"`, shapes = {
    phone: `<rect x="52" y="10" width="96" height="180" rx="17" fill="${dark}"/><rect x="54" y="11.500" width="92" height="177" rx="15.500" ${f}/><rect x="62" y="20" width="48" height="50" rx="14" fill="${dark}" opacity=".75"/><g fill="#0B0E18"><circle cx="75" cy="33" r="8.500"/><circle cx="97" cy="33" r="8.500"/><circle cx="75" cy="56" r="8.500"/></g><g fill="none" stroke="#fff" stroke-opacity=".28"><circle cx="75" cy="33" r="8.500"/><circle cx="97" cy="33" r="8.500"/><circle cx="75" cy="56" r="8.500"/></g><g fill="#5E7BE6"><circle cx="77.500" cy="30.500" r="2"/><circle cx="99.500" cy="30.500" r="2"/><circle cx="77.500" cy="53.500" r="2"/></g><circle cx="97" cy="56" r="4.500" fill="#FFF3C2"/><path d="M146 40v110L104 188.500H70Z" fill="#fff" opacity=".07"/>`,
    buds: `<path d="M74 62c-15 0-23 9-23 22 0 9 5 16 12 19l3 28a7 7 0 0 0 14 0V66c0-3-2-4-6-4Z" ${f}/><path d="M126 62c15 0 23 9 23 22 0 9-5 16-12 19l-3 28a7 7 0 0 1-14 0V66c0-3 2-4 6-4Z" ${f}/><ellipse cx="63" cy="83" rx="6" ry="9" fill="${dark}"/><ellipse cx="137" cy="83" rx="6" ry="9" fill="${dark}"/><path d="M48 142h104v13a28 28 0 0 1-28 28H76a28 28 0 0 1-28-28Z" ${f}/><path d="M48 142h104v5H48Z" fill="${dark}"/><circle cx="100" cy="163" r="2.500" fill="#7BE0A0"/>`,
    charger: `<rect x="48" y="52" width="74" height="86" rx="16" ${f}/><rect x="66" y="34" width="7" height="20" rx="2" fill="#9AA3B8"/><rect x="97" y="34" width="7" height="20" rx="2" fill="#9AA3B8"/><rect x="76" y="124" width="18" height="7" rx="3.500" fill="${dark}"/><path d="M85 138v18c0 18 14 22 28 16l22-9c14-5 22-14 19-30l-5-30" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/><rect x="140" y="76" width="16" height="28" rx="5" ${f}/><rect x="143.500" y="66" width="9" height="12" rx="2" fill="#9AA3B8"/>`,
    watch: `<path d="M74 58l5-42h42l5 42ZM74 142l5 42h42l5-42Z" fill="${dark}"/><rect x="58" y="52" width="84" height="96" rx="24" ${f}/><rect x="65" y="59" width="70" height="82" rx="18" fill="#0B0E18"/><rect x="142" y="86" width="6" height="22" rx="3" fill="${dark}"/><path d="M80 116a24 24 0 1 1 40 0" fill="none" stroke="#5E7BE6" stroke-width="6" stroke-linecap="round"/><path d="M80 116a24 24 0 0 1 3-31" fill="none" stroke="#F2CE36" stroke-width="6" stroke-linecap="round"/><path d="M88 100h24" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
    glass: `<rect x="70" y="16" width="86" height="164" rx="15" fill="#fff" fill-opacity=".6" stroke="${c}" stroke-width="3"/><rect x="46" y="24" width="86" height="164" rx="15" fill="#DDE6FF" fill-opacity=".85" stroke="${c}" stroke-width="3"/><circle cx="89" cy="37" r="3.500" fill="${c}"/><path d="M58 150L118 70M58 172l44-58" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`,
  };
  return `<svg class="art" viewBox="0 0 200 200" aria-hidden="true">${grad}${shapes[kind]}</svg>`;
}
const MARK = '<svg class="mark" viewBox="126 48 248 240" role="img" aria-label="شمرا"><use href="#shamra-mark"/></svg>';

// ---- 1. Cashier ----
const ITEMS = {
  p: { n: 'ريدمي نوت 14 برو 5G، ذاكرة 256 غيغابايت، أسود منتصف الليل', usd: 230, code: '861234050019427', imei: 1, art: ['phone', '#2B3350'] },
  b: { n: 'سماعة لاسلكية مع علبة شحن', usd: 15, code: '6290001100158', art: ['buds', '#DfE4F2'] },
  c: { n: 'شاحن سريع 33 واط مع كبل Type-C', usd: 8, code: '6290001100332', art: ['charger', '#E8EBF3'] },
  g: { n: 'لاصقة حماية زجاجية لشاشة نوت 14 برو', usd: 1.5, code: '6290001100714', art: ['glass', '#203AB0'] },
  w: { n: 'ساعة ذكية مقاومة للماء', usd: 35, code: '6290001100905', art: ['watch', '#3A4260'] },
};
const pos = { lines: [], usd: 0, syp: 0, disc: 0, state: 'normal', saved: false, msg: '' };
function resetPos() { Object.assign(pos, { lines: [['p', 1], ['b', 1], ['c', 2], ['g', 3]], usd: 200, syp: 8000, disc: 260, saved: false, msg: '' }); }

function posHTML() {
  return `<div class="pos">
  <div class="p-top">${MARK}<strong>صندوق المحل 1</strong><span class="p-who">سارة، الوردية مفتوحة منذ ${ltr('09:02')}</span><span class="grow"></span>
    <span class="p-rate">سعر مبيع الدولار ${amt(RATE)}، منذ ${ltr('08:40')}</span><button class="p-held" data-todo>معلّقة <b>2</b></button><span class="p-net" role="status"></span></div>
  <div class="p-due"><span class="lbl">المطلوب</span><span class="p-dueamt"></span><span class="p-count"></span></div>
  <div class="p-scan"><label>${ico('search')}<input type="text" autocomplete="off" placeholder="امسح الباركود أو IMEI، أو اكتب اسم المادة" aria-label="مسح أو بحث"><kbd>F2</kbd></label><ul class="p-sugg" hidden></ul><div class="p-msg" role="alert" hidden></div></div>
  <div class="p-lines"><table><thead><tr><th class="c-i">م</th><th>المادة</th><th class="c-q">الكمية</th><th class="c-m">السعر</th><th class="c-m">الإجمالي</th><th class="c-x"><span class="sr">حذف</span></th></tr></thead><tbody></tbody></table></div>
  <div class="p-pay">
    <div class="p-cust"><span class="lbl">الزبون</span><b>زبون نقدي</b><button class="link" data-todo>اختيار زبون <kbd>F4</kbd></button></div>
    <dl class="p-sum"><div><dt>المجموع</dt><dd class="p-sub"></dd></div><div><dt>خصم على الفاتورة</dt><dd class="p-disc"></dd></div></dl>
    <div class="p-tender"><label><span>المقبوض بالدولار</span><span class="fld"><input class="t-usd" inputmode="numeric" dir="ltr"><i>$</i></span><small class="p-eq"></small></label><label><span>المقبوض بالليرة</span><span class="fld"><input class="t-syp" inputmode="numeric" dir="ltr"><i>ل.س</i></span><small>نقدًا</small></label></div>
    <div class="p-change" role="status"></div>
    <button class="p-save">${ico('print')}<span>حفظ وطباعة</span><kbd>F9</kbd></button>
  </div>
  <div class="p-keys"><button data-todo><kbd>F6</kbd> خصم</button><button data-todo><kbd>F7</kbd> تعليق الفاتورة</button><button data-todo><kbd>F8</kbd> مرتجع أو استبدال</button><button data-todo><kbd>F10</kbd> حوالة أو شيك</button><span class="grow"></span><span class="hint">${ltr('+')} و ${ltr('−')} لتغيير كمية آخر مادة</span></div>
  <div class="p-done" hidden></div></div>`;
}
function posTotals() {
  const sub = pos.lines.reduce((s, [k, q]) => s + ITEMS[k].usd * RATE * q, 0), due = Math.max(0, sub - (pos.lines.length ? pos.disc : 0));
  const over = Math.max(0, pos.usd - due / RATE); // CC-20: dollars above the invoice are bought at the buy rate
  return { sub, due, over, left: over ? -Math.round(over * BUY + pos.syp) : due - pos.usd * RATE - pos.syp };
}
function drawPos(root) {
  const { sub, due, left, over } = posTotals(), r = $('.pos', root), pcs = pos.lines.reduce((s, l) => s + l[1], 0), off = pos.state === 'offline';
  $('.p-dueamt', r).innerHTML = amt(due);
  $('.p-count', r).innerHTML = pos.lines.length ? `${ltr(pos.lines.length)} مواد، ${ltr(pcs)} قطع` : 'لا مواد بعد';
  $('.p-net', r).className = 'p-net' + (off ? ' off' : '');
  $('.p-net', r).innerHTML = off ? `${ico('nowifi')}<b>لا إنترنت.</b> البيع مستمر، و${ltr(3)} فواتير تنتظر الإرسال` : `${ico('wifi')}متصل`;
  $('tbody', r).innerHTML = pos.lines.map(([k, q], i) => { const it = ITEMS[k]; return `<tr${i === pos.lines.length - 1 ? ' class="last"' : ''}><td class="c-i num">${i + 1}</td><td class="c-n"><span class="thumb">${art(...it.art)}</span><span><b>${it.n}</b><small>${ltr((it.imei ? 'IMEI ' : '') + it.code)}</small></span></td><td class="c-q">${it.imei ? `<span class="one">${ltr(1)}</span>` : `<span class="qty"><button data-q="${i},1" aria-label="زيادة الكمية">${ico('plus')}</button>${ltr(q)}<button data-q="${i},-1" aria-label="إنقاص الكمية">${ico('minus')}</button></span>`}</td><td class="c-m num">${fmt(it.usd * RATE)}</td><td class="c-m num tot">${fmt(it.usd * RATE * q)}</td><td class="c-x"><button data-del="${i}" aria-label="حذف ${it.n}">${ico('x')}</button></td></tr>`; }).join('')
    || `<tr class="none"><td colspan="6"><b>الفاتورة فارغة</b>امسح أول مادة لتبدأ البيع.</td></tr>`;
  $('.p-sub', r).innerHTML = amt(sub); $('.p-disc', r).innerHTML = pos.lines.length ? amt(pos.disc, 'ل.س') : amt(0);
  $('.p-eq', r).innerHTML = `يعادل ${amt(pos.usd * RATE)}`;
  const ch = $('.p-change', r), none = !pos.lines.length, ok = !none && left < 50;
  ch.className = 'p-change' + (none ? '' : left <= 0 ? ' ok' : left < 50 ? ' round' : ' short');
  ch.innerHTML = none ? `<span class="lbl">الباقي للزبون</span>${amt(0)}` : left <= 0 ? `<span class="lbl">الباقي للزبون</span>${amt(-left)}${over ? `<small>منها ${ltr(over.toFixed(2) + ' $')} زائدة بسعر الشراء ${BUY}</small>` : ''}` : left < 50 ? `<span class="lbl">خصم تقريب</span>${amt(left)}<small>ناقص أقل من 50، يُسجَّل تقريبًا.</small>` : `<span class="lbl">بقي على الزبون</span>${amt(left)}<small>أكمل المبلغ، أو اختر زبونًا ليُسجَّل دينًا.</small>`;
  $('.p-save', r).disabled = !ok; $('.p-save span', r).textContent = ok && left > 0 ? 'اقبل التقريب واحفظ' : 'حفظ وطباعة';
  const m = $('.p-msg', r); m.hidden = !pos.msg; m.innerHTML = pos.msg ? ico('warn') + `<span>${pos.msg}</span>` : '';
  const d = $('.p-done', r); d.hidden = !pos.saved;
  if (pos.saved) d.innerHTML = `<div>${ico('check')}<b>حُفظت الفاتورة ${ltr('A1-2174')}</b><p>${off ? 'ستُرسل عند عودة الإنترنت.' : 'الطابعة تعمل الآن.'}</p><span class="lbl">أعطِ الزبون</span>${amt(Math.max(0, -left))}<button class="p-new">بيع جديد <kbd>Enter</kbd></button></div>`;
}
const notFound = (s) => `لا توجد مادة برقم ${ltr(s)}. امسح مرة ثانية، أو اكتب اسم المادة.`;
function wirePos(root) {
  const inp = $('.p-scan input', root), sg = $('.p-sugg', root), draw = () => drawPos(root);
  $('.t-usd', root).value = pos.usd || ''; $('.t-syp', root).value = pos.syp ? fmt(pos.syp) : '';
  const add = (k) => { const l = pos.lines.find((x) => x[0] === k); if (l && !ITEMS[k].imei) l[1]++; else if (!l) pos.lines.push([k, 1]); else { pos.msg = `هذا الجهاز موجود في الفاتورة. رقم IMEI يُباع مرة واحدة.`; draw(); return; } pos.msg = ''; inp.value = ''; sg.hidden = true; draw(); };
  const find = (v) => Object.keys(ITEMS).filter((k) => ITEMS[k].code.endsWith(v) || ITEMS[k].n.includes(v));
  inp.oninput = () => { const v = inp.value.trim(), f = v.length > 1 ? find(v) : []; sg.hidden = !f.length; sg.innerHTML = f.map((k) => `<li><button data-add="${k}"><b>${ITEMS[k].n}</b>${amt(ITEMS[k].usd * RATE)}</button></li>`).join(''); if (pos.msg) { pos.msg = ''; draw(); } };
  const back = (e) => { if (!pos.saved && !e.target.closest('input')) inp.focus({ preventScroll: true }); };
  const save = () => { if (!$('.p-save', root).disabled && !pos.saved) { pos.saved = true; draw(); $('.p-new', root).focus(); } };
  const fresh = () => { pos.lines = []; pos.usd = pos.syp = 0; pos.saved = false; $('.t-usd', root).value = $('.t-syp', root).value = ''; draw(); inp.focus({ preventScroll: true }); };
  $('.t-usd', root).oninput = (e) => { pos.usd = +e.target.value.replace(/\D/g, '') || 0; draw(); };
  $('.t-syp', root).oninput = (e) => { pos.syp = +e.target.value.replace(/\D/g, '') || 0; e.target.value = pos.syp ? fmt(pos.syp) : ''; draw(); };
  root.onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.q) { const [i, d] = b.dataset.q.split(',').map(Number); pos.lines[i][1] = Math.max(1, pos.lines[i][1] + d); draw(); }
    else if (b.dataset.del) { pos.lines.splice(+b.dataset.del, 1); draw(); }
    else if (b.dataset.add) add(b.dataset.add);
    else if (b.matches('.p-save')) save(); else if (b.matches('.p-new')) fresh();
  };
  root.addEventListener('click', back); document.onkeydown = (e) => {
    if (e.target === document.body && e.key.length === 1 && !e.ctrlKey && !e.altKey && !e.metaKey && !pos.saved) inp.focus();
    if (/^F(4|6|7|8|10)$/.test(e.key)) { e.preventDefault(); notInSample(); return; }
    if (e.key === 'F2') { e.preventDefault(); inp.focus(); } else if (e.key === 'F9') { e.preventDefault(); save(); }
    else if (e.target === inp && e.key === 'Enter' && inp.value.trim()) { const v = inp.value.trim(), f = find(v); if (f.length) add(f[0]); else { pos.msg = notFound(v); draw(); inp.select(); } }
    else if (e.target === inp && !inp.value && '+-'.includes(e.key) && pos.lines.length) { e.preventDefault(); const l = pos.lines.at(-1); if (!ITEMS[l[0]].imei) { l[1] = Math.max(1, l[1] + (e.key === '+' ? 1 : -1)); draw(); } }
  };
  if (pos.state === 'error') { inp.value = '6290001199999'; pos.msg = notFound(inp.value); }
  draw(); if (matchMedia('(min-width:900px)').matches) { inp.focus({ preventScroll: true }); inp.select(); }
}

// ---- 2. Customer statement ----
const T = { inv: 'فاتورة بيع', rec: 'سند قبض', ret: 'مرتجع بيع', off: 'سند مقاصة', dis: 'حسم', chq: 'شيك وارد', opn: 'رصيد سابق' };
const SYP = [['01/10/2026', 'opn', '', 'رصيد حتى نهاية أيلول', 64200], ['04/10/2026', 'inv', 'B1-2041', 'هواتف وسماعات، 14 قطعة', 48600], ['09/10/2026', 'rec', 'R-0882', 'نقدًا في صندوق الجملة', -30000], ['15/10/2026', 'inv', 'B1-2097', 'شواحن وكبلات، 60 قطعة', 22440], ['18/10/2026', 'ret', 'M-0117', `من الفاتورة ${ltr('B1-2097')}، 9 شواحن`, -3240], ['27/10/2026', 'rec', 'R-0931', 'نقدًا في صندوق الجملة', -40000], ['03/11/2026', 'inv', 'B1-2188', 'هواتف، 5 أجهزة بأرقام IMEI', 57900], ['08/11/2026', 'off', 'Q-0014', 'مقاصة مع حسابه كمورّد إكسسوارات', -9900], ['12/11/2026', 'inv', 'B1-2230', 'قطع صيانة وشاشات', 31200], ['20/11/2026', 'rec', 'R-1007', `250 دولارًا بسعر الشراء ${BUY}`, -250 * BUY], ['20/11/2026', 'dis', 'R-1007', 'حسم عند التسديد', -700], ['02/12/2026', 'inv', 'B1-2316', 'هواتف وساعات ذكية، 11 قطعة', 64800], ['09/12/2026', 'rec', 'R-1066', 'نقدًا مع المحصّل', -25000], ['14/12/2026', 'chq', 'C-0052', 'شيك يستحق 15/01/2027', -12000], ['19/12/2026', 'inv', 'B1-2371', 'هواتف، 4 أجهزة بأرقام IMEI', 52700], ['23/12/2026', 'ret', 'M-0149', `من الفاتورة ${ltr('B1-2371')}، جهاز واحد`, -5500]];
const USD = [['01/10/2026', 'opn', '', 'دين قديم نُقل من البرنامج السابق', 900], ['22/10/2026', 'rec', 'R-0915', 'نقدًا بالدولار', -150], ['28/11/2026', 'rec', 'R-1031', 'نقدًا بالدولار', -130]];
const st = { cur: 'syp' };
function stHTML() {
  const nav = [['home', 'الرئيسية'], ['bag', 'المبيعات'], ['box', 'المخزون'], ['cash', 'الصناديق'], ['users', 'الديون'], ['book', 'المحاسبة'], ['chart', 'التقارير']];
  const age = [['حتى 30 يومًا', 112000], ['31 إلى 60', 74000], ['61 إلى 90', 0], ['أكثر من 90', 0]];
  return `<div class="st">
  <nav class="s-nav">${MARK}<div class="s-links">${nav.map(([i, n]) => `<button ${n === 'الديون' ? 'class="on" aria-current="page"' : 'data-todo'}>${ico(i)}<span>${n}</span></button>`).join('')}</div><label class="s-find">${ico('search')}<input placeholder="زبون، فاتورة، IMEI" aria-label="بحث عام"></label><span class="s-user"><b>هدى</b> محاسبة</span></nav>
  <header class="s-head"><div><small>كشف حساب زبون، رقم ${ltr('00318')}</small><h1>محلات النور للاتصالات والإكسسوارات، أبو عبد الرحمن</h1><p>تاجر جملة، المهلة ${ltr(30)} يومًا، ${ltr('0900 000 318')}</p></div><div class="s-act"><button class="pri" data-todo>${ico('plus')}سند قبض</button><button data-todo>${ico('send')}إرسال للزبون</button><button data-todo>${ico('print')}طباعة</button><button data-todo>Excel</button><button data-todo>PDF</button></div></header>
  <section class="s-facts"><div class="f"><span class="lbl">عليه بالليرة</span>${amt(186000)}</div><div class="f"><span class="lbl">عليه بالدولار</span>${amt(620, '$')}</div><div class="f late"><span class="lbl">المتأخر من دين الليرة</span>${amt(74000)}<small>أقدم فاتورة تأخرت ${ltr(27)} يومًا بعد المهلة</small></div>
    <div class="f over"><span class="lbl">السقف ${amt(2000, '$')}</span><b class="s-over">${ico('warn')}متجاوز بمقدار ${amt(270, '$')}</b><span class="bar"><i style="width:88.100%"></i></span><small>الدينان والشيك برسم التحصيل تعادل ${amt(2270, '$')} بسعر اليوم، للمقارنة بالسقف فقط</small></div></section>
  <section class="s-age"><h2>أعمار دين الليرة</h2><div class="ages">${age.map(([n, v], i) => `<div class="a${i}"><span>${n}</span><span class="tr"><i style="width:${v / 1120}%"></i></span>${amt(v)}</div>`).join('')}</div></section>
  <section class="s-table"><div class="s-bar"><div class="seg" role="tablist"><button role="tab" data-cur="syp">حساب الليرة</button><button role="tab" data-cur="usd">حساب الدولار</button></div><span class="s-range">من ${ltr('01/10/2026')} إلى ${ltr('30/12/2026')}</span><button class="s-old link" hidden>${ltr('↑')} حركات أقدم</button><span class="grow"></span><span class="s-n"></span></div>
    <div class="s-scroll"><table><thead><tr>${['التاريخ', 'النوع', 'الرقم', 'البيان', 'عليه', 'له', 'الرصيد'].map((h, i) => `<th class="k${i}">${h}</th>`).join('')}</tr><tr class="flt">${[0, 1, 2, 3].map((i) => `<td><input data-f="${i}" placeholder="بحث" aria-label="بحث في العمود"></td>`).join('')}<td></td><td></td><td></td></tr></thead><tbody></tbody><tfoot></tfoot></table></div></section>
  <footer class="s-tabs"><button data-todo>الرئيسية</button><button class="on">كشف حساب: محلات النور<span>${ico('x')}</span></button><button data-todo>فاتورة جملة ${ltr('B1-2371')}<span>${ico('x')}</span></button><button data-todo>ميزان المراجعة<span>${ico('x')}</span></button></footer></div>`;
}
function wireSt(root) {
  const draw = () => {
    const usd = st.cur === 'usd', q = $$('[data-f]', root).map((i) => i.value.trim()); let bal = 0;
    const all = (usd ? USD : SYP).map(([d, t, n, x, v]) => [d, T[t], n, x, v, (bal += v), t]);
    const rows = all.filter((r) => q.every((s, i) => !s || r[i].replace(/<[^>]+>/g, '').includes(s))), sum = (s) => rows.reduce((a, r) => a + (Math.sign(r[4]) === s ? Math.abs(r[4]) : 0), 0);
    $$('[data-cur]', root).forEach((b) => b.setAttribute('aria-selected', b.dataset.cur === st.cur));
    $('.s-n', root).innerHTML = `${ltr(rows.length)} حركة، المبالغ ${usd ? 'بالدولار' : 'بالليرة السورية'}`;
    $('tbody', root).innerHTML = rows.map((r, i) => `<tr class="t-${r[6]}${i === rows.length - 1 ? ' cur' : ''}" tabindex="0"><td class="num">${r[0]}</td><td><span class="ty">${r[1]}</span></td><td>${r[2] ? `<a class="num" data-todo href="#">${r[2]}</a>` : ''}</td><td class="de">${r[3]}</td><td class="m num">${r[4] > 0 ? fmt(r[4]) : ''}</td><td class="m num">${r[4] < 0 ? fmt(-r[4]) : ''}</td><td class="m num bal">${fmt(r[5])}</td></tr>`).join('') || `<tr class="none"><td colspan="7"><b>لا حركة تطابق البحث</b><button class="clr">مسح البحث</button></td></tr>`;
    $('tfoot', root).innerHTML = rows.length ? `<tr><td colspan="4">${q.some(Boolean) ? 'مجموع نتائج البحث' : 'مجموع الفترة، وفيه الرصيد السابق'}</td><td class="m num">${fmt(sum(1))}</td><td class="m num">${fmt(sum(-1))}</td><td class="m num bal">${q.some(Boolean) ? '' : fmt(bal)}</td></tr>${usd || q.some(Boolean) ? '' : `<tr class="wait"><td colspan="7"><b>برسم التحصيل</b> شيك ${ltr('C-0052')} بقيمة ${amt(12000)}، يستحق ${ltr('15/01/2027')}، وما زال محسوبًا من السقف</td></tr>`}` : '';
  };
  root.onclick = (e) => { const c = e.target.closest('[data-cur]'); if (c) { st.cur = c.dataset.cur; draw(); } if (e.target.closest('.clr')) { $$('[data-f]', root).forEach((i) => (i.value = '')); draw(); } };
  root.oninput = (e) => { if (e.target.dataset.f) draw(); }; const box = $('.s-scroll', root), old = $('.s-old', root); box.onscroll = () => (old.hidden = box.scrollTop < 8); old.onclick = () => (box.scrollTop = 0); draw(); box.scrollTop = 1e4; box.onscroll();
}

// ---- 3. Customer app ----
const SHOP = [
  { n: 'ريدمي نوت 14 برو', s: 'كاميرا 200 ميغابكسل، شحن 45 واط', p: 27600, k: 'phone', cs: [['أسود منتصف الليل', '#2B3350'], ['أزرق سماوي', '#7FA6E8'], ['ذهبي رملي', '#D9BE8A']], mem: [['256 غيغابايت', 0], ['512 غيغابايت', 4200]] },
  { n: 'سماعة لاسلكية مع علبة شحن', s: 'عزل ضجيج، 30 ساعة', p: 1800, k: 'buds', cs: [['أبيض', '#DDE3F2'], ['أسود', '#2B3350']] },
  { n: 'ساعة ذكية مقاومة للماء', s: 'قياس النبض والنوم', p: 4200, k: 'watch', cs: [['رمادي', '#3A4260'], ['ذهبي', '#C9A94F']] },
  { n: 'شاحن سريع 33 واط مع كبل Type-C بطول مترين', s: 'لكل الهواتف', p: 960, k: 'charger', cs: [['أبيض', '#DDE3F2']] },
  { n: 'لاصقة حماية زجاجية', s: 'لشاشة نوت 14 برو', p: 180, k: 'glass', cs: [['شفاف', '#203AB0']] },
];
const TINT = ['t0', 't1', 't2', 't3', 't4'];
function phone(host, open) {
  let cart = 1, cur = 0, col = 0, mem = 0; const hero = SHOP[0];
  host.innerHTML = `<div class="ph"><div class="ph-bar"><span class="num">9:41</span><i></i><span class="num">87%</span></div><div class="ph-home">
    <header class="h-top">${MARK}<button class="h-loc" data-todo>${ico('pin')}<span>التوصيل إلى <b>حلب، الفرقان</b></span></button><button class="h-cart" data-tab="2" aria-label="السلة">${ico('cart')}<b class="num">1</b></button></header>
    <button class="h-find" data-todo>${ico('search')}<span>ابحث عن هاتف أو قطعة</span></button>
    <button class="h-hero" data-p="0"><span class="hx"><small>وصل حديثًا</small><strong>${hero.n}</strong>${amt(hero.p)}<em>شاهد الهاتف</em></span><span class="pic">${art('phone', hero.cs[0][1])}</span></button>
    <div class="h-cats">${[['phone', 'هواتف', '#2B3350'], ['buds', 'سماعات', '#DDE3F2'], ['charger', 'شواحن', '#DDE3F2'], ['watch', 'ساعات', '#3A4260'], ['glass', 'حماية', '#203AB0']].map(([k, n, c], i) => `<button class="${TINT[i]}" data-todo><span>${art(k, c)}</span>${n}</button>`).join('')}</div>
    <button class="h-track" data-todo>${ico('truck')}<span><b>طلبك ${ltr('1042')} مع السائق</b><small>يصلك اليوم قبل الساعة ${ltr(6)} مساءً</small></span><span class="steps"><i class="on"></i><i class="on"></i><i class="on"></i><i></i></span></button>
    <div class="h-sec"><h2>الأكثر طلبًا</h2><button class="link" data-todo>عرض الكل</button></div>
    <div class="h-grid">${SHOP.slice(1).map((x, i) => `<button class="card" data-p="${i + 1}"><span class="pic ${TINT[i + 1]}">${art(x.k, x.cs[0][1])}</span><b>${x.n}</b>${amt(x.p)}</button>`).join('')}</div></div>
    <div class="ph-item" hidden></div>
    <div class="ph-todo" hidden><b></b><p>تُرسم هذه الشاشة بعد أن تختار الشكل.</p></div>
    <nav class="ph-nav">${[['home', 'الرئيسية'], ['grid', 'الأقسام'], ['cart', 'السلة'], ['box', 'طلباتي'], ['user', 'حسابي']].map(([i, n], k) => `<button data-tab="${k}" class="${k ? '' : 'on'}">${ico(i)}<span>${n}</span></button>`).join('')}</nav></div>`;
  const ph = $('.ph', host), item = $('.ph-item', host), home = $('.ph-home', host), todo = $('.ph-todo', host), css = (v) => getComputedStyle(ph).getPropertyValue(v).trim();
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, ms = (v) => (calm ? 1 : parseFloat(css(v)));
  const price = () => SHOP[cur].p + (SHOP[cur].mem ? SHOP[cur].mem[mem][1] : 0);
  function drawItem() {
    const x = SHOP[cur];
    item.innerHTML = `<div class="i-top"><button class="i-back" aria-label="رجوع">${ico('back')}</button><button class="h-cart" data-tab="2" aria-label="السلة">${ico('cart')}<b class="num">${cart}</b></button></div>
      <div class="i-pic pic ${TINT[cur]}">${art(x.k, x.cs[col][1])}<span class="dots"><i class="on"></i><i></i><i></i></span></div>
      <div class="i-body"><h2>${x.n}</h2><p>${x.s}</p><div class="i-ok"><span>${ico('check')}متوفر، يصلك غدًا</span><span>${ico('shield')}كفالة سنة</span></div>
      <h3>اللون: <span>${x.cs[col][0]}</span></h3><div class="i-cols">${x.cs.map((c, i) => `<button data-col="${i}" class="${i === col ? 'on' : ''}" style="--c:${c[1]}" aria-label="${c[0]}"></button>`).join('')}</div>
      ${x.mem ? `<h3>الذاكرة</h3><div class="i-mem">${x.mem.map((m, i) => `<button data-mem="${i}" class="${i === mem ? 'on' : ''}">${m[0]}</button>`).join('')}</div>` : ''}</div>
      <div class="i-buy"><div><small>السعر</small>${amt(price())}</div><button class="i-add"><span>${ico('cart')}أضف إلى السلة</span></button></div>`;
  }
  const rect = (el) => { const a = el.getBoundingClientRect(), b = ph.getBoundingClientRect(), k = b.width / ph.offsetWidth; return { x: (a.left - b.left) / k, y: (a.top - b.top) / k, w: a.width / k, h: a.height / k }; };
  function openItem(i, from) {
    cur = i; col = mem = 0; drawItem(); item.hidden = false; ph.classList.add('in-item');
    if (!from) return;
    const a = rect(from), to = $('.i-pic .art', item), b = rect(to), o = { duration: ms('--slow'), easing: css('--ease'), fill: 'backwards' };
    to.animate([{ transform: `translate(${a.x + a.w / 2 - b.x - b.w / 2}px,${a.y + a.h / 2 - b.y - b.h / 2}px) scale(${a.w / b.w})` }, { transform: 'none' }], o);
    item.animate([{ backgroundColor: 'transparent' }, { backgroundColor: css('--app-bg') }], o);
    $$('.i-top,.i-body > *,.i-buy', item).forEach((el, k) => el.animate([{ opacity: 0, transform: `translateY(${css('--rise')})` }, { opacity: 1, transform: 'none' }], { ...o, duration: ms('--slow') * .8, delay: calm ? 0 : 60 + k * ms('--stagger') }));
  }
  function close() { ph.classList.remove('in-item'); const a = item.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateY(${css('--rise')})` }], { duration: ms('--fast'), easing: 'ease-in' }); a.onfinish = () => (item.hidden = true); }
  function add(b) {
    cart++; const badge = $('.i-top .h-cart b', item), src = $('.i-pic .art', item), a = rect(src), z = rect($('.i-top .h-cart', item)), fly = src.cloneNode(true);
    Object.assign(fly.style, { position: 'absolute', left: a.x + 'px', top: a.y + 'px', width: a.w + 'px', height: a.h + 'px', zIndex: 9, pointerEvents: 'none' }); ph.append(fly);
    b.classList.add('done'); b.innerHTML = `<span>${ico('check')}أُضيف إلى السلة</span>`;
    fly.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${z.x + z.w / 2 - a.x - a.w / 2}px,${z.y + z.h / 2 - a.y - a.h / 2}px) scale(.08)`, opacity: .6 }], { duration: ms('--slow') * 1.2, easing: css('--ease') }).onfinish = () => { fly.remove(); $$('.h-cart b', ph).forEach((x) => (x.textContent = cart)); badge.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.350)' }, { transform: 'scale(1)' }], { duration: ms('--fast') * 1.500, easing: css('--ease') }); };
    setTimeout(() => { if (b.isConnected) { b.classList.remove('done'); b.innerHTML = `<span>${ico('cart')}أضف إلى السلة</span>`; } }, 1800);
  }
  host.onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.p) openItem(+d.p, $('.art', b)); else if (b.matches('.i-back')) close(); else if (b.matches('.i-add')) { if (!b.classList.contains('done')) add(b); }
    else if (d.col) { col = +d.col; drawItem(); $('.i-pic .art', item).animate([{ opacity: .2, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: ms('--fast'), easing: css('--ease') }); }
    else if (d.mem) { mem = +d.mem; drawItem(); }
    else if (d.tab) { const t = +d.tab; if (!item.hidden) { item.hidden = true; ph.classList.remove('in-item'); } $$('.ph-nav button', ph).forEach((n, i) => n.classList.toggle('on', i === t)); home.hidden = !!t; todo.hidden = !t; $('b', todo).textContent = $$('.ph-nav span', ph)[t].textContent; }
  };
  if (open) openItem(0); else if (!calm) $$('.ph-home > *', host).forEach((el, k) => el.animate([{ opacity: 0, transform: `translateY(${css('--rise')})` }, { opacity: 1, transform: 'none' }], { duration: ms('--slow'), delay: k * ms('--stagger'), easing: css('--ease'), fill: 'backwards' }));
}

// ---- The page around the looks ----
const LOOKS = { a: ['أ', 'هادئ', 'أبيض وخطوط رفيعة، والأزرق للفعل الرئيسي وحده. المبلغ المطلوب أسفل الفاتورة، كورقة مكتوبة.'], b: ['ب', 'ناعم', 'بطاقات مستديرة على أرضية زرقاء فاتحة، والمبلغ في بطاقة زرقاء جانبية. والحواف كلها ناعمة.'], c: ['ج', 'جريء', 'أزرق وأصفر الشعار بمساحات كاملة. المبلغ في شريط أصفر يُقرأ من بعيد.'] };
const SCREENS = { pos: ['الكاشير', 1366, 768], st: ['كشف الحساب', 1440, 900], app: ['تطبيق الزبون', 860, 860] };
const STATES = { normal: 'عادي', offline: 'بلا إنترنت', error: 'رقم غير معروف' };
const v = { look: 'a', screen: 'pos' };
function read() { const [l, s, t] = location.hash.slice(1).split('-'); if (LOOKS[l]) v.look = l; if (SCREENS[s]) v.screen = s; pos.state = STATES[t] ? t : 'normal'; }
function show() {
  read(); resetPos(); document.documentElement.dataset.look = v.look; const stage = $('#stage'), [, w, h] = SCREENS[v.screen];
  stage.onclick = stage.oninput = document.onkeydown = null; stage.className = 's-' + v.screen; stage.style.width = w + 'px'; stage.style.height = h + 'px';
  if (v.screen === 'pos') { stage.innerHTML = posHTML(); wirePos(stage); } else if (v.screen === 'st') { stage.innerHTML = stHTML(); wireSt(stage); }
  else { stage.innerHTML = '<div class="ph-host"></div><div class="ph-host"></div>'; phone(stage.children[0]); phone(stage.children[1], true); }
  $$('[data-look-to]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lookTo === v.look)); $$('[data-screen-to]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.screenTo === v.screen));
  $$('[data-state-to]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.stateTo === pos.state)); $('#states').hidden = v.screen !== 'pos'; $('#about').textContent = LOOKS[v.look][2]; fit();
}
let big = false;
function fit() {
  const [, w] = SCREENS[v.screen], narrow = innerWidth < 700, app = v.screen === 'app', whole = ($('#box').clientWidth - 24) / w, stage = $('#stage');
  $('#small').hidden = !narrow || app; $('#big').textContent = big ? 'اعرضها كاملة' : 'كبّر الشاشة';
  if (app && narrow) stage.style.width = '390px';
  stage.style.zoom = app && narrow ? Math.min(1, (innerWidth - 16) / 390) : narrow && big ? .65 : Math.min(1.25, whole);
}
let timer; const notInSample = () => { const o = $('#toast'); o.hidden = false; clearTimeout(timer); timer = setTimeout(() => (o.hidden = true), 2200); };
const FONTS = ['IBM Plex Sans Arabic', 'Readex Pro', 'Alexandria'];
async function fonts() { // a look judged in a fallback font is judged wrongly
  const all = FONTS.flatMap((f) => ['400', '500', '600', '700', ...(f === 'Alexandria' ? ['800'] : [])].map((w) => document.fonts.load(`${w} 16px "${f}"`, 'شامra 0123').then((x) => x.length > 0, () => false)));
  const ok = await Promise.race([Promise.all(all).then((x) => x.every(Boolean)), new Promise((d) => setTimeout(d, 8000, false))]); $('#nofont').hidden = ok;
}
const go = (o) => { const n = { look: v.look, screen: v.screen, state: pos.state, ...o }; location.hash = [n.look, n.screen, ...(n.screen === 'pos' && n.state !== 'normal' ? [n.state] : [])].join('-'); };
document.addEventListener('DOMContentLoaded', async () => {
  $('#looks').innerHTML = Object.entries(LOOKS).map(([k, l]) => `<button data-look-to="${k}"><b>${l[0]}</b> ${l[1]}</button>`).join('');
  $('#screens').innerHTML = Object.entries(SCREENS).map(([k, s]) => `<button data-screen-to="${k}">${s[0]}</button>`).join('');
  $('#states').innerHTML = Object.entries(STATES).map(([k, s]) => `<button data-state-to="${k}">${s}</button>`).join('');
  $('#bar').onclick = (e) => { const d = e.target.closest('button')?.dataset; if (!d) return; if (d.lookTo) go({ look: d.lookTo }); if (d.screenTo) go({ screen: d.screenTo }); if (d.stateTo) go({ state: d.stateTo }); };
  document.addEventListener('click', (e) => { if (e.target.closest('[data-todo]')) { e.preventDefault(); notInSample(); } });
  $('#big').onclick = () => { big = !big; fit(); }; await fonts();
  addEventListener('hashchange', () => { big = false; show(); }); addEventListener('resize', fit); show();
});
