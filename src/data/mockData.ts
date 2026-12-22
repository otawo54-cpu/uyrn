import type {
  Application,
  ChecklistItem,
  DraftFeedback,
  Group,
  GroupMember,
  Meeting,
  Mentor,
  Publication,
  Submission,
  User,
} from '@/types'

export const DIRECTION_OPTIONS = [
  {
    id: 'iqtisodiyot',
    value: 'Iqtisodiyot' as const,
    title: 'Iqtisodiyot',
    description: 'Bozor, bandlik va moliyaviy savodxonlik bo‘yicha amaliy tadqiqotlar.',
    topics: ['Bozor tahlili', 'Bandlik', 'Moliya siyosati'],
    icon: 'trending',
  },
  {
    id: 'xalqaro',
    value: 'Xalqaro munosabatlar' as const,
    title: 'Xalqaro munosabatlar',
    description: 'Diplomatiya, savdo aloqalari va mintaqaviy integratsiyani o‘rganamiz.',
    topics: ['Diplomatiya', 'Savdo', 'Mintaqaviy aloqalar'],
    icon: 'globe',
  },
  {
    id: 'jamoat',
    value: 'Jamoat siyosati' as const,
    title: 'Jamoat siyosati',
    description: 'Ta’lim, sog‘liqni saqlash va shahar muammolariga yechim izlaymiz.',
    topics: ['Ta’lim', 'Sog‘liq', 'Urbanistika'],
    icon: 'landmark',
  },
]

export const REGIONS = [
  'Toshkent shahri',
  'Toshkent viloyati',
  'Samarqand',
  'Buxoro',
  'Andijon',
  'Farg‘ona',
  'Namangan',
  'Qashqadaryo',
  'Surxondaryo',
  'Jizzax',
  'Sirdaryo',
  'Navoiy',
  'Xorazm',
  'Qoraqalpog‘iston',
]

export const VOLUNTEER_STEPS = [
  {
    title: 'Ariza yuboring',
    description: 'Formani to‘ldiring. Har bir ariza qo‘lda ko‘rib chiqiladi.',
  },
  {
    title: 'Suhbatdan o‘ting',
    description: 'Yo‘nalish bo‘yicha qisqa onlayn suhbat. 15 daqiqa.',
  },
  {
    title: 'Guruhga qo‘shiling',
    description: 'Mentor va 4–6 kishilik jamoa bilan juftlashasiz.',
  },
  {
    title: 'Nashr eting',
    description: '10 haftalik dasturni yakunlab, tadqiqotingizni e’lon qilasiz.',
  },
]

export const PUBLICATIONS: Publication[] = [
  {
    id: 'pub-1',
    title: 'Yoshlar bandligi: Toshkent shahridagi raqamli platformalar tahlili',
    journal: 'UYRN Research Briefs',
    publishedAt: '2026-09-14',
    status: 'published',
    coAuthors: ['Dilnoza Karimova', 'Jasur To‘rayev'],
  },
  {
    id: 'pub-2',
    title: 'O‘rta Osiyoda suv resurslari va mintaqaviy hamkorlik',
    journal: 'Central Asia Policy Review',
    publishedAt: '2026-07-02',
    status: 'published',
    coAuthors: ['Aziza Rahimova'],
  },
  {
    id: 'pub-3',
    title: 'Maktab o‘quvchilarining moliyaviy savodxonligi',
    journal: 'UYRN Working Papers',
    publishedAt: '2026-05-21',
    status: 'published',
    coAuthors: ['Bekzod Ismoilov', 'Madina Yusupova'],
  },
  {
    id: 'pub-4',
    title: 'Shahar transportida yoshlar uchun xavfsiz yo‘laklar',
    journal: 'UYRN Research Briefs',
    publishedAt: '2026-11-08',
    status: 'in_review',
    coAuthors: ['Sardor Aliyev'],
  },
]

export const CURRENT_MEMBER: User = {
  id: 'usr-1',
  fullName: 'Dilnoza Karimova',
  email: 'dilnoza.karimova@gmail.com',
  role: 'member',
  direction: 'Iqtisodiyot',
  region: 'Toshkent shahri',
  initials: 'DK',
  joinedAt: '2026-09-02',
  telegram: '@dilnoza_k',
  bio: 'Toshkent davlat iqtisodiyot universiteti, 2-kurs. Bandlik va raqamli iqtisodiyot yo‘nalishida tadqiqot olib boradi.',
  groupId: 'grp-1',
  mentorId: 'mnt-1',
}

export const CURRENT_MENTOR = {
  name: 'Dr. Nodira Yuldasheva',
  initials: 'NY',
  title: 'Katta ilmiy xodim, Iqtisodiyot fakulteti',
  email: 'n.yuldasheva@uyrn.uz',
  telegram: '@nodira_y',
}

