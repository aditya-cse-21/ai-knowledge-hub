import jwt from 'jsonwebtoken'
import Article from '../models/Article.js'

export const authenticateJWT = (req, res, next) => {
  const authHeader = req.headers.authorization
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Authentication required' })
  }

  const token = authHeader.split(' ')[1]
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = {
      id: decoded.id,
      role: decoded.role,
      name: decoded.name
    }
    return next()
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Invalid or expired token' })
  }
}

export const authorizeRoles = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user?.role)) {
    return res.status(403).json({ success: false, message: 'Forbidden' })
  }
  return next()
}

export const ownerOrAdmin = (getResourceOwnerId) => async (req, res, next) => {
  if (req.user?.role === 'admin') {
    return next()
  }
  try {
    const ownerId = await getResourceOwnerId(req)
    if (!ownerId) {
      return res.status(404).json({ success: false, message: 'Resource not found' })
    }
    if (ownerId.toString() !== req.user?.id) {
      return res.status(403).json({ success: false, message: 'Forbidden' })
    }
    return next()
  } catch (error) {
    return next(error)
  }
}

export const getArticleOwner = async (req) => {
  const article = await Article.findById(req.params.id).select('createdBy')
  return article?.createdBy
}

