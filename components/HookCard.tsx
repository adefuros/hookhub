import type { Hook } from "@/lib/hooks"

type HookCardProps = {
  hook: Hook
}

const GITHUB_HOSTS = new Set(["github.com", "www.github.com"])

const getRepositoryPath = (url: string): string => {
  try {
    const { hostname, pathname } = new URL(url)

    if (!GITHUB_HOSTS.has(hostname)) {
      return url
    }

    const path = pathname.replace(/^\/+|\/+$/g, "").replace(/\.git$/, "")

    return path || url
  } catch {
    return url
  }
}

const HookCard = ({ hook }: HookCardProps) => {
  const repositoryPath = getRepositoryPath(hook.repositoryUrl)

  return (
    <article className="relative flex h-full flex-col rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition-colors hover:border-zinc-400 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-zinc-950 sm:p-6 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-600 dark:has-[a:focus-visible]:outline-zinc-50">
      <h2 className="text-lg leading-snug font-semibold text-balance text-zinc-950 sm:text-xl dark:text-zinc-50">
        {hook.name}
      </h2>
      <p className="mt-2 w-fit rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
        <span className="sr-only">Category: </span>
        {hook.category}
      </p>
      <p className="mt-4 flex-1 text-sm leading-6 text-pretty text-zinc-600 sm:text-base sm:leading-7 dark:text-zinc-400">
        {hook.description}
      </p>
      <div className="mt-5 border-t border-zinc-100 pt-4 dark:border-zinc-800">
        <a
          href={hook.repositoryUrl}
          aria-label={`View ${hook.name} on GitHub (${repositoryPath})`}
          className="inline-flex max-w-full items-start gap-1.5 font-mono text-sm font-medium text-zinc-950 underline underline-offset-4 after:absolute after:inset-0 after:rounded-xl hover:text-zinc-600 focus-visible:outline-none dark:text-zinc-50 dark:hover:text-zinc-300"
        >
          <span className="min-w-0 break-all">{repositoryPath}</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mt-0.5 size-4 shrink-0"
          >
            <path d="M5 11 11 5M6 5h5v5" />
          </svg>
        </a>
      </div>
    </article>
  )
}

export default HookCard
