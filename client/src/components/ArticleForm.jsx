import { useEffect, useState } from 'react'

const ArticleForm = ({ initialData = null, onSubmit, isSubmitting }) => {
  const [title, setTitle] = useState(initialData?.title || '')
  const [content, setContent] = useState(initialData?.content || '')
  const [tags, setTags] = useState((initialData?.tags || []).join(', '))
  const [error, setError] = useState('')

  useEffect(() => {
    if (!initialData) return
    setTitle(initialData.title || '')
    setContent(initialData.content || '')
    setTags((initialData.tags || []).join(', '))
  }, [initialData])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title || !content) {
      setError('Title and content are required')
      return
    }
    setError('')
    const tagList = tags
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean)
    onSubmit({ title, content, tags: tagList })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-700 dark:bg-red-900/30 dark:text-red-300">
          {error}
        </div>
      )}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Title
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand dark:border-gray-700 dark:bg-gray-900"
          placeholder="Enter article title"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Tags (comma separated)
        </label>
        <input
          type="text"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand dark:border-gray-700 dark:bg-gray-900"
          placeholder="ai, research, ml"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Content
        </label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={10}
          className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand dark:border-gray-700 dark:bg-gray-900"
          placeholder="Write your article content here..."
        />
      </div>

      <div className="flex items-center gap-3">
        <button type="submit" disabled={isSubmitting} className="btn btn-primary">
          {isSubmitting ? 'Saving...' : 'Save Article'}
        </button>
      </div>
    </form>
  )
}

export default ArticleForm

