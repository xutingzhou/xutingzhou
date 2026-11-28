export function EmptyState() {
  return (
    <div className="flex flex-col items-center py-24 text-zinc-500 dark:text-zinc-400">
      <div className="empty-state-float">
        <svg
          width="150"
          height="150"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="mb-10"
        >
          <rect
            x="20"
            y="40"
            width="60"
            height="40"
            rx="4"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M20 40 L10 30 L40 30 L60 40"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            className="empty-state-lid-left"
          />
          <path
            d="M80 40 L90 30 L60 30 L40 40"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            className="empty-state-lid-right"
          />
          <circle
            cx="50"
            cy="50"
            r="2"
            fill="currentColor"
            className="empty-state-spark empty-state-spark-1"
          />
          <circle
            cx="45"
            cy="55"
            r="1.5"
            fill="currentColor"
            className="empty-state-spark empty-state-spark-2"
          />
          <circle
            cx="55"
            cy="55"
            r="1.5"
            fill="currentColor"
            className="empty-state-spark empty-state-spark-3"
          />
        </svg>
      </div>
      <p className="text-lg">No articles found.</p>
    </div>
  )
}
