import { Router } from 'express'
import { listUsers } from '../controllers/userController.js'
import { authenticateJWT, authorizeRoles } from '../middleware/auth.js'

const router = Router()

router.use(authenticateJWT, authorizeRoles('admin'))

router.get('/', listUsers)

export default router

