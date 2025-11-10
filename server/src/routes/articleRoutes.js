import { Router } from 'express'
import {
  createArticle,
  getArticles,
  getArticleById,
  updateArticle,
  deleteArticle,
  summarizeArticle
} from '../controllers/articleController.js'
import { authenticateJWT, authorizeRoles, ownerOrAdmin, getArticleOwner } from '../middleware/auth.js'
import { summarizeLimiter } from '../middleware/rateLimit.js'

const router = Router()

router.use(authenticateJWT)

router
  .route('/')
  .post(createArticle)
  .get(getArticles)

router
  .route('/:id')
  .get(getArticleById)
  .put(ownerOrAdmin(getArticleOwner), updateArticle)
  .delete(authorizeRoles('admin'), deleteArticle)

router.post('/:id/summarize', summarizeLimiter, ownerOrAdmin(getArticleOwner), summarizeArticle)

export default router

