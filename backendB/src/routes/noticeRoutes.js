import { Router } from 'express'
import { createNotice, deleteNotice, getNotices, updateNotice } from '../controllers/noticeController.js'
import { protect } from '../middleware/authMiddleware.js'
import { allowRoles } from '../middleware/roleMiddleware.js'

const router = Router()
router.use(protect)
router.get('/', getNotices)
router.post('/', allowRoles('admin'), createNotice)
router.put('/:id', allowRoles('admin'), updateNotice)
router.delete('/:id', allowRoles('admin'), deleteNotice)

export default router
