import bcrypt from 'bcrypt'
import {
  Application,
  Feedback,
  Group,
  GroupMember,
  Meeting,
  Publication,
  Submission,
  User,
} from './models'
import { connectDatabase, disconnectDatabase } from './db'

const users = [
  { email: 'admin@uyrn.uz', fullName: 'Dilnoza Karimova', role: 'ADMIN' as const, password: 'Admin123!', region: 'Toshkent' },
  { email: 'mentor@uyrn.uz', fullName: 'Sardor Aliyev', role: 'MENTOR' as const, password: 'Mentor123!', region: 'Toshkent' },
  { email: 'member@uyrn.uz', fullName: 'Malika Yusupova', role: 'MEMBER' as const, password: 'Member123!', region: 'Toshkent' },
]

async function main() {
  await connectDatabase()

  const models = [User, Application, Group, GroupMember, Submission, Feedback, Meeting, Publication]
  for (const model of models) {
    await model.syncIndexes()
  }

  for (const item of users) {
    const passwordHash = await bcrypt.hash(item.password, 12)
    await User.updateOne(
      { email: item.email },
      {
        $set: { fullName: item.fullName, role: item.role, region: item.region },
        $setOnInsert: { passwordHash, isActive: true },
      },
      { upsert: true },
    )
  }

  const mentor = await User.findOne({ email: 'mentor@uyrn.uz' }).orFail()
  const member = await User.findOne({ email: 'member@uyrn.uz' }).orFail()

  const group =
    (await Group.findOne({ name: 'Toshkent tadqiqot guruhi' })) ??
    (await Group.create({
      name: 'Toshkent tadqiqot guruhi',
      direction: 'Ijtimoiy tadqiqotlar',
      region: 'Toshkent',
      mentorId: mentor._id,
    }))

  await GroupMember.updateOne(
    { groupId: group._id, userId: member._id },
    { $setOnInsert: { joinedAt: new Date() } },
    { upsert: true },
  )

  const submission = await Submission.findOne({ authorId: member._id })
  if (!submission) {
    await Submission.create({
      title: 'Yoshlar bandligi: Toshkent tumanlari kesimida',
      summary: 'Tadqiqotning birinchi qoralamasi: metodologiya va tanlanma tavsifi.',
      status: 'DRAFT',
      authorId: member._id,
      groupId: group._id,
    })
  }

  const meeting = await Meeting.findOne({ groupId: group._id })
  if (!meeting) {
    await Meeting.create({
      title: 'Haftalik muhokama',
      scheduledAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      location: 'Onlayn (Google Meet)',
      groupId: group._id,
      organizerId: mentor._id,
    })
  }

  const publication = await Publication.findOne({ authorId: member._id })
  if (!publication) {
    await Publication.create({
      title: 'Yoshlar tadqiqotlarida ochiq ma’lumotlar',
      authors: 'Malika Yusupova',
      abstract: 'Ochiq ma’lumotlardan foydalanish bo‘yicha amaliy qo‘llanma.',
      authorId: member._id,
    })
  }

  console.log('Seed tayyor. Loginlar: admin@uyrn.uz / Admin123!, mentor@uyrn.uz / Mentor123!, member@uyrn.uz / Member123!')
}

main()
  .catch((error) => {
    console.error(error)
    process.exitCode = 1
  })
  .finally(() => disconnectDatabase())
