import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ArticleForm from '../components/ArticleForm.jsx'
import { fetchArticle, updateArticle } from '../lib/api.js'
import { useAuth } from '../context/AuthContext.jsx'

const EditArticle = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadArticle = async () => {
      try {
        const data = await fetchArticle(id)
        const isOwner = data.createdBy?._id === user?.id
        if (!(isOwner || user?.role === 'admin')) {
          navigate(`/articles/${id}`)
          return
        }
        setArticle(data)
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load article')
      } finally {
        setLoading(false)
      }
    }
    loadArticle()
  }, [id, navigate, user])

  const handleSubmit = async (payload) => {
    setSaving(true)
    setError('')
    try {
      const updated = await updateArticle(id, payload)
      navigate(`/articles/${updated._id}`)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update article')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <div className="text-center text-sm text-gray-500 dark:text-gray-400">Loading...</div>
  }

  if (!article) {
    return (
      <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-700 dark:bg-red-900/30 dark:text-red-300">
        {error || 'Article not found'}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-3xl font-bold">Edit Article</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Update the content and tags for your article.
        </p>
      </div>

      {error && (
        <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-700 dark:bg-red-900/30 dark:text-red-300">
          {error}
        </div>
      )}

      <ArticleForm initialData={article} onSubmit={handleSubmit} isSubmitting={saving} />
    </div>
  )
}

export default EditArticle

