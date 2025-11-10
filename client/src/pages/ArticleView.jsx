import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { fetchArticle, summarizeArticle } from '../lib/api.js'

const ArticleView = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [summarizing, setSummarizing] = useState(false)
  const [hasSummarized, setHasSummarized] = useState(Boolean(article?.summary))

  const canEdit = article && (user?.role === 'admin' || article.createdBy?._id === user?.id)
  const canSummarize = canEdit

  useEffect(() => {
    const loadArticle = async () => {
      try {
        const data = await fetchArticle(id)
        setArticle(data)
      } catch (err) {
        setError(err.response?.data?.message || 'Article not found')
      } finally {
        setLoading(false)
      }
    }
    loadArticle()
  }, [id])

  const handleSummarize = async () => {
    setSummarizing(true)
    setError('')
    try {
      const { summary } = await summarizeArticle(id)
      setArticle((prev) => ({ ...prev, summary }))
      setHasSummarized(true)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to summarize article')
    } finally {
      setSummarizing(false)
    }
  }

  if (loading) {
    return <div className="text-center text-sm text-gray-500 dark:text-gray-400">Loading...</div>
  }

  if (error) {
    return (
      <div className="space-y-4">
        <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-700 dark:bg-red-900/30 dark:text-red-300">
          {error}
        </div>
        <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>
          Go Back
        </button>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900">
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <div className="flex flex-col gap-4 border-b border-gray-200 pb-4 dark:border-gray-700 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold">{article.title}</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                By {article.createdBy?.name || 'Unknown'} •{' '}
                {new Date(article.createdAt).toLocaleString()}
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500">
                Updated {new Date(article.updatedAt).toLocaleString()}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link to="/" className="btn btn-secondary">
                Back to list
              </Link>
              {canEdit && (
                <Link to={`/articles/${article._id}/edit`} className="btn btn-secondary">
                  Edit
                </Link>
              )}
              {canSummarize && (
                <button
                  type="button"
                  onClick={handleSummarize}
                  className="btn btn-primary"
                  disabled={summarizing}
                >
                  {summarizing ? 'Summarizing...' : 'Summarize'}
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {article.tags?.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-blue-900/40 dark:text-blue-200"
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="prose max-w-none dark:prose-invert">
            <p className="whitespace-pre-line text-gray-700 dark:text-gray-200">{article.content}</p>
          </div>
        </div>

        <aside className="space-y-4 rounded-md border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Summary</h2>
            {summarizing && (
              <span className="text-xs text-gray-500 dark:text-gray-400">Generating…</span>
            )}
          </div>
          {!hasSummarized ? (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              No summary generated yet. Use the summarize button to create one.
            </p>
          ) : article.summary ? (
            <p className="whitespace-pre-line text-sm text-gray-700 dark:text-gray-200">
              {article.summary}
            </p>
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Summary unavailable. Try generating again.
            </p>
          )}
        </aside>
      </div>
    </div>
  )
}

export default ArticleView

