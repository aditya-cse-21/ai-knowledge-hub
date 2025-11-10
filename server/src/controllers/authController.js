import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import asyncHandler from '../utils/asyncHandler.js'
import { validateRegister, validateLogin } from '../utils/validators.js'

const generateToken = (user) =>
  jwt.sign(
    { id: user._id, role: user.role, name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
  )

export const register = asyncHandler(async (req, res) => {
  const error = validateRegister(req.body)
  if (error) {
    return res.status(400).json({ success: false, message: error })
  }

  const { name, email, password } = req.body
  const existingUser = await User.findOne({ email })
  if (existingUser) {
    return res.status(409).json({ success: false, message: 'Email already registered' })
  }

  const user = await User.create({ name, email, password })

  res.status(201).json({
    success: true,
    data: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  })
})

export const login = asyncHandler(async (req, res) => {
  const error = validateLogin(req.body)
  if (error) {
    return res.status(400).json({ success: false, message: error })
  }

  const { email, password } = req.body
  const user = await User.findOne({ email })
  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' })
  }

  const isMatch = await user.comparePassword(password)
  if (!isMatch) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' })
  }

  const token = generateToken(user)

  res.json({
    success: true,
    data: {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    }
  })
})

