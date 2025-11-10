import { Link } from 'react-router-dom'

const ArticleList = ({ articles = [], currentUser, onDelete }) => {
  const canEdit = (article) =>
    currentUser?.role === 'admin' || article.createdBy?._id === currentUser?.id

  const canDelete = (article) => currentUser?.role === 'admin'

  if (!articles.length) {
    return (
      <div className="rounded-lg border border-dashed border-gray-300 p-8 text-center text-gray-500 dark:border-gray-700 dark:text-gray-400">
        No articles found. Create one to get started.
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <article
          key={article._id}
          className="flex flex-col rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            {article.title}
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            By {article.createdBy?.name || 'Unknown'}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {article.tags?.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-blue-100 px-2 py-0.5 text-xs text-blue-700 dark:bg-blue-900/40 dark:text-blue-200"
              >
                #{tag}
              </span>
            ))}
          </div>
          <div className="mt-auto flex items-center gap-2 pt-4">
            <Link to={`/articles/${article._id}`} className="btn btn-secondary text-sm">
              View
            </Link>
            {canEdit(article) && (
              <Link to={`/articles/${article._id}/edit`} className="btn btn-secondary text-sm">
                Edit
              </Link>
            )}
            {canDelete(article) && (
              <button
                type="button"
                onClick={() => onDelete?.(article)}
                className="btn btn-secondary text-sm text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
              >
                Delete
              </button>
            )}
          </div>
        </article>
      ))}
    </div>
  )
}

export default ArticleList

