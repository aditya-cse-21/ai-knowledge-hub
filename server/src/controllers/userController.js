import User from '../models/User.js'
import asyncHandler from '../utils/asyncHandler.js'

export const listUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select('name email role createdAt updatedAt')
  res.json({ success: true, data: users })
})

