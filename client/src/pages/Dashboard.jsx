import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ArticleList from '../components/ArticleList.jsx'
import SearchBar from '../components/SearchBar.jsx'
import TagFilter from '../components/TagFilter.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { deleteArticle, fetchArticles, fetchUsers } from '../lib/api.js'

const Dashboard = () => {
  const { user } = useAuth()
  const [articles, setArticles] = useState([])
  const [meta, setMeta] = useState({ page: 1, pages: 1, limit: 10, total: 0 })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTags, setSelectedTags] = useState([])
  const [showUsers, setShowUsers] = useState(false)
  const [userList, setUserList] = useState([])
  const [loadingUsers, setLoadingUsers] = useState(false)

  const loadArticles = async (params = {}) => {
    setLoading(true)
    setError('')
    try {
      const response = await fetchArticles({
        page: params.page || meta.page,
        q: searchTerm || undefined,
        tags: selectedTags.join(',') || undefined
      })
      setArticles(response.data)
      setMeta(response.meta)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load articles')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadArticles({ page: 1 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm, selectedTags])

  const availableTags = useMemo(() => {
    const tagSet = new Set()
    articles.forEach((article) => {
      article.tags?.forEach((tag) => tagSet.add(tag))
    })
    return Array.from(tagSet).sort()
  }, [articles])

  const handleSearch = (value) => {
    setSearchTerm(value)
  }

  const handleTagChange = (tags) => {
    setSelectedTags(tags)
  }

  const handlePageChange = (nextPage) => {
    if (nextPage < 1 || nextPage > meta.pages) return
    loadArticles({ page: nextPage })
  }

  const handleDelete = async (article) => {
    if (!window.confirm(`Delete "${article.title}"?`)) return
    try {
      await deleteArticle(article._id)
      loadArticles()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete article')
    }
  }

  const toggleUsers = async () => {
    if (!showUsers) {
      setLoadingUsers(true)
      setError('')
      try {
        const users = await fetchUsers()
        setUserList(users)
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load users')
      } finally {
        setLoadingUsers(false)
      }
    }
    setShowUsers((prev) => !prev)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Manage articles and generate AI summaries.
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          {user?.role === 'admin' && (
            <button type="button" className="btn btn-secondary" onClick={toggleUsers}>
              {showUsers ? 'Hide Users' : 'View Users'}
            </button>
          )}
          <Link to="/articles/new" className="btn btn-primary self-start">
            New Article
          </Link>
        </div>
      </div>

      <div className="grid gap-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900 sm:grid-cols-[2fr_1fr]">
        <SearchBar defaultValue={searchTerm} onSearch={handleSearch} />
        <div className="sm:justify-self-end">
          <TagFilter tags={availableTags} selected={selectedTags} onChange={handleTagChange} />
        </div>
      </div>

      {error && (
        <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-700 dark:bg-red-900/30 dark:text-red-300">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-center text-sm text-gray-500 dark:text-gray-400">Loading...</div>
      ) : (
        <ArticleList articles={articles} currentUser={user} onDelete={handleDelete} />
      )}

      <div className="flex items-center justify-between rounded-md border border-gray-200 bg-white p-3 text-sm dark:border-gray-700 dark:bg-gray-900">
        <span>
          Page {meta.page} of {meta.pages} • {meta.total} results
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handlePageChange(meta.page - 1)}
            className="btn btn-secondary"
            disabled={meta.page <= 1}
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => handlePageChange(meta.page + 1)}
            className="btn btn-secondary"
            disabled={meta.page >= meta.pages}
          >
            Next
          </button>
        </div>
      </div>

      {showUsers && user?.role === 'admin' && (
        <section className="space-y-3 rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Users</h2>
            {loadingUsers && (
              <span className="text-sm text-gray-500 dark:text-gray-400">Loading…</span>
            )}
          </div>
          {userList.length ? (
            <ul className="divide-y divide-gray-200 dark:divide-gray-700">
              {userList.map((item) => (
                <li key={item._id} className="py-2">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {item.name} ({item.role})
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{item.email}</p>
                </li>
              ))}
            </ul>
          ) : (
            !loadingUsers && (
              <p className="text-sm text-gray-500 dark:text-gray-400">No users found.</p>
            )
          )}
        </section>
      )}
    </div>
  )
}

export default Dashboard