export const MEMBER_MENTOR: Mentor = {
  id: 'mnt-1',
  name: 'Dr. Nodira Yuldasheva',
  initials: 'NY',
  title: 'Katta ilmiy xodim, Iqtisodiyot fakulteti',
  email: 'n.yuldasheva@uyrn.uz',
  telegram: '@nodira_y',
  direction: 'Iqtisodiyot',
}

export const GROUPS: Group[] = [
  {
    id: 'grp-1',
    name: 'Bozor va bandlik — 3-guruh',
    direction: 'Iqtisodiyot',
    mentorId: 'mnt-1',
    mentorName: 'Dr. Nodira Yuldasheva',
    memberCount: 5,
    currentWeek: 4,
    totalWeeks: 10,
    nextMeeting: '24-dekabr, 18:00',
    telegramLink: 'https://t.me/uyrn_econ_03',
  },
  {
    id: 'grp-2',
    name: 'Savdo aloqalari — 2-guruh',
    direction: 'Xalqaro munosabatlar',
    mentorId: 'mnt-1',
    mentorName: 'Dr. Nodira Yuldasheva',
    memberCount: 6,
    currentWeek: 7,
    totalWeeks: 10,
    nextMeeting: '26-dekabr, 16:30',
    telegramLink: 'https://t.me/uyrn_ir_02',
  },
  {
    id: 'grp-3',
    name: 'Ta’lim siyosati — 1-guruh',
    direction: 'Jamoat siyosati',
    mentorId: 'mnt-2',
    mentorName: 'Dr. Nodira Yuldasheva',
    memberCount: 4,
    currentWeek: 2,
    totalWeeks: 10,
    nextMeeting: '28-dekabr, 17:00',
    telegramLink: 'https://t.me/uyrn_policy_01',
  },
]

export const MY_SUBMISSIONS: Submission[] = [
  {
    id: 'sub-1',
    title: 'Yoshlar bandligi: raqamli platformalar tahlili',
    type: 'Qoralama',
    status: 'review',
    updatedAt: '2026-12-18',
    progress: 40,
    groupName: 'Bozor va bandlik — 3-guruh',
  },
  {
    id: 'sub-2',
    title: 'Raqamli mehnat bozorida ko‘nikmalar talabi',
    type: 'Maqola',
    status: 'draft',
    updatedAt: '2026-12-10',
    progress: 15,
    groupName: 'Bozor va bandlik — 3-guruh',
  },
  {
    id: 'sub-3',
    title: 'Adabiyotlar sharhi — 1-bob',
    type: 'Hisobot',
    status: 'submitted',
    updatedAt: '2026-11-29',
    progress: 100,
    groupName: 'Bozor va bandlik — 3-guruh',
  },
]

export const MY_PUBLICATIONS: Publication[] = [
  {
    id: 'my-pub-1',
    title: 'Maktab o‘quvchilarining moliyaviy savodxonligi',
    journal: 'UYRN Working Papers',
    publishedAt: '2026-05-21',
    status: 'published',
    coAuthors: ['Bekzod Ismoilov'],
  },
  {
    id: 'my-pub-2',
    title: 'Yoshlar bandligi: Toshkent shahridagi raqamli platformalar tahlili',
    journal: 'UYRN Research Briefs',
    publishedAt: '2026-09-14',
    status: 'in_review',
    coAuthors: ['Jasur To‘rayev'],
  },
]

export const MEMBER_CHECKLIST: ChecklistItem[] = [
  {
    id: 'chk-1',
    label: 'Tadqiqot savolini yakunlash',
    description: 'Mentor bilan 3-hafta uchrashuvida tasdiqlandi.',
    done: true,
  },
  {
    id: 'chk-2',
    label: 'Adabiyotlar sharhini yuklash',
    description: 'Kamida 8 manba. 28-dekabrgacha.',
    done: true,
  },
  {
    id: 'chk-3',
    label: 'Metodologiya bo‘limini yozish',
    description: '2 sahifa. 5-yanvargacha.',
    done: false,
  },
  {
    id: 'chk-4',
    label: 'Mentor bilan oraliq fikr uchrashuvi',
    description: '24-dekabr, 18:00.',
    done: false,
  },
]

export const MEMBER_GROUP_MEMBERS: GroupMember[] = [
  { id: 'gm-1', name: 'Dilnoza Karimova', initials: 'DK', role: 'Guruh rahbari', direction: 'Iqtisodiyot' },
  { id: 'gm-2', name: 'Jasur To‘rayev', initials: 'JT', role: 'A’zo', direction: 'Iqtisodiyot' },
  { id: 'gm-3', name: 'Madina Yusupova', initials: 'MY', role: 'A’zo', direction: 'Iqtisodiyot' },
  { id: 'gm-4', name: 'Sardor Aliyev', initials: 'SA', role: 'A’zo', direction: 'Iqtisodiyot' },
  { id: 'gm-5', name: 'Aziza Rahimova', initials: 'AR', role: 'A’zo', direction: 'Iqtisodiyot' },
]

