# UYRN — O‘zbekiston yoshlari tadqiqot tarmog‘i

Zamonaviy, responsive frontend ilova. Backend ulanmagan — barcha ma’lumotlar `src/data/mockData.ts` faylidan olinadi.

## Texnologiyalar

- React 19 + Vite + TypeScript
- Tailwind CSS 3 (navy / gold / cream dizayn tizimi)
- shadcn/ui uslubidagi komponentlar + Radix UI primitivlari
- React Router, react-hook-form, Zod, lucide-react

## Sahifalar

| Yo‘l | Tavsif |
| --- | --- |
| `/` | Bosh sahifa: hero, yo‘nalishlar, 4 bosqich, nashrlar, jamoa |
| `/apply` | Ariza formasi (validatsiya, 500 belgi hisoblagichi, ota-ona roziligi) |
| `/login` | Kirish sahifasi (demo: istalgan email + 6 belgili parol) |
| `/member` | A’zo kabineti: tadqiqot jarayoni, checklist, nashrlar, mentor, guruh |
| `/mentor` | Mentor kabineti: guruhlar, qoralamalar, uchrashuvlar, tezkor fikr |
| `/admin` | Admin panel: arizalar jadvali, filtrlar, tafsilotlar, tasdiqlash / rad etish |

## Ishga tushirish

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
npm run preview
```

## Tuzilma

```text
src/
  components/
    layout/     Header, Footer, AdminSidebar
    ui/         Button, Card, Badge, Input, Select, Dialog, Table, ...
  data/         mockData.ts
  lib/          utils.ts, date.ts
  pages/        Landing, Apply, Login, Member, Mentor, Admin
  types/        User, Application, Group, Submission, Publication
```
