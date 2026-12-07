# HookHub MVP specification

## Product overview

HookHub is a browsable catalog of open-source hooks for Claude Code. A developer can scan a single page, understand what each hook does, and open the GitHub repository to inspect its implementation and usage instructions.

## MVP scope and user stories

The home page shows a curated collection of hooks in a card grid. GitHub repositories are the source for each entry. The catalog is read-only.

- As a Claude Code user, I can scan hook names, categories, and short descriptions to decide which hooks to explore.
- As a developer, I can follow a card’s GitHub link to review the hook’s source and setup instructions.
- As a visitor on a phone, I can browse the same catalog and open its links without horizontal scrolling.

## Hook data

| Field | Type | Meaning |
| --- | --- | --- |
| `name` | String | The hook’s human-readable name. |
| `category` | String | The hook’s purpose, such as Formatting, Notifications, or Validation. |
| `description` | String | A short explanation of what it does and, when useful, when it runs. |
| `repositoryUrl` | String | An HTTPS link to the public GitHub repository that contains the hook. |

Confirm that the repository contains the hook, that its license permits sharing, and that the description reflects its documented behavior. Claude Code events such as `PostToolUse` describe when a hook runs. Catalog categories describe what the hook does. [Claude Code hooks guide](https://code.claude.com/docs/en/hooks-guide)

## Interface

- Show the HookHub title, a short description of the catalog, and the hook grid on `/`.
- Give each card a heading, a visible category, a short description, and a GitHub link whose accessible name identifies the hook or repository.
- Use one column on narrow screens and multiple columns where space allows. Preserve a clear reading order and visible keyboard focus.
- If the catalog is empty, explain that there are currently no hooks to display.

## Architecture and implementation plan

1. Read this specification before implementing a change to the catalog. Use the root `CLAUDE.md` for repository conventions.
2. Define the hook type and keep the curated entries in a local TypeScript module. Update the collection by editing that module.
3. Render the catalog on `app/page.tsx` with the existing Next.js App Router, React, TypeScript, and Tailwind CSS. Use semantic HTML and ordinary links for the static browsing experience.
4. Check the home page at narrow and wide viewport widths, tab through the links, verify that each one points to its intended repository, and run `npm run lint`.

## Acceptance criteria

- `/` displays every entry from the curated collection in a responsive card grid.
- Each card exposes the hook’s name, category, description, and GitHub link.
- The links are reachable by keyboard, and the layout fits a narrow mobile viewport.
- An empty collection shows a clear empty state.

## Future considerations

Consider category filters, search, and community submissions after the display-only catalog is working.
