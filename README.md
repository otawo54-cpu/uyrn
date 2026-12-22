# UYRN — O‘zbekiston yoshlari tadqiqot tarmog‘i

Zamonaviy, responsive frontend ilova. Frontend hozircha mock ma’lumot bilan ishlaydi (`src/data/mockData.ts`).

Backend API alohida papkada: [`server/`](server/README.md) — Node.js + Express + TypeScript + MongoDB (Mongoose) + Zod + bcrypt + JWT.

## Backend API

```bash
cd server
npm install
cp .env.example .env   # DATABASE_URL (mongodb://...) va JWT_SECRET ni to‘ldiring
npm run seed           # indekslar + demo ma’lumot
npm run dev            # http://localhost:4000/api/health
```

To‘liq yo‘riqnoma va endpointlar jadvali: [`server/README.md`](server/README.md).

Dev rejimida Vite `/api` so‘rovlarini `http://localhost:4000` ga proksi qiladi. Backend alohida terminalda ishlasin:

```bash
cd server && npm run dev
```

Login: `/login`. Kirgandan keyin rolga qarab yo‘naltiradi: admin → `/admin`, mentor → `/mentor`, a’zo → `/member`. Demo loginlar (seed):

| Email | Parol | Rol |
| --- | --- | --- |
| `admin@uyrn.uz` | `Admin123!` | ADMIN |
| `mentor@uyrn.uz` | `Mentor123!` | MENTOR |
| `member@uyrn.uz` | `Member123!` | MEMBER |

Boshqa API manzili uchun `VITE_API_URL` o‘zgaruvchisini bering (standart: `/api`).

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

## Hosting (Render)

Ilova statik fayllardan iborat. `server.js` `dist/` papkasini tarqatadi va barcha yo‘llar uchun `index.html` qaytaradi (SPA routing).

Render sozlamalari:

- Build command: `npm install && npm run build`
- Start command: `npm start` — bu `node server.js` ni ishga tushiradi va `PORT` muhit o‘zgaruvchisini o‘qiydi.

Mahalliy tekshirish:

```bash
npm run build
npm start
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
