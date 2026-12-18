import { ChalkboardTeacherIcon, StudentIcon } from '@phosphor-icons/react'
import RoleCard from '../components/RoleCard'

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 pt-10 pb-16 sm:pt-16">
      <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        Build a great AI prompt in under a minute
      </h1>
      <p className="mt-3 max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">
        Prompts matched to your exam specification, ready to open in Copilot, ChatGPT or Gemini.
      </p>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2" aria-label="Who are you?">
        <RoleCard
          icon={ChalkboardTeacherIcon}
          title="I'm a teacher"
          description="Plan lessons, check understanding and adapt for your class."
        />
        <RoleCard
          icon={StudentIcon}
          title="I'm a student"
          description="Learn, revise and test yourself, with AI as your tutor."
        />
      </ul>
    </main>
  )
}
