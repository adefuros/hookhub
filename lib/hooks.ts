export type Hook = {
  name: string
  category: string
  description: string
  repositoryUrl: string
}

export const hooks: Hook[] = [
  {
    name: "Claude Code Prompt Improver",
    category: "Productivity",
    description:
      "Checks each prompt for clarity when you submit it and asks a few grounded questions only when a request is genuinely vague, so Claude gets it right on the first try.",
    repositoryUrl: "https://github.com/severity1/claude-code-prompt-improver",
  },
  {
    name: "Claude Code Notifier",
    category: "Notifications",
    description:
      "A Rust CLI that runs on the Notification event and shows native desktop notifications on macOS, Windows and Linux, with optional sounds on macOS.",
    repositoryUrl: "https://github.com/wyattjoh/claude-code-notification",
  },
  {
    name: "claude-ignore",
    category: "Security",
    description:
      "A PreToolUse hook that stops Claude from reading files that match patterns in .claudeignore files, using gitignore-style rules.",
    repositoryUrl: "https://github.com/li-zhixin/claude-ignore",
  },
  {
    name: "tool-gate-hook",
    category: "Permissions",
    description:
      "A PreToolUse hook that allows, denies or forces a prompt for tool calls based on TOML rules, and records every call to a JSONL audit log.",
    repositoryUrl: "https://github.com/kornysietsma/tool-gate-hook",
  },
  {
    name: "Clawback",
    category: "Validation",
    description:
      "Runs your type checker and linter when Claude tries to stop, and blocks the stop on errors in files you changed, giving up after three blocks in a row.",
    repositoryUrl: "https://github.com/LZong-tw/clawback",
  },
]