export const APPLICATIONS: Application[] = [
  {
    id: 'app-1',
    fullName: 'Dilnoza Karimova',
    initials: 'DK',
    age: 19,
    region: 'Toshkent shahri',
    city: 'Yunusobod',
    school: 'TDIU, 2-kurs',
    direction: 'Iqtisodiyot',
    email: 'dilnoza.karimova@gmail.com',
    telegram: '@dilnoza_k',
    motivation:
      'Raqamli platformalar yoshlar bandligiga qanday ta’sir qilishini o‘rganmoqchiman. Guruhda ishlash va mentor bilan tadqiqot yozish tajribasini olishni xohlayman.',
    parentConsent: true,
    privacyAccepted: true,
    status: 'approved',
    appliedAt: '2026-12-16',
    groupId: 'grp-1',
    mentorId: 'mnt-1',
  },
  {
    id: 'app-2',
    fullName: 'Jasur To‘rayev',
    initials: 'JT',
    age: 17,
    region: 'Samarqand',
    city: 'Samarqand shahri',
    school: '11-son maktab',
    direction: 'Xalqaro munosabatlar',
    email: 'jasur.turaev@gmail.com',
    telegram: '@jasur_t',
    motivation:
      'Xalqaro savdo va O‘rta Osiyo integratsiyasi mavzusi meni qiziqtiradi. Ingliz tilidagi manbalar bilan ishlashni o‘rganmoqchiman.',
    parentConsent: true,
    privacyAccepted: true,
    status: 'pending',
    appliedAt: '2026-12-19',
  },
  {
    id: 'app-3',
    fullName: 'Madina Yusupova',
    initials: 'MY',
    age: 20,
    region: 'Buxoro',
    city: 'Buxoro shahri',
    school: 'BuxDU, 3-kurs',
    direction: 'Jamoat siyosati',
    email: 'madina.yusupova@gmail.com',
    telegram: '@madina_y',
    motivation:
      'Maktab ta’limida moliyaviy savodxonlik darslarini joriy qilish bo‘yicha siyosat taklifini tayyorlamoqchiman. Tadqiqot metodologiyasini chuqur o‘rganish menga kerak.',
    parentConsent: true,
    privacyAccepted: true,
    status: 'pending',
    appliedAt: '2026-12-20',
  },
  {
    id: 'app-4',
    fullName: 'Sardor Aliyev',
    initials: 'SA',
    age: 18,
    region: 'Farg‘ona',
    city: 'Qo‘qon',
    school: 'Farg‘ona politexnika instituti, 1-kurs',
    direction: 'Iqtisodiyot',
    email: 'sardor.aliyev@gmail.com',
    telegram: '@sardor_a',
    motivation:
      'Shahar transportida narx va sifat muammosini iqtisodiy tahlil qilmoqchiman. Ma’lumot yig‘ish va statistik tahlil ko‘nikmalarini rivojlantirmoqchiman.',
    parentConsent: false,
    privacyAccepted: true,
    status: 'rejected',
    appliedAt: '2026-12-11',
  },
  {
    id: 'app-5',
    fullName: 'Aziza Rahimova',
    initials: 'AR',
    age: 21,
    region: 'Toshkent viloyati',
    city: 'Chirchiq',
    school: 'O‘zMU, 4-kurs',
    direction: 'Xalqaro munosabatlar',
    email: 'aziza.rahimova@gmail.com',
    telegram: '@aziza_r',
    motivation:
      'Suv resurslari bo‘yicha mintaqaviy kelishuvlar samarasini baholashni xohlayman. Xalqaro huquq va diplomatiya mavzularida yozish tajribam bor.',
    parentConsent: true,
    privacyAccepted: true,
    status: 'approved',
    appliedAt: '2026-12-15',
    groupId: 'grp-2',
    mentorId: 'mnt-1',
  },
  {
    id: 'app-6',
    fullName: 'Bekzod Ismoilov',
    initials: 'BI',
    age: 22,
    region: 'Namangan',
    city: 'Namangan shahri',
    school: 'NamDU, 4-kurs',
    direction: 'Iqtisodiyot',
    email: 'bekzod.ismoilov@gmail.com',
    telegram: '@bekzod_i',
    motivation:
      'Kichik biznesni qo‘llab-quvvatlash dasturlarining samaradorligini o‘lchashni rejalashtiryapman. Ilgari ikki marta talaba konferensiyasida chiqish qilganman.',
    parentConsent: true,
    privacyAccepted: true,
    status: 'pending',
    appliedAt: '2026-12-21',
  },
  {
    id: 'app-7',
    fullName: 'Shahzoda Nazarova',
    initials: 'SN',
    age: 19,
    region: 'Xorazm',
    city: 'Urganch',
    school: 'UrDU, 2-kurs',
    direction: 'Jamoat siyosati',
    email: 'shahzoda.n@gmail.com',
    telegram: '@shahzoda_n',
    motivation:
      'Sog‘liqni saqlashda yoshlar uchun maslahat xizmatlarini rivojlantirishga qiziqaman. Sotsiologik so‘rov o‘tkazishni o‘rganmoqchiman.',
    parentConsent: true,
    privacyAccepted: true,
    status: 'approved',
    appliedAt: '2026-12-14',
    groupId: 'grp-3',
    mentorId: 'mnt-2',
  },
  {
    id: 'app-8',
    fullName: 'Rustam Qodirov',
    initials: 'RQ',
    age: 16,
    region: 'Andijon',
    city: 'Andijon shahri',
    school: 'Prezident maktabi',
    direction: 'Xalqaro munosabatlar',
    email: 'rustam.qodirov@gmail.com',
    telegram: '@rustam_q',
    motivation:
      'Yoshlar diplomatiyasi va madaniyatlararo muloqot mavzusida kichik tadqiqot yozmoqchiman. Ota-onam ham rozilik berdi.',
    parentConsent: true,
    privacyAccepted: true,
    status: 'pending',
    appliedAt: '2026-12-21',
  },
]

