import { buildInfo, formatBuildInfo } from '../lib/buildInfo'

export default function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-6 text-sm text-neutral-600 dark:text-neutral-400">
        <p>PromptBuilder · for teachers and students</p>
        <p data-testid="build-info">{formatBuildInfo(buildInfo)}</p>
      </div>
    </footer>
  )
}
