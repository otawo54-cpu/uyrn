export type Role = 'member' | 'mentor' | 'admin'

export type ApplicationStatus = 'pending' | 'approved' | 'rejected'

export type Direction = 'Iqtisodiyot' | 'Xalqaro munosabatlar' | 'Jamoat siyosati'

export type SubmissionStatus = 'draft' | 'review' | 'submitted' | 'published'

export interface User {
  id: string
  fullName: string
  email: string
  role: Role
  direction: Direction
  region: string
  initials: string
  joinedAt: string
  telegram: string
  bio?: string
  groupId?: string
  mentorId?: string
}

export interface Application {
  id: string
  fullName: string
  initials: string
  age: number
  region: string
  city: string
  school: string
  direction: Direction
  email: string
  telegram: string
  motivation: string
  parentConsent: boolean
  privacyAccepted: boolean
  status: ApplicationStatus
  appliedAt: string
  groupId?: string
  mentorId?: string
}

export interface Group {
  id: string
  name: string
  direction: Direction
  mentorId: string
  mentorName: string
  memberCount: number
  currentWeek: number
  totalWeeks: number
  nextMeeting: string
  telegramLink: string
}

export interface Submission {
  id: string
  title: string
  type: 'Qoralama' | 'Maqola' | 'Hisobot'
  status: SubmissionStatus
  updatedAt: string
  progress: number
  groupName: string
}

export interface Publication {
  id: string
  title: string
  journal: string
  publishedAt: string
  status: 'published' | 'in_review'
  coAuthors: string[]
}

export interface Mentor {
  id: string
  name: string
  initials: string
  title: string
  email: string
  telegram: string
  direction: Direction
}

export interface GroupMember {
  id: string
  name: string
  initials: string
  role: 'A’zo' | 'Guruh rahbari'
  direction: Direction
}

export interface Meeting {
  id: string
  title: string
  date: string
  time: string
  group: string
  mode: 'Online' | 'Offline'
}

export interface DraftFeedback {
  id: string
  studentName: string
  initials: string
  group: string
  title: string
  submittedAt: string
  excerpt: string
}

export interface ChecklistItem {
  id: string
  label: string
  description?: string
  done: boolean
}
