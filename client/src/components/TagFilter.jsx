const TagFilter = ({ tags = [], selected = [], onChange }) => {
  const toggleTag = (tag) => {
    if (selected.includes(tag)) {
      onChange(selected.filter((item) => item !== tag))
    } else {
      onChange([...selected, tag])
    }
  }

  if (!tags.length) return null

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <button
          key={tag}
          type="button"
          onClick={() => toggleTag(tag)}
          className={`rounded-full px-3 py-1 text-xs font-medium transition ${
            selected.includes(tag)
              ? 'bg-brand text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600'
          }`}
        >
          #{tag}
        </button>
      ))}
    </div>
  )
}

export default TagFilter

