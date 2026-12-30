// Writes icons.js: the Solar icons this system uses, each in the six styles of the set.
// Run after changing the list: node docs/design/icons.build.mjs
// Each line: our name, Solar's name, the meaning in Arabic. A star after Solar's name: mirrored in a right-to-left page.
import { writeFileSync } from 'node:fs';

const LIST = {
  'الأقسام': `
home home-2 الرئيسية
products tag-price المنتجات والأسعار
stock box المخزون
purchases archive-down المشتريات
import ship الاستيراد
sales bag-4 البيع
debts hand-money* الديون
cash safe-2 الصناديق
accounting calculator المحاسبة
partners pie-chart-2 الشركاء
van truck* سيارات التوزيع
store shop-2 المتجر
basket cart-large-2* سلة الزبون
delivery delivery* التوصيل
topup smartphone-update الرصيد والشحن
warranty shield-check الضمان
repair wrench الصيانة
customers users-group-rounded الزبائن
staff user-id* الموظفون
reports chart-square التقارير
settings settings الإعدادات`,
  'الأفعال': `
add add-circle إضافة
plus add زيادة الكمية
minus minus إنقاص الكمية
save diskette حفظ
print printer-minimalistic طباعة
edit pen-2 تعديل
copy copy نسخ
search magnifier بحث
scan barcode-scan مسح الباركود
filter filter تصفية
export export تصدير
share share* مشاركة
refresh refresh تحديث
undo undo-left-round* تراجع
cancel bill-x إلغاء الفاتورة
return bag-x مرتجع
close close إغلاق
more menu-dots أفعال أخرى
show eye إظهار
exit logout-2* خروج`,
  'الحالات': `
done check-circle تمّ
tick check مختار
waiting clock-circle ينتظر
unsent cloud-upload تنتظر الإرسال
offline cloud-off لا إنترنت
held pause-circle معلّقة
draft pen-new-square مسودة
void close-circle ملغاة
late alarm متأخر
alert danger-triangle انتبه
error danger-circle خطأ
info info-circle معلومة
locked lock-keyhole بلا صلاحية
failed server لم يُحمَّل
empty inbox لا شيء بعد
bell bell تنبيهات`,
  'الأشياء': `
invoice bill-list* فاتورة
receipt bill-check سند
document document-text* مستند
cheque file-pen* شيك
money banknote نقدًا
transfer card-transfer حوالة
wallet wallet المحفظة
rate round-transfer-horizontal سعر الصرف
phone smartphone هاتف
watch watch-round ساعة
earphones airbuds-case-open سماعة
charger plug-circle شاحن
warehouse garage مستودع
customer user-rounded زبون
calendar calendar التاريخ
place map-point العنوان`,
  'الاتجاه': `
next alt-arrow-left التالي
back alt-arrow-right السابق
down alt-arrow-down فتح القائمة
up alt-arrow-up إغلاق القائمة
sort sort-vertical ترتيب
open square-arrow-left-up فتح الأصل`,
};
const STYLES = ['linear', 'bold', 'bold-duotone', 'line-duotone', 'broken', 'outline'];

const icons = {};
for (const [group, lines] of Object.entries(LIST)) for (const line of lines.trim().split('\n')) {
  const [, name, solar, star, ar] = line.match(/^(\S+) ([^\s*]+)(\*?) (.+)$/);
  icons[name] = { solar, ar, group, ...(star && { mirror: true }), s: {} };
}
const wanted = [...new Set(Object.values(icons).map((i) => i.solar))];
for (const style of STYLES) for (let i = 0; i < wanted.length; i += 20) {
  const names = wanted.slice(i, i + 20).map((n) => `${n}-${style}`);
  const got = await (await fetch(`https://api.iconify.design/solar.json?icons=${names.join(',')}`)).json();
  if (got.not_found?.length) throw new Error(`Not in Solar: ${got.not_found}`);
  for (const icon of Object.values(icons)) { const b = got.icons[`${icon.solar}-${style}`]?.body; if (b) icon.s[style] = b; }
}
const out = Object.entries(icons).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`).join('\n');
writeFileSync(new URL('icons.js', import.meta.url), `// Made by icons.build.mjs. Do not edit by hand.
// Solar Icon Set by 480 Design, licence CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Size and stroke width are changed in components.css.
const SOLAR = {\n${out}\n};\n`);
console.log(Object.keys(icons).length, 'icons');
