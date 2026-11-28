export function Tooltip({
  children,
  tooltip,
}: {
  children: React.ReactNode
  tooltip: string
}) {
  return (
    <div className="group relative inline-block">
      {children}
      <div
        role="tooltip"
        className="pointer-events-none invisible absolute left-1/2 z-10 -translate-x-1/2 rounded bg-zinc-800 px-2 py-1 text-sm whitespace-nowrap text-white opacity-0 shadow-lg transition-all duration-200 ease-out group-focus-within:visible group-focus-within:-translate-y-0.5 group-focus-within:opacity-100 group-hover:visible group-hover:-translate-y-0.5 group-hover:opacity-100 dark:bg-zinc-100 dark:text-zinc-800"
      >
        {tooltip}
      </div>
    </div>
  )
}
