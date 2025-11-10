import rateLimit from 'express-rate-limit'

export const summarizeLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  keyGenerator: (req) => req.user?.id || req.ip,
  message: { success: false, message: 'Too many summarize requests, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false
})

