const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

export const validateRegister = ({ name, email, password }) => {
  if (!name || !email || !password) {
    return 'Name, email, and password are required'
  }
  if (!isEmail(email)) {
    return 'Email is invalid'
  }
  if (password.length < 6) {
    return 'Password must be at least 6 characters'
  }
  return null
}

export const validateLogin = ({ email, password }) => {
  if (!email || !password) {
    return 'Email and password are required'
  }
  if (!isEmail(email)) {
    return 'Email is invalid'
  }
  return null
}

export const validateArticle = ({ title, content, tags }) => {
  if (!title || !content) {
    return { error: 'Title and content are required' }
  }
  let sanitizedTags = []
  if (tags) {
    const arrayTags = Array.isArray(tags) ? tags : String(tags).split(',')
    sanitizedTags = arrayTags
      .map((tag) => String(tag).trim())
      .filter((tag) => tag.length > 0)
  }
  return { tags: sanitizedTags }
}

