import mongoose from 'mongoose'

const connectWithRetry = async (uri, options = {}) => {
  let connected = false
  const maxRetries = 5
  let attempt = 0

  while (!connected && attempt < maxRetries) {
    try {
      await mongoose.connect(uri, options)
      console.log('MongoDB connected')
      connected = true
    } catch (error) {
      attempt += 1
      console.error(`MongoDB connection error (attempt ${attempt}/${maxRetries}):`, error.message)
      if (attempt >= maxRetries) {
        throw error
      }
      await new Promise((resolve) => setTimeout(resolve, 5000))
    }
  }
}

export default connectWithRetry

