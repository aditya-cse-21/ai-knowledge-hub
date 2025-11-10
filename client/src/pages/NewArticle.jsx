import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ArticleForm from '../components/ArticleForm.jsx'
import { createArticle } from '../lib/api.js'

const NewArticle = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (payload) => {
    setLoading(true)
    setError('')
    try {
      const article = await createArticle(payload)
      navigate(`/articles/${article._id}`)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create article')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-3xl font-bold">New Article</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Craft a detailed post to share knowledge with your team.
        </p>
      </div>

      {error && (
        <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-700 dark:bg-red-900/30 dark:text-red-300">
          {error}
        </div>
      )}

      <ArticleForm onSubmit={handleSubmit} isSubmitting={loading} />
    </div>
  )
}

export default NewArticle

