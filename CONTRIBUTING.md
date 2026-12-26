# Contributing

This repository uses the open Agent Skills format. Keep each skill usable on its own and avoid assumptions about one model, IDE, browser, or cloud provider.

## Adding a skill

1. Create a folder named after the skill under .agents/skills/.
2. Add a SKILL.md with valid YAML frontmatter containing name and description. The name must match the folder name.
3. Put detailed, optional material in a focused references/ directory and link to it with a relative path from SKILL.md.
4. State what the agent needs from its environment. Do not imply that instructions alone provide browser, cloud, or API access.
5. Cite external sources and respect their licenses.
6. Check the skill against the official Agent Skills specification and try installation with the skills CLI when practical.
7. Run `node scripts/validate-skills.mjs` to check the manifest basics and local Markdown links. The same validation runs in GitHub Actions for pushes and pull requests.

## Quality bar

- Use evidence from the actual project and distinguish observations from guesses.
- Preserve user changes and avoid destructive operations.
- Keep instructions concise, scoped, compatible with multiple agents, and discoverable through a precise description.
- Keep optional detail in references; avoid duplicating general manuals or relying on one cloud, browser, analytics provider, or AI product.
- Separate automated findings from manual checks and field data from lab measurements. Do not make certification, indexation, or ranking promises.
- Do not include secrets, private production data, or analytics collection.
- Cite current primary sources for standards or product behavior that can change. Record validation honestly; do not claim checks that were not performed.

## References

- Agent Skills specification: https://agentskills.io/specification
- skills CLI: https://github.com/vercel-labs/skills
