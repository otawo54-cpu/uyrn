const MONTHS = [
  'yanvar',
  'fevral',
  'mart',
  'aprel',
  'may',
  'iyun',
  'iyul',
  'avgust',
  'sentyabr',
  'oktabr',
  'noyabr',
  'dekabr',
]

const MONTHS_SHORT = [
  'yan',
  'fev',
  'mar',
  'apr',
  'may',
  'iyun',
  'iyul',
  'avg',
  'sen',
  'okt',
  'noy',
  'dek',
]

const WEEKDAYS = [
  'yakshanba',
  'dushanba',
  'seshanba',
  'chorshanba',
  'payshanba',
  'juma',
  'shanba',
]

/** "2026-12-18" -> "18-dekabr, 2026" */
export function formatDate(iso: string) {
  const [year, month, day] = iso.split('-').map(Number)
  if (!year || !month || !day) return iso
  return `${day}-${MONTHS[month - 1]}, ${year}`
}

/** "2026-12-18" -> "18-dek, 2026" */
export function formatDateShort(iso: string) {
  const [year, month, day] = iso.split('-').map(Number)
  if (!year || !month || !day) return iso
  return `${day}-${MONTHS_SHORT[month - 1]}, ${year}`
}

/** Bugungi sana: "dushanba, 22-dekabr" */
export function formatToday(date = new Date()) {
  return `${WEEKDAYS[date.getDay()]}, ${date.getDate()}-${MONTHS[date.getMonth()]}`
}
