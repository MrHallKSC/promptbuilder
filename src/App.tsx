import Home from './app/Home'
import EnvironmentBanner from './components/EnvironmentBanner'
import SiteFooter from './components/SiteFooter'

export default function App() {
  return (
    <div className="flex min-h-dvh flex-col">
      <EnvironmentBanner />
      <header className="mx-auto flex w-full max-w-5xl items-center gap-3 px-4 py-4">
        <img src="/favicon.svg" alt="" className="size-8 rounded-lg" />
        <span className="text-lg font-semibold">PromptBuilder</span>
      </header>
      <div className="flex-1">
        <Home />
      </div>
      <SiteFooter />
    </div>
  )
}