export const MENTOR_GROUPS: Group[] = GROUPS

export const DRAFTS_FOR_FEEDBACK: DraftFeedback[] = [
  {
    id: 'draft-1',
    studentName: 'Jasur To‘rayev',
    initials: 'JT',
    group: 'Savdo aloqalari — 2-guruh',
    title: 'Mintaqaviy savdo kelishuvlarining yoshlar bandligiga ta’siri',
    submittedAt: '2 soat oldin',
    excerpt:
      'Ushbu bo‘limda 2018–2025 yillar oralig‘ida imzolangan ikki tomonlama savdo kelishuvlari tahlil qilinadi...',
  },
  {
    id: 'draft-2',
    studentName: 'Madina Yusupova',
    initials: 'MY',
    group: 'Ta’lim siyosati — 1-guruh',
    title: 'Maktablarda moliyaviy savodxonlik: dastlabki natijalar',
    submittedAt: 'Kecha, 21:40',
    excerpt:
      'So‘rovda 3 ta tumandagi 240 nafar o‘quvchi ishtirok etdi. Natijalar shuni ko‘rsatadiki...',
  },
  {
    id: 'draft-3',
    studentName: 'Shahzoda Nazarova',
    initials: 'SN',
    group: 'Ta’lim siyosati — 1-guruh',
    title: 'Yoshlar salomatligi bo‘yicha maslahat xizmatlari xaritasi',
    submittedAt: '2 kun oldin',
    excerpt:
      'Xorazm viloyatida 12 ta markaz aniqlandi. Ularning faoliyati yagona standartga ega emas...',
  },
]

export const MENTOR_MEETINGS: Meeting[] = [
  {
    id: 'mt-1',
    title: '4-hafta: metodologiya ko‘rigi',
    date: '24-dekabr',
    time: '18:00 – 18:45',
    group: 'Bozor va bandlik — 3-guruh',
    mode: 'Online',
  },
  {
    id: 'mt-2',
    title: '7-hafta: qoralama muhokamasi',
    date: '26-dekabr',
    time: '16:30 – 17:15',
    group: 'Savdo aloqalari — 2-guruh',
    mode: 'Online',
  },
  {
    id: 'mt-3',
    title: '2-hafta: tadqiqot savolini aniqlash',
    date: '28-dekabr',
    time: '17:00 – 17:45',
    group: 'Ta’lim siyosati — 1-guruh',
    mode: 'Offline',
  },
]

export const MENTOR_GUIDELINES = [
  'Har bir qoralamaga 48 soat ichida yozma fikr bering.',
  'Fikrni kuchli tomonlar bilan boshlang, keyin aniq takliflar bering.',
  'Haftalik uchrashuvni 45 daqiqadan oshirmang.',
  'Talabani mustaqil qaror qabul qilishga undang.',
]

export const MENTORS = [
  { id: 'mnt-1', name: 'Dr. Nodira Yuldasheva' },
  { id: 'mnt-2', name: 'Dr. Akmal Rasulov' },
  { id: 'mnt-3', name: 'Dr. Sevara Mirzayeva' },
]
