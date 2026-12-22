import { Router } from 'express'
import { publicUserFields } from '../lib/auth'
import { authenticate, authorize } from '../middleware/auth'
import { Group, Meeting, Submission } from '../models'

export const mentorRouter = Router()

mentorRouter.use(authenticate, authorize('MENTOR'))

/** Dashboard for the current mentor: only groups assigned to this mentor and their drafts. */
mentorRouter.get('/dashboard', async (req, res) => {
  const mentorId = req.user!.id

  const groups = await Group.find({ mentorId })
    .sort({ createdAt: -1 })
    .populate({
      path: 'members',
      options: { sort: { joinedAt: 1 } },
      populate: { path: 'user', select: publicUserFields },
    })

  const groupIds = groups.map((group) => group._id)

  const [drafts, meetings] = await Promise.all([
    Submission.find({
      groupId: { $in: groupIds },
      status: { $in: ['DRAFT', 'SUBMITTED', 'REVIEWED'] },
    })
      .sort({ updatedAt: -1 })
      .limit(50)
      .populate('author', 'fullName email')
      .populate('group', 'name')
      .populate({
        path: 'feedbacks',
        options: { sort: { createdAt: -1 } },
        populate: { path: 'author', select: 'fullName role' },
      }),
    Meeting.find({ groupId: { $in: groupIds }, scheduledAt: { $gte: new Date() } })
      .sort({ scheduledAt: 1 })
      .limit(10)
      .populate('group', 'name'),
  ])

  const groupsPayload = await Promise.all(
    groups.map(async (group) => {
      const plain = group.toJSON() as Record<string, unknown> & { members?: unknown[] }
      return {
        ...plain,
        _count: {
          members: plain.members?.length ?? 0,
          submissions: await Submission.countDocuments({ groupId: group._id }),
        },
      }
    }),
  )

  res.json({
    mentor: req.user,
    groups: groupsPayload,
    drafts: drafts.map((item) => item.toJSON()),
    meetings: meetings.map((item) => item.toJSON()),
    stats: {
      groups: groups.length,
      members: groupsPayload.reduce((sum, group) => sum + group._count.members, 0),
      drafts: drafts.length,
      waitingReview: drafts.filter((item) => item.status === 'SUBMITTED').length,
    },
  })
})
