# MIG: Data migration from Al-Ameen and Al-Idari (نقل البيانات من الأمين والإداري)

Works on a copy of the data; the two original programs are never touched.

## Phase 1

| ID | Feature | Rule or detail | Arabic name |
| :- | :- | :- | :- |
| MIG-01 | Reading the database | From a backup, or from exported reports if it cannot be read | قراءة قاعدة البيانات |
| MIG-02 | Mapping table | Every old field and where it goes, reviewed by the owner before migration | جدول مطابقة |
| MIG-03 | Duplicates and gaps | A customer or item that exists in both programs | كشف المكرر والناقص |
| MIG-04 | Full history | Old invoices and entries with their original numbers, as far as each program can be read | نقل كامل للتاريخ |
| MIG-05 | Opening balances | Customers, suppliers, cash boxes, stock and partners | أرصدة افتتاحية |
| MIG-06 | Converting the old lira | 100 old = 1 new, keeping the original amount | تحويل الليرة القديمة |
| MIG-07 | Reconciliation report | Record counts and balances before and after; the only accepted difference is zero or an explained one | تقرير مطابقة |
| MIG-08 | Safe re-run | The trial is repeated as often as needed without duplicate records | إعادة النقل بأمان |
| MIG-09 | Every year | Both programs open a new database at year rollover, so all of them are collected and linked | كل السنوات |
| MIG-10 | Quantities computed from invoices | Not from the stored balance, because it can be wrong after rollover | حساب الكميات من الفواتير |
