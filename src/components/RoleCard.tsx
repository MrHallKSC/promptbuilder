import type { Icon } from '@phosphor-icons/react'

interface RoleCardProps {
  icon: Icon
  title: string
  description: string
}

/** One of the two choices on the home page. Not clickable until the journey is built (Stage 3). */
export default function RoleCard({ icon: RoleIcon, title, description }: RoleCardProps) {
  return (
    <li className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
      <div className="flex items-start justify-between gap-4">
        <div className="grid size-12 place-items-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400">
          <RoleIcon size={28} aria-hidden="true" />
        </div>
        <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
          Coming soon
        </span>
      </div>
      <h2 className="mt-4 text-lg font-semibold">{title}</h2>
      <p className="mt-1 text-neutral-600 dark:text-neutral-400">{description}</p>
    </li>
  )
}
