import { Router } from 'express'
import { publicUserFields } from '../lib/auth'
import { authenticate, authorize } from '../middleware/auth'
import { Group, GroupMember, Meeting, Publication, Submission, User } from '../models'

export const memberRouter = Router()

memberRouter.use(authenticate, authorize('MEMBER'))

/** Dashboard for the current member: own group, mentor, submissions and progress. */
memberRouter.get('/dashboard', async (req, res) => {
  const userId = req.user!.id

  const [user, membership, submissions, publications] = await Promise.all([
    User.findById(userId).select(publicUserFields),
    GroupMember.findOne({ userId }).sort({ joinedAt: -1 }),
    Submission.find({ authorId: userId })
      .sort({ updatedAt: -1 })
      .populate({
        path: 'feedbacks',
        options: { sort: { createdAt: -1 } },
        populate: { path: 'author', select: 'fullName role' },
      }),
    Publication.find({ authorId: userId }).sort({ createdAt: -1 }).limit(10),
  ])

  const group = membership ? await Group.findById(membership.groupId) : null
  const mentor = group?.mentorId ? await User.findById(group.mentorId).select(publicUserFields) : null

  const [memberCount, meetings] = await Promise.all([
    group ? GroupMember.countDocuments({ groupId: group._id }) : Promise.resolve(0),
    group
      ? Meeting.find({ groupId: group._id, scheduledAt: { $gte: new Date() } }).sort({ scheduledAt: 1 }).limit(5)
      : Promise.resolve([]),
  ])

  const countByStatus = (status: string) => submissions.filter((item) => item.status === status).length
  const approved = countByStatus('APPROVED')
  const total = submissions.length

  res.json({
    user: user ? user.toJSON() : null,
    group: group
      ? {
          id: group._id.toString(),
          name: group.name,
          direction: group.direction,
          region: group.region,
          memberCount,
          joinedAt: membership!.joinedAt,
        }
      : null,
    mentor: mentor ? mentor.toJSON() : null,
    submissions: submissions.map((item) => item.toJSON()),
    meetings: meetings.map((item) => item.toJSON()),
    publications: publications.map((item) => item.toJSON()),
    progress: {
      total,
      draft: countByStatus('DRAFT'),
      submitted: countByStatus('SUBMITTED'),
      reviewed: countByStatus('REVIEWED'),
      approved,
      percent: total === 0 ? 0 : Math.round((approved / total) * 100),
    },
  })
})
