import { AppError } from '../utils/AppError.js'
import { editNotice, insertNotice, listNotices, removeNotice } from '../models/noticeModel.js'

const validId = (value) => /^\d+$/.test(value) && Number(value) > 0
const validKind = (value) => ['info', 'warning', 'urgent'].includes(value)

function validateNotice({ title, message, kind }) {
  if (typeof title !== 'string' || title.trim().length < 3 || title.trim().length > 140) throw new AppError('Title must be between 3 and 140 characters', 400)
  if (typeof message !== 'string' || message.trim().length < 3 || message.trim().length > 2000) throw new AppError('Message must be between 3 and 2000 characters', 400)
  if (!validKind(kind)) throw new AppError('Notice type must be info, warning, or urgent', 400)
}

export async function getNotices(req, res) {
  res.json({ notices: await listNotices() })
}

export async function createNotice(req, res) {
  const { title, message, kind = 'info' } = req.body || {}
  validateNotice({ title, message, kind })
  res.status(201).json({ notice: await insertNotice({ title: title.trim(), message: message.trim(), kind, createdBy: req.user.id }) })
}

export async function updateNotice(req, res) {
  if (!validId(req.params.id)) throw new AppError('Invalid notice ID', 400)
  const { title, message, kind } = req.body || {}
  validateNotice({ title, message, kind })
  const notice = await editNotice(Number(req.params.id), { title: title.trim(), message: message.trim(), kind })
  if (!notice) throw new AppError('Notice not found', 404)
  res.json({ notice })
}

export async function deleteNotice(req, res) {
  if (!validId(req.params.id)) throw new AppError('Invalid notice ID', 400)
  const notice = await removeNotice(Number(req.params.id))
  if (!notice) throw new AppError('Notice not found', 404)
  res.json({ message: 'Notice deleted' })
}
