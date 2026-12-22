# UYRN API

UYRN platformasi uchun xavfsiz backend API.

Stek: Node.js + Express 5 + TypeScript + MongoDB (Mongoose 8) + Zod + bcrypt + JWT + helmet + cors + express-rate-limit.

## Talablar

- Node.js 20+
- MongoDB 6+ (lokal `mongod`) yoki MongoDB Atlas akkaunti

## Ishga tushirish

### 1. O‘rnatish

```bash
cd server
npm install
```

### 2. Muhit o‘zgaruvchilari

`.env` fayli tayyor. Yangi muhit uchun nusxa oling:

```bash
cp .env.example .env
```

| O‘zgaruvchi | Tavsif |
| --- | --- |
| `DATABASE_URL` | MongoDB ulanish manzili. Lokal: `mongodb://127.0.0.1:27017/uyrn`. Atlas: `mongodb+srv://<user>:<parol>@<cluster>.mongodb.net/uyrn` |
| `JWT_SECRET` | Kamida 32 belgi. Yangi qiymat: `node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"` |
| `JWT_EXPIRES_IN` | Token muddati, masalan `7d` |
| `FRONTEND_URL` | Faqat shu manzil CORS orqali ruxsat oladi |
| `COOKIE_NAME` | Sessiya cookie nomi (`uyrn_token`) |
| `PORT` | API porti (`4000`) |
| `NODE_ENV` | `production` bo‘lsa cookie `Secure` bo‘ladi |

### 3. Baza

MongoDB sxemasiz ishlaydi. Indekslar va demo ma’lumotni seed yaratadi:

```bash
npm run seed
```

Seed loginlari:

| Email | Parol | Rol |
| --- | --- | --- |
| `admin@uyrn.uz` | `Admin123!` | ADMIN |
| `mentor@uyrn.uz` | `Mentor123!` | MENTOR |
| `member@uyrn.uz` | `Member123!` | MEMBER |

### 4. Ishga tushirish

```bash
npm run dev      # tsx watch
npm run build    # tsc
npm start        # node dist/index.js
```

Tekshirish: `GET http://localhost:4000/api/health`

## Ma’lumot modeli (kolleksiyalar)

| Kolleksiya | Maydonlar |
| --- | --- |
| `users` | `email` (unikal), `passwordHash`, `fullName`, `role` (MEMBER / MENTOR / ADMIN), `phone`, `region`, `isActive` |
| `applications` | `fullName`, `email`, `phone`, `age`, `region`, `direction`, `motivation`, `parentalConsent`, `parentalName`, `parentalPhone`, `status` (PENDING / APPROVED / REJECTED), `reviewNote`, `reviewedById`, `userId`, `groupId` |
| `groups` | `name`, `direction`, `region`, `mentorId` |
| `groupmembers` | `groupId`, `userId`, `joinedAt` — `(groupId, userId)` unikal |
| `submissions` | `title`, `summary`, `fileUrl`, `status` (DRAFT / SUBMITTED / REVIEWED / APPROVED), `authorId`, `groupId` |
| `feedbacks` | `submissionId`, `authorId`, `comment` |
| `meetings` | `title`, `scheduledAt`, `location`, `notes`, `status`, `groupId`, `organizerId` |
| `publications` | `title`, `authors`, `abstract`, `url`, `publishedAt`, `authorId` |

Har bir hujjatda `_id` (ObjectId) bor. API javobida `_id` o‘rniga `id` (matn) qaytadi.

## Endpointlar

Himoyalangan endpointlar `uyrn_token` cookie orqali ishlaydi. Sinov uchun `Authorization: Bearer <token>` ham qabul qilinadi.

| Metod | Yo‘l | Ruxsat | Tavsif |
| --- | --- | --- | --- |
| `GET` | `/api/health` | ochiq | Holat |
| `POST` | `/api/auth/login` | ochiq, 15 daqiqada 10 urinish | JWT cookie beradi |
| `POST` | `/api/auth/logout` | ochiq | Cookie o‘chiriladi |
| `GET` | `/api/auth/me` | tizimga kirgan | Joriy foydalanuvchi |
| `POST` | `/api/applications` | ochiq, soatiga 5 ariza | Ariza yuborish |
| `GET` | `/api/admin/applications` | ADMIN | Ro‘yxat: `status`, `q`, `page`, `limit` |
| `PATCH` | `/api/admin/applications/:id/approve` | ADMIN | A’zo yaratish, guruh va mentor biriktirish |
| `PATCH` | `/api/admin/applications/:id/reject` | ADMIN | Rad etish, sabab bilan |
| `GET` | `/api/member/dashboard` | MEMBER | Guruh, mentor, topshiriqlar, progress |
| `GET` | `/api/mentor/dashboard` | MENTOR | Biriktirilgan guruhlar, qoralamalar, uchrashuvlar |

### Approve namunasi

```bash
curl -X PATCH http://localhost:4000/api/admin/applications/<ID>/approve \
  -H 'content-type: application/json' \
  -H 'cookie: uyrn_token=<TOKEN>' \
  -d '{"groupName":"Yangi guruh","mentorId":"<MENTOR_ID>"}'
```

`groupId` mavjud guruhni tanlaydi, `groupName` yangi guruh yaratadi. Parol berilmasa, javobda bir marta `temporaryPassword` qaytadi.

## Xavfsizlik

- Parollar `bcrypt` (12 round) bilan hash qilinadi. `passwordHash` so‘rovlarda tanlanmaydi (`select: false`).
- JWT HttpOnly cookie’da: `SameSite=Lax`, `Secure` faqat production’da.
- `authenticate` cookie’ni tekshiradi va foydalanuvchini bazadan qayta o‘qiydi; `authorize(...roles)` rol bo‘yicha ruxsat beradi.
- Login va ariza endpointlarida IP bo‘yicha rate limit.
- `helmet` xavfsiz HTTP sarlavhalarini qo‘shadi; CORS faqat `FRONTEND_URL` uchun ochiq.
- Zod barcha kiruvchi ma’lumotlarni tekshiradi. 18 yoshdan kichik arizachida `parentalConsent` va `parentalPhone` majburiy.
- Xato javoblari production’da ichki tafsilotlarni ko‘rsatmaydi.

## Eslatma

`PATCH /approve` bir necha hujjatni ketma-ket yaratadi (guruh, a’zo, a’zolik, ariza). MongoDB tranzaksiyasi faqat replika to‘plamida ishlaydi (Atlas shunday). Lokal `mongod` bitta tugun bo‘lsa, qadamlar tranzaksiyasiz bajariladi.

## Render’ga joylash

1. Yangi **Web Service** yarating va `server` papkasini root qilib belgilang.
2. Build command: `npm install --include=dev && npm run build`
3. Start command: `npm start`
4. Environment: `DATABASE_URL` (MongoDB Atlas manzili), `JWT_SECRET`, `FRONTEND_URL`, `NODE_ENV=production`.
5. Birinchi marta Shell → `npm run seed`.

Atlas’da **Network Access** bo‘limida Render IP’lariga ruxsat bering (`0.0.0.0/0` dan boshlash mumkin).

Muhim: cookie `SameSite=Lax`, shuning uchun brauzer uchun frontend va API bir domenda bo‘lishi kerak. `*.onrender.com` subdomenlari alohida sayt hisoblanadi va brauzer cookie’ni yubormaydi.

Shuning uchun frontend servisida `API_URL` o‘zgaruvchisini bering (`https://<api-servis>.onrender.com`). Root `server.js` `/api` so‘rovlarini shu manzilga uzatadi va cookie bir domenda qoladi. Batafsil: [`../README.md`](../README.md).
