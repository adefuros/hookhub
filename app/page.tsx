import HookCard from "@/components/HookCard"
import { hooks } from "@/lib/hooks"

const Home = () => {
  const hasHooks = hooks.length > 0

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-4 py-12 sm:px-8 sm:py-16">
      <header className="flex flex-col gap-3">
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">HookHub</h1>
        <p className="max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          A curated catalog of open-source hooks for Claude Code. Browse what each hook does and open its GitHub
          repository to read the source and setup instructions.
        </p>
      </header>

      {!hasHooks && (
        <p className="rounded-xl border border-dashed border-zinc-300 p-8 text-center text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
          There are currently no hooks to display.
        </p>
      )}

      {hasHooks && (
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {hooks.map((hook) => (
            <li key={hook.repositoryUrl}>
              <HookCard hook={hook} />
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default Home
