import type { Hook } from "@/lib/hooks"

type HookCardProps = {
  hook: Hook
}

const HookCard = ({ hook }: HookCardProps) => {
  const repositoryPath = hook.repositoryUrl.replace("https://github.com/", "")

  return (
    <article className="flex h-full flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
      <p className="w-fit rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
        {hook.category}
      </p>
      <h2 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">{hook.name}</h2>
      <p className="flex-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{hook.description}</p>
      <a
        href={hook.repositoryUrl}
        aria-label={`View ${hook.name} on GitHub (${repositoryPath})`}
        className="w-fit break-all rounded font-mono text-sm font-medium text-zinc-950 underline underline-offset-4 hover:text-zinc-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:text-zinc-50 dark:hover:text-zinc-300 dark:focus-visible:outline-zinc-50"
      >
        {repositoryPath}
      </a>
    </article>
  )
}

export default HookCard
