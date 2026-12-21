import HookCard from "@/components/HookCard"
import { hooks } from "@/lib/hooks"

const Home = () => {
  const hasHooks = hooks.length > 0

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-4 py-12 sm:px-8 sm:py-16">
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold tracking-tight text-balance text-zinc-950 sm:text-4xl dark:text-zinc-50">
          HookHub
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-pretty text-zinc-600 dark:text-zinc-400">
          Hooks are commands that Claude Code runs automatically at set points, such as before a tool call or when
          Claude finishes. Browse open-source hooks and open each repository to read its source and setup
          instructions.{" "}
          <a
            href="https://code.claude.com/docs/en/hooks-guide"
            className="rounded font-medium text-zinc-950 underline underline-offset-4 hover:text-zinc-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:text-zinc-50 dark:hover:text-zinc-300 dark:focus-visible:outline-zinc-50"
          >
            Learn how hooks work
          </a>
        </p>
        {hasHooks && (
          <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
            {hooks.length} {hooks.length === 1 ? "hook" : "hooks"}
          </p>
        )}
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
