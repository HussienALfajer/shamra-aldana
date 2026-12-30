// The page that shows every component in every state. Sample data only.
// One style: ico('print'). Three styles that follow the state of the button around it: live('home').
const svg = (n, body, cls) => `<svg class="ico ${cls}${SOLAR[n].mirror ? ' mirror' : ''}" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
const ico = (n, style = 'linear', size = '') => svg(n, SOLAR[n].s[style], size);
const live = (n, size = '') => svg(n, `<g class="rest">${SOLAR[n].s.linear}</g><g class="over">${SOLAR[n].s['bold-duotone']}</g><g class="on">${SOLAR[n].s.bold}</g>`, size);
const ltr = (s) => `<bdi>${s}</bdi>`;
const amt = (n, cur = 'ل.س', cls = '') => `<span class="amt ${cls}">${ltr(n)} <i>${cur}</i></span>`;
const chip = (kind, icon, word) => `<span class="chip ${kind}">${ico(icon, 'bold', 's')}${word}</span>`;
let n = 0;
const sec = (title, text, body) => `<section id="s${++n}"><h2>${title}</h2><p>${text}</p>${body}</section>`;
const card = (title, body) => `<div class="card"><h3>${title}</h3>${body}</div>`;
const sw = (bg, fg, name, use) => `<div class="sw" style="background:var(--${bg});color:var(--${fg})"><b>${name}</b><small>${use}</small></div>`;
const field = (label, inner, note = '', cls = '') => `<label class="field ${cls}"><span>${label}</span>${inner}${note ? `<small>${note}</small>` : ''}</label>`;
const note = (kind, icon, head, text, btn = '') => `<div class="note ${kind}">${ico(icon, 'bold')}<div><b>${head}</b>${text}</div>${btn && `<button class="btn quiet">${btn}</button>`}</div>`;
const blank = (icon, head, text, btn = '', style = 'bold-duotone') => `<div class="card"><div class="blank">${ico(icon, style, 'l')}<b>${head}</b>${text}${btn ? `<button class="btn">${btn}</button>` : ''}</div></div>`;
const ibtn = (icon, tip, cls = '', key = '') => `<button class="ibtn ${cls}" aria-label="${tip}" data-tip="${tip}"${key && ` data-key="${key}"`}>${live(icon)}</button>`;
const seg = (label, names, attr = () => '') => `<span class="seg" role="radiogroup" aria-label="${label}">${names.map((x, i) => `<button role="radio" aria-checked="${!i}" tabindex="${i ? -1 : 0}" ${attr(i)}>${x}</button>`).join('')}</span>`;
const wide = (table) => `<div class="wide"><div class="scroll">${table}</div><span class="more">${ico('next', 'linear', 'm')}</span></div>`;
const PIC = {
  phone: '<rect x="62" y="16" width="76" height="168" rx="16" fill="#2B3350"/><rect x="70" y="26" width="40" height="42" rx="12" fill="#151A2E"/><circle cx="81" cy="38" r="6" fill="#5E7BE6"/><circle cx="99" cy="38" r="6" fill="#5E7BE6"/><circle cx="81" cy="56" r="6" fill="#5E7BE6"/>',
  watch: '<path d="M76 58l5-40h38l5 40ZM76 142l5 40h38l5-40Z" fill="#232A44"/><rect x="58" y="52" width="84" height="96" rx="24" fill="#3A4260"/><rect x="66" y="60" width="68" height="80" rx="17" fill="#0B0E18"/><path d="M80 114a23 23 0 1 1 40 0" fill="none" stroke="#F2CE36" stroke-width="6" stroke-linecap="round"/>',
  buds: '<rect x="50" y="92" width="100" height="74" rx="30" fill="#fff"/><path d="M50 122h100" stroke="#B9C2DA" stroke-width="4"/><circle cx="78" cy="66" r="17" fill="#fff"/><circle cx="122" cy="66" r="17" fill="#fff"/><path d="M78 70v32M122 70v32" stroke="#fff" stroke-width="13" stroke-linecap="round"/>',
};
const tile = (pic, tint, name, price, i) => `<button class="tile enter" style="--tint:${tint};--i:${i}"><span class="pic"><svg viewBox="0 0 200 200" aria-hidden="true">${PIC[pic]}</svg></span><b>${name}</b>${amt(price)}</button>`;
const ROWS = [
  ['02/12/2026', 'فاتورة بيع', 'B1-2316', '64,800', '', '175,800', chip('good', 'done', 'مرحّلة')],
  ['09/12/2026', 'سند قبض', 'R-1066', '', '25,000', '150,800', chip('good', 'done', 'مرحّل')],
  ['14/12/2026', 'شيك وارد', 'C-0052', '', '12,000', '138,800', chip('warn', 'waiting', 'برسم التحصيل')],
  ['19/12/2026', 'فاتورة بيع', 'B1-2371', '52,700', '', '191,500', chip('wait', 'unsent', 'تنتظر الإرسال')],
];
// Every state of everything that can be pressed. The states are written in, so that they can be seen side by side.
const STATES = ['عادي', 'المؤشر فوقه', 'مضغوط', 'بلوحة المفاتيح', 'مختار أو حالي', 'مختار والمؤشر فوقه', 'معطّل'];
const at = ['', 'data-hovered', 'data-hovered data-pressed', 'data-focus-visible'];
const btnRow = (cls, text) => [...at.map((a) => `<button class="btn ${cls}" ${a}>${text}</button>`), '', '', `<button class="btn ${cls}" disabled>${text}</button>`];
const HOVER = [
  ['الزر الرئيسي', btnRow('main', 'حفظ')], ['الزر العادي', btnRow('', 'إضافة مادة')], ['الزر النصي', btnRow('quiet', 'عرض الكل')], ['زر الإلغاء', btnRow('cancel is-danger', 'إلغاء الفاتورة')],
  ['زر بأيقونة', [...at, 'aria-pressed="true"', 'aria-pressed="true" data-hovered', 'disabled'].map((a) => `<button class="ibtn" aria-label="تنبيهات" ${a}>${live('bell')}</button>`)],
  ['بند في القائمة', [...at, 'aria-current="page"', 'aria-current="page" data-hovered'].map((a) => `<span class="nav"><button ${a}>${live('debts')}الديون</button></span>`)],
  ['خيار', [...at, 'aria-checked="true"', 'aria-checked="true" data-hovered'].map((a) => `<span class="seg"><button ${a}>الليرة</button></span>`)],
  ['حقل', [...at.map((a, i) => (i === 2 ? '' : `<span class="box" ${a}><input value="محلات النور" aria-label="مثال"></span>`)), '', '', '<span class="box"><input value="محلات النور" aria-label="مثال" disabled></span>']],
  ['سطر جدول', [...at, 'aria-selected="true"', 'aria-selected="true" data-hovered'].map((a) => `<table class="table"><tbody><tr ${a}><td>فاتورة</td><td>${ltr('64,800')}</td></tr></tbody></table>`)],
  ['حقل فيه خطأ', at.map((a, i) => (i === 2 ? '' : `<span class="field wrong"><span class="box" ${a}><input value="86123405" aria-label="مثال"></span></span>`))],
  ['زر فوق لون الشركة', at.map((a) => `<span class="on-brand" style="display:inline-block;padding:6px;border-radius:var(--r-row)"><button class="btn quiet" ${a}>عرض الكل</button></span>`)],
  ['مربع اختيار', [...at.map((a) => [a, '']), ['', 'checked'], ['data-hovered', 'checked'], ['', 'disabled']].map(([a, c]) => `<label class="check" ${a}><input type="checkbox" ${c}>نسختان</label>`)],
  ['مفتاح', [...at.map((a) => [a, '']), ['', 'checked'], ['data-hovered', 'checked'], ['', 'disabled']].map(([a, c]) => `<label class="switch" ${a}><input type="checkbox" ${c}>مسموح</label>`)],
  ['بند في قائمة تُفتح', [...at, 'aria-selected="true"', 'aria-selected="true" data-hovered', 'aria-disabled="true"'].map((a) => `<div class="menu" style="min-width:0;padding:0;box-shadow:none"><div role="option" ${a}>${ico('print')}طباعة</div></div>`)],
  ['نافذة مفتوحة', [...at.map((a) => [a, '']), ['', 'on'], ['data-hovered', 'on']].map(([a, c]) => `<span class="tabs"><span class="${c}" style="background:${c ? 'var(--brand-soft)' : 'var(--soft)'}"><button ${a}>فاتورة</button></span></span>`)],
  ['زر الكمية', at.map((a) => `<span class="qty"><button aria-label="زيادة" ${a}>${ico('plus')}</button></span>`)],
  ['سطر على الهاتف', at.map((a) => `<div class="list"><button ${a}><b>الشام</b>${ltr('31,200')}<small>متأخر</small>${ico('next')}</button></div>`)],
  ['بطاقة منتج', at.map((a) => `<div data-surface="app"><button class="tile" ${a}><span class="pic"></span><b>سماعة</b></button></div>`)],
  ['رابط', at.map((a) => `<a class="link" ${a}>${ltr('B1-2316')}</a>`)],
];

document.querySelector('#page').innerHTML = [
  sec('الألوان', 'اللون الأول، وهو أزرق شمرا، للفعل الرئيسي والمكان الحالي. الثاني، وهو أصفرها، خلفية للنص الداكن فقط. الأحمر والأخضر يأتيان دائمًا مع كلمة.',
    `<div class="card g" style="--w:180px">${sw('brand', 'on-brand', 'اللون الأول', 'الفعل الرئيسي')}${sw('accent', 'on-accent', 'اللون الثاني', 'الباقي للزبون، والعدّادات')}${sw('brand-soft', 'brand', 'المختار', 'السطر المختار')}${sw('soft', 'ink', 'خلفية خفيفة', 'رأس الجدول ومجموعه')}${sw('good-soft', 'good', 'تمّ', 'حُفظ أو رُحّل')}${sw('warn-soft', 'warn', 'انتبه', 'ينتظر شيئًا')}${sw('wait-soft', 'wait', 'ينتظر الإرسال', 'حُفظ هنا ولم يُرسل')}${sw('bad-soft', 'bad', 'خطأ', 'خطأ أو تأخر')}${sw('off', 'on-off', 'معطّل', 'لا يعمل الآن')}</div>`),
  sec('الخط', 'الخط Readex Pro، وأصغر نص 12. أرقام الجداول وحدها بخط Figtree، لأن خاناته متساوية فتقف تحت بعضها.',
    `<div class="card ty"><p>${amt('31,600', 'ل.س', 'due')}<small>المطلوب في الكاشير، 54</small></p><p>${amt('186,000', 'ل.س', 'fig')}<small>رقم في بطاقة، 26</small></p><p><span style="font:700 var(--t-title)">كشف حساب محلات النور</span><small>عنوان الشاشة، 21</small></p><p><span style="font:600 var(--t-lead)">أعمار الديون</span><small>عنوان بطاقة، 16</small></p><p><span>هاتف وسماعة مع علبة شحن</span><small>نص عادي، 14</small></p><p><span style="font:var(--t-note)">آخر تحديث للسعر الساعة ${ltr('08:40')}</span><small>ملاحظة، 12</small></p></div>`),
  sec('الأيقونات', 'أيقونات سولار. للمعنى الواحد أيقونة واحدة في كل الشاشات، ولكل نمط من الأنماط الستة عمل محدد.',
    `<div class="card g" style="--w:170px">${[['linear', 'خطّي', 'الأصل: في الأزرار والحقول والقوائم'], ['bold-duotone', 'ممتلئ بدرجتين', 'المؤشر فوقه، ورسم الشاشة الفارغة'], ['bold', 'ممتلئ', 'المكان الحالي، وحالة المستند والرسالة'], ['line-duotone', 'خطّي بدرجتين', 'عنوان البطاقة، هادئ لا يُضغط'], ['broken', 'متقطّع', 'شيء انقطع: لا إنترنت، أو لم يُحمَّل'], ['outline', 'محيط', 'الطباعة والملفات المصدّرة']].map((x) => `<div class="st">${ico('stock', x[0], 'l')}<b>${x[1]}</b><small>${x[2]}</small></div>`).join('')}</div>
    <div class="card" style="margin-top:12px"><div class="row" style="justify-content:space-between"><h3 style="margin:0">القاموس: ${ltr(Object.keys(SOLAR).length)} معنى</h3>${seg('نمط الأيقونات', ['خطّي', 'بدرجتين', 'ممتلئ', 'خطّي بدرجتين', 'متقطّع', 'محيط'], (i) => `data-style="${['linear', 'bold-duotone', 'bold', 'line-duotone', 'broken', 'outline'][i]}"`)}</div><div id="dict"></div></div>`),
  sec('المؤشر والضغط', 'كل ما يُضغط يتغير تحت المؤشر، وما لا يُضغط لا يتغير. الطبقة نفسها في كل مكان: خفيفة عند الوقوف، وأقوى عند الضغط.',
    `<div class="card">${wide(`<table class="states"><thead><tr><th></th>${STATES.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${HOVER.map(([name, cells]) => `<tr><th>${name}</th>${STATES.map((_, i) => `<td><div inert>${cells[i] || '<span class="none" title="لا ينطبق">–</span>'}</div></td>`).join('')}</tr>`).join('')}</tbody></table>`)}</div>
    <div class="g" style="--w:300px;margin-top:12px"><div class="card"><h3>جرّبه: زر بأيقونة وحدها</h3><div class="row">${ibtn('print', 'طباعة', '', 'Ctrl+P')}${ibtn('export', 'تصدير إلى Excel')}${ibtn('refresh', 'تحديث')}${ibtn('cancel', 'إلغاء الفاتورة', 'is-danger')}</div><p class="lbl" style="margin:8px 0 0">يظهر اسمه بعد نصف ثانية، وفورًا مع لوحة المفاتيح. ${ltr('Esc')} يخفيه.</p></div>
    <div class="card"><h3>جرّبه: قائمة بالأسهم</h3><div class="menu" role="menu" aria-label="أفعال الفاتورة" style="box-shadow:none;padding:0"><div role="menuitem" tabindex="0">${ico('open')}فتح الفاتورة<kbd>Enter</kbd></div><div role="menuitem" tabindex="-1">${ico('print')}طباعة<kbd>Ctrl+P</kbd></div><div role="menuitem" tabindex="-1" aria-disabled="true">${ico('return')}مرتجع<small>أُرجعت كلها</small></div><hr><div role="menuitem" tabindex="-1" class="is-danger">${ico('cancel')}إلغاء الفاتورة</div></div></div>
    <div class="card"><h3>جرّبه: اختيار زبون</h3>${field('الزبون', `<span class="box">${ico('search')}<input value="محل" role="combobox" aria-expanded="true" aria-controls="opts"></span>`)}<div class="menu" id="opts" role="listbox" aria-label="الزبائن" style="box-shadow:none;padding:6px 0 0"><div role="option" tabindex="0" aria-selected="true"><span>محلات النور</span><small>عليه ${amt('191,500')}</small>${ico('tick')}</div><div role="option" tabindex="-1" aria-selected="false"><span>محلات الشام</span><small>لا دين عليه</small></div></div></div></div>`),
  sec('المبالغ', 'كل مبلغ معه عملته. الليرة بلا كسور والدولار بخانتين. لا يُختصر رقم، ولا تُجمع العملتان في رقم واحد.',
    `<div class="g"><div class="card on-brand"><span class="lbl">عليه بالليرة</span>${amt('191,500', 'ل.س', 'fig')}</div><div class="card"><span class="lbl">عليه بالدولار</span>${amt('620.00', '$', 'fig')}</div><div class="card"><span class="lbl">المتأخر من دين الليرة</span>${amt('74,000', 'ل.س', 'fig is-bad')}<span class="lbl">أقدم فاتورة تأخرت ${ltr(27)} يومًا</span></div><div class="card"><span class="lbl">مبلغ محفوظ بسعره</span>${amt('200.00', '$', 'fig')}<span class="lbl">يعادل ${amt('24,000')} بسعر ${ltr(120)}</span></div></div>`),
  sec('الأزرار', 'زر رئيسي واحد في الشاشة. الفاتورة المرحّلة لا تُحذف. تُلغى بقيد عكسي وتبقى ظاهرة.',
    `<div class="card"><div class="row"><button class="btn main">${ico('print')}حفظ وطباعة <kbd>F9</kbd></button><button class="btn">${ico('add')}إضافة مادة</button><button class="btn quiet">عرض الكل</button><button class="btn cancel is-danger">${ico('cancel')}إلغاء الفاتورة</button></div><div class="row"><button class="btn main" aria-busy="true">يُحفظ الآن</button><button class="btn" disabled>حفظ وطباعة</button><span class="lbl">الزر المعطّل بجانبه دائمًا سبب: بقي ${amt('720')}</span></div><div class="row"><div class="card on-brand row"><button class="btn main">شاهد الهاتف</button><button class="btn">زر عادي</button><button class="btn quiet">عرض الكل</button></div><span class="lbl">الأزرار فوق لون الشركة</span></div></div>`),
  sec('الحقول', 'الاسم فوق الحقل دائمًا. الخطأ تحت الحقل، ويقول ماذا تفعل.',
    `<div class="card g">${field('اسم الزبون', '<span class="box"><input value="محلات النور"></span>')}${field('المقبوض بالدولار', '<span class="box money"><input inputmode="decimal" value="200.00"><i>$</i></span>', `يعادل ${amt('24,000')}`)}${field('رقم IMEI', '<span class="box"><input dir="ltr" inputmode="numeric" value="86123405001"></span>', 'الرقم ناقص 4 خانات. امسحه من العلبة مرة ثانية.', 'wrong')}${field('المستودع', `<span class="box"><select><option>مستودع المحل</option><option>المستودع الرئيسي</option></select>${ico('down')}</span>`)}${field('بحث', `<span class="box">${ico('search')}<input placeholder="زبون، فاتورة، IMEI"></span>`)}${field('سعر النشرة', '<span class="box money"><input value="120" disabled><i>ل.س</i></span>', 'يتغير من نشرة سعر الصرف فقط.')}${field('حقل فيه المؤشر', '<span class="box" data-focus-visible><input value="محلات"></span>', 'هكذا يظهر أين تكتب الآن.')}<label class="check"><input type="checkbox" checked>اطبع نسختين</label><label class="switch"><input type="checkbox" role="switch" checked>البيع بالدين مسموح</label></div>`),
  sec('الجدول', 'سطر بارتفاع 30 في المحاسبة، وبحث تحت كل عمود، ورقم المستند يفتح أصله. أفعال السطر تظهر تحت المؤشر، والنقاط الثلاث ظاهرة دائمًا.',
    `<div class="card">${wide(`<table class="table"><caption class="sr">كشف حساب محلات النور</caption><thead><tr><th aria-sort="ascending"><button class="sort">التاريخ${ico('up', 'linear', 's')}</button></th><th><button class="sort">النوع${ico('sort', 'linear', 's')}</button></th><th>الرقم</th><th class="m">عليه</th><th class="m">له</th><th class="m">الرصيد</th><th>الحالة</th><th><span class="sr">أفعال</span></th></tr></thead><tbody><tr class="filter"><td><input placeholder="بحث" aria-label="بحث في التاريخ"></td><td><input placeholder="بحث" aria-label="بحث في النوع"></td><td><input placeholder="بحث" aria-label="بحث في الرقم"></td><td></td><td></td><td></td><td></td><td></td></tr><tr class="open"><td>${ltr('01/12/2026')}</td><td colspan="4">رصيد سابق</td><td class="m"><b>${ltr('111,000')}</b></td><td></td><td></td></tr>${ROWS.map((r, i) => `<tr aria-selected="${i === 3}" tabindex="${i === 3 ? 0 : -1}"><td>${ltr(r[0])}</td><td>${r[1]}</td><td><a href="#">${ltr(r[2])}</a></td><td class="m">${ltr(r[3])}</td><td class="m">${ltr(r[4])}</td><td class="m"><b>${ltr(r[5])}</b></td><td>${r[6]}</td><td class="do"><span class="soon">${ibtn('open', 'فتح')}${ibtn('print', 'طباعة')}</span>${ibtn('more', 'أفعال أخرى')}</td></tr>`).join('')}</tbody><tfoot><tr><td colspan="3">المجموع والرصيد، بالليرة السورية</td><td class="m">${ltr('117,500')}</td><td class="m">${ltr('37,000')}</td><td class="m"><b>${ltr('191,500')}</b></td><td></td><td></td></tr></tfoot></table>`)}<p style="margin:14px 0 0">الاسم الطويل يُقصّ بنقاط، ويظهر كاملًا عند الوقوف عليه أو فتحه: <b class="clip" tabindex="0" data-tip="محلات النور للاتصالات والإكسسوارات، أبو عبد الرحمن">محلات النور للاتصالات والإكسسوارات، أبو عبد الرحمن</b></p></div>`),
  sec('حالة المستند', 'كلمة مع رمز، فلا يعتمد أحد على اللون وحده.',
    `<div class="card row">${chip('', 'draft', 'مسودة')}${chip('', 'held', 'معلّقة')}${chip('good', 'done', 'مرحّلة')}${chip('wait', 'unsent', 'تنتظر الإرسال')}${chip('warn', 'waiting', 'برسم التحصيل')}${chip('bad', 'late', 'متأخرة 27 يومًا')}${chip('bad', 'void', 'ملغاة')}</div>`),
  sec('الرسائل', 'ماذا حدث، ثم ماذا تفعل الآن.',
    `<div class="card g" style="--w:340px">${note('bad', 'error', 'لا توجد مادة بهذا الرقم', 'امسح مرة ثانية، أو اكتب اسم المادة.', 'اكتب الاسم')}${note('warn', 'offline', 'لا إنترنت', 'البيع مستمر، و3 فواتير تنتظر الإرسال.')}${note('good', 'done', 'حُفظ سند القبض', `رقمه ${ltr('R-1067')}، بقيمة ${amt('25,000')}، والرصيد الآن ${amt('166,500')}.`)}${note('', 'info', 'سعر الدولار تغيّر اليوم', 'الفواتير الجديدة تأخذ السعر الجديد، والقديمة لا تتغير.')}</div>`),
  sec('حالات الشاشة', 'لا شاشة فارغة بلا تفسير.',
    `<div class="g" style="--w:300px">${blank('empty', 'لا فواتير اليوم', 'أول فاتورة تحفظها تظهر هنا.', 'فاتورة جديدة')}<div class="card" role="status"><h3>يُحمَّل كشف الحساب</h3><div class="g" style="--w:100%">${[92, 78, 85, 60, 72].map((w) => `<span class="bone" style="width:${w}%"></span>`).join('')}</div></div>${blank('failed', 'لم يُحمَّل كشف الحساب', 'لم يصل رد من الخادم، ولم يتغير شيء في الحساب.', 'حاول مرة ثانية', 'broken')}${blank('locked', 'هذه الشاشة ليست ضمن صلاحياتك', 'اطلبها من المدير إن كنت تحتاجها.')}${blank('offline', 'هذه الشاشة تحتاج إنترنت', 'الكاشير يعمل كالمعتاد. تفتح الشاشة وحدها عند عودة الاتصال.', '', 'broken')}${blank('search', 'لا نتيجة تطابق البحث', 'جرّب جزءًا من الاسم أو الرقم.', 'أفرغ البحث')}</div>`),
  sec('النافذة والتنقل', 'النافذة تسأل قبل ما لا يُرجَع عنه، وزرها يقول الفعل باسمه.',
    `<div class="g" style="--w:320px"><div class="scrim" style="border-radius:var(--r-card)"><div class="dialog"><h3>إلغاء الفاتورة ${ltr('B1-2371')}؟</h3><p>تبقى الفاتورة ظاهرة وعليها كلمة «ملغاة». يُسجَّل قيد عكسي بقيمة ${amt('52,700')}، وتعود الأجهزة الأربعة إلى المخزون.</p>${field('السبب', '<span class="box"><input placeholder="مثال: خطأ في اسم الزبون"></span>')}<div class="acts"><button class="btn cancel is-danger">ألغِ الفاتورة</button><button class="btn quiet">إبقاء الفاتورة</button></div></div></div><div class="card"><nav class="nav" aria-label="مثال القائمة"><button>${live('home')}الرئيسية</button><button>${live('sales')}البيع</button><button aria-current="page">${live('debts')}الديون<span class="count">3</span></button><button>${live('stock')}المخزون</button><button>${live('reports')}التقارير</button></nav></div><div><div class="tabs"><span><button>الرئيسية</button></span><span class="on"><button aria-current="page">كشف حساب: محلات النور</button><button aria-label="أغلق كشف حساب محلات النور">${ico('close', 'linear', 's')}</button></span><span><button>فاتورة جملة</button><button aria-label="أغلق فاتورة جملة">${ico('close', 'linear', 's')}</button></span></div><p class="row">${seg('العملة', ['حساب الليرة', 'حساب الدولار'])}</p></div></div>`),
  sec('الكاشير', 'كل شيء أكبر، ولا يتحرك شيء وحده. الباقي للزبون بالأصفر، والناقص بالأحمر مع ما يجب فعله.',
    `<div data-surface="till" class="g duo"><div class="card">${wide(`<table class="table"><thead><tr><th>المادة</th><th>الكمية</th><th class="m">السعر</th><th class="m">الإجمالي</th></tr></thead><tbody>${[['سماعة لاسلكية مع علبة شحن', 1, '1,800', '1,800'], ['شاحن سريع 33 واط مع كبل', 2, '960', '1,920']].map((x, i) => `<tr aria-selected="${!!i}" tabindex="${i ? 0 : -1}"><td><b>${x[0]}</b></td><td><span class="qty"><button aria-label="زيادة الكمية">${ico('plus')}</button>${ltr(x[1])}<button aria-label="إنقاص الكمية">${ico('minus')}</button></span></td><td class="m">${ltr(x[2])}</td><td class="m"><b>${ltr(x[3])}</b></td></tr>`).join('')}</tbody></table>`)}</div><div style="display:grid;gap:12px"><div class="card on-brand"><span class="lbl">المطلوب</span>${amt('3,720', 'ل.س', 'due')}</div><div class="change"><span class="lbl">إذا دفع ${ltr('4,000')}: الباقي للزبون</span>${amt('280')}</div><div class="change short"><span class="lbl">إذا دفع ${ltr('3,000')}: بقي على الزبون</span>${amt('720')}أكمل المبلغ، أو اختر زبونًا ليُسجَّل دينًا.</div><button class="btn main">${ico('print')}حفظ وطباعة <kbd>F9</kbd></button><span>فواتير معلّقة <span class="count">2</span></span></div></div>`),
  sec('المدير على الهاتف', 'قائمة بدل الجدول العريض. الضغط على أي رقم يفتح أصله.',
    `<div data-surface="manager" style="max-width:420px;display:grid;gap:12px"><div class="card on-brand"><span class="lbl">مبيعات اليوم بالليرة</span>${amt('412,300', 'ل.س', 'fig')}</div><div class="card"><h3 class="row">${ico('late', 'line-duotone', 'm')}ديون متأخرة</h3><ul class="list">${[['محلات النور للاتصالات والإكسسوارات، أبو عبد الرحمن', 'متأخر 27 يومًا', '74,000'], ['مركز الشام للهواتف', 'متأخر 12 يومًا', '31,200']].map((x) => `<li><button><b class="clip" style="--clip:100%">${x[0]}</b>${amt(x[2], 'ل.س', 'is-bad')}<small>${x[1]}</small>${ico('next')}</button></li>`).join('')}</ul></div></div>`),
  sec('تطبيق الزبون', 'هنا تأتي الحركة: البطاقات تدخل واحدة بعد الأخرى، ترتفع قليلًا تحت المؤشر، وتنكمش تحت الإصبع. الكاشير والمحاسبة بلا حركة تقريبًا.',
    `<div data-surface="app"><div class="g" id="tiles" style="--w:158px;max-width:760px"></div><p><button class="btn" id="again">أعد الحركة</button></p></div>`),
].join('');

const $ = (s) => document.querySelector(s);
const tiles = () => ($('#tiles').innerHTML = tile('phone', '#D5DEFB', 'ريدمي نوت 14 برو', '27,600', 0) + tile('buds', '#FBEBA8', 'سماعة لاسلكية مع علبة شحن', '1,800', 1) + tile('watch', '#CFE9E2', 'ساعة ذكية مقاومة للماء', '4,200', 2));
tiles(); $('#again').onclick = tiles;
// Another company: only the first block of tokens.css changes.
const OTHER = { '--brand': '#0E6E5C', '--on-brand': '#FFFFFF', '--accent': '#F4A259', '--on-accent': '#17204A', '--font': '"IBM Plex Sans Arabic", Tahoma, sans-serif' };
const dict = (style = 'linear') => { const by = {}; for (const [k, v] of Object.entries(SOLAR)) (by[v.group] ||= []).push(`<div>${ico(k, style, 'm')}<span>${v.ar}<small dir="ltr">${v.solar}</small></span></div>`); $('#dict').innerHTML = Object.entries(by).map(([g, l]) => `<h4>${g}</h4><div class="dict">${l.join('')}</div>`).join(''); };
dict();
const choose = (t) => {
  t.parentElement.querySelectorAll('[role=radio]').forEach((b) => { b.setAttribute('aria-checked', b === t); b.tabIndex = b === t ? 0 : -1; }); t.focus();
  if ('co' in t.dataset) for (const [k, v] of Object.entries(OTHER)) t.dataset.co ? document.documentElement.style.setProperty(k, v) : document.documentElement.style.removeProperty(k);
  if (t.dataset.style) dict(t.dataset.style);
};
document.addEventListener('click', (e) => { const t = e.target.closest('[role=radio]'); if (t) choose(t); if (e.target.closest('.table a')) e.preventDefault(); act(e.target); });

// Enough behaviour to try the samples: choose an option or a row, sort, move in the menus.
const only = (list, name, x) => list.forEach((y) => { y.setAttribute(name, y === x); if (y.hasAttribute('tabindex')) y.tabIndex = y === x ? 0 : -1; });
function act(el) {
  const opt = el.closest('[role=option]:not([inert] *)'), row = !el.closest('button, a, input') && el.closest('.table tr[aria-selected]:not([inert] *)'), go = el.closest('.nav button, .tabs button:first-child'), sort = el.closest('.sort');
  if (opt) { const all = [...opt.parentElement.children]; const tick = opt.parentElement.querySelector('.ico'); only(all, 'aria-selected', opt); opt.append(tick); $('[role=combobox]').value = opt.firstElementChild.textContent; }
  if (row) only([...row.parentElement.querySelectorAll('[aria-selected]')], 'aria-selected', row);
  if (go) { const box = go.closest('.nav, .tabs'); box.querySelector('[aria-current]').removeAttribute('aria-current'); go.setAttribute('aria-current', 'page'); box.querySelectorAll(':scope > span').forEach((x) => x.classList.toggle('on', x.contains(go))); }
  if (sort) {
    const th = sort.closest('th'), up = th.getAttribute('aria-sort') !== 'ascending', key = (r) => r.cells[th.cellIndex].textContent.split('/').reverse().join(''), body = th.closest('table').tBodies[0];
    th.parentElement.querySelectorAll('.sort').forEach((b) => { const me = b === sort; b.parentElement.toggleAttribute('aria-sort', me); if (me) th.setAttribute('aria-sort', up ? 'ascending' : 'descending'); b.querySelector('.ico').outerHTML = ico(me ? (up ? 'up' : 'down') : 'sort', 'linear', 's'); });
    [...body.querySelectorAll('[aria-selected]')].sort((a, b) => key(a).localeCompare(key(b), 'ar') * (up ? 1 : -1)).forEach((r) => body.append(r));
  }
}

// What React Aria does in the real screens: the state attributes, the arrow keys and the tip. Here only so that this page can be tried.
const HIT = '.btn, .ibtn, .seg button, .nav button, .tabs button, .list button, .qty button, .menu [role], .sort, .check, .switch, .tile, .box, .link, .table a, .filter input, .table tbody tr:not(.filter, .open)';
const off = (x) => x.matches(':disabled, [aria-disabled=true], [aria-busy=true]') || (x.matches('.box') && x.querySelector(':disabled'));
const chain = (el) => { const l = []; for (let x = el?.closest?.(HIT); x; x = x.parentElement?.closest(HIT)) if (!off(x) && !x.closest('[inert]')) l.push(x); return l; };
const mark = (name, list) => { document.querySelectorAll(`[${name}]`).forEach((x) => x.closest('[inert]') || list.includes(x) || x.removeAttribute(name)); list.forEach((x) => x.setAttribute(name, '')); };
document.addEventListener('pointerover', (e) => { if (e.pointerType === 'mouse') { mark('data-hovered', chain(e.target)); const t = e.target.closest('[data-tip]'); if (t || !tipFor?.matches(':focus-visible')) tip(t, true); /* a page that scrolls under a still mouse must not close the keyboard's tip */ } });
document.documentElement.addEventListener('pointerleave', () => { mark('data-hovered', []); tip(); });
document.addEventListener('pointerdown', (e) => { mark('data-pressed', chain(e.target).slice(0, 1)); tip(); });
for (const x of ['pointerup', 'pointercancel']) document.addEventListener(x, () => mark('data-pressed', []));
let tipFor, tipBox, tipTimer;
function tip(el, wait) {
  if (el === tipFor && el) return;
  clearTimeout(tipTimer); const open = !!tipBox; tipBox?.remove(); tipFor?.removeAttribute('aria-describedby'); tipBox = null; tipFor = el;
  if (!el || el.matches('.clip') && el.scrollWidth <= el.clientWidth) return;
  tipTimer = setTimeout(() => {
    tipBox = Object.assign(document.createElement('div'), { className: 'tip', id: 'tip', innerHTML: el.dataset.tip + (el.dataset.key ? `<kbd>${el.dataset.key}</kbd>` : '') }); tipBox.role = 'tooltip'; document.body.append(tipBox); el.setAttribute('aria-describedby', 'tip');
    place();
  }, wait && !open ? parseFloat(getComputedStyle(el).getPropertyValue('--tip-wait')) : 0);
}
function place() {
  if (!tipBox) return;
  const a = tipFor.getBoundingClientRect(), b = tipBox.getBoundingClientRect();
  tipBox.style.left = `${Math.max(8, Math.min(innerWidth - b.width - 8, a.left + (a.width - b.width) / 2))}px`; tipBox.style.top = `${a.top - b.height - 6 < 8 ? a.bottom + 6 : a.top - b.height - 6}px`;
}
document.addEventListener('focusin', (e) => tip(e.target.matches(':focus-visible') ? e.target.closest('[data-tip]') : null));
document.addEventListener('scroll', () => (tipFor && tipFor === document.activeElement ? place() : tip()), true);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') return tip();
  const me = e.target, item = '[role=radio], [role=menuitem], [role=option], tr[tabindex]';
  if (me.matches('[role=combobox]') && e.key === 'ArrowDown') { e.preventDefault(); return $('#opts [tabindex="0"]').focus(); }
  if (!me.matches(item)) return;
  if (e.key === 'Enter' || e.key === ' ') { if (!me.matches('[role=radio]')) { e.preventDefault(); act(me); } return; }
  const step = { ArrowLeft: 1, ArrowDown: 1, ArrowRight: -1, ArrowUp: -1, Home: 0, End: 0 }[e.key];
  if (step === undefined) return;
  const all = [...me.closest('[role=radiogroup], [role=menu], [role=listbox], tbody').querySelectorAll(item)].filter((x) => !off(x)), to = e.key === 'Home' ? all[0] : e.key === 'End' ? all.at(-1) : all[(all.indexOf(me) + step + all.length) % all.length];
  e.preventDefault(); if (to.matches('[role=radio]')) choose(to); else { me.tabIndex = -1; to.tabIndex = 0; to.focus(); }
});
// The list of sections
$('#toc').innerHTML = [...document.querySelectorAll('section')].map((x) => `<a href="#${x.id}">${x.querySelector('h2').textContent}</a>`).join('');
const seen = new IntersectionObserver((l) => l.forEach((x) => { if (x.isIntersecting) { $('#toc [aria-current]')?.removeAttribute('aria-current'); const a = $(`#toc [href="#${x.target.id}"]`); a.setAttribute('aria-current', 'true'); $('#toc').scrollTo({ left: a.offsetLeft - $('#toc').clientWidth / 2 }); } }), { rootMargin: '-20% 0px -75%' });
document.querySelectorAll('section').forEach((x) => seen.observe(x));
// Wide tables say that more columns are hidden. The React table will do the same.
const more = () => document.querySelectorAll('.wide').forEach((w) => { const b = w.firstElementChild; w.toggleAttribute('data-more', b.scrollWidth + b.scrollLeft - b.clientWidth > 4); });
document.querySelectorAll('.wide .scroll').forEach((b) => b.addEventListener('scroll', more));
addEventListener('resize', more); more(); document.fonts.ready.then(more);
