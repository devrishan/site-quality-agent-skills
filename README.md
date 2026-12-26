# Site Quality Agent Skills

An open, modular collection of practical website quality skills for AI coding agents. Skills follow the portable Agent Skills format so one skill can be installed into several compatible tools.

## Available skills

### UI Quality Audit

Review and improve a site's interface using observed evidence across routes, mobile/tablet/desktop viewports, and light/dark themes. The skill audits first, ranks issues by impact, and makes focused changes when requested.

- Find overlap, clipping, unwanted horizontal scrolling, unreadable text, broken imagery, and awkward responsive behavior.
- Preserve the project's own design tokens, shared components, content, and route behavior.
- Check accessible interaction states, keyboard use, touch targets, and reduced motion.
- Report what was actually inspected and verified.

## Install with a skills-compatible AI tool

The open Agent Skills specification is implemented by a growing set of coding agents; discovery paths and available tools vary by client. Install this skill into the current project with the open skills CLI:

    npx skills add devrishan/site-quality-agent-skills --skill ui-quality-audit

The CLI can target supported agents; see its current agent list and options in the skills CLI documentation:
https://github.com/vercel-labs/skills

For manual installation, copy the complete ui-quality-audit folder into the skill directory supported by your agent. Antigravity and Codex use .agents/skills/ui-quality-audit; Claude Code uses .claude/skills/ui-quality-audit.

After installation, invoke /ui-quality-audit or ask the agent to audit the website UI.

This is an instruction skill, not a browser or cloud connector. It does not add API access, credentials, telemetry, or browser automation. An agent can only perform checks supported by its environment; the skill tells it to report those limits.

## Structure

    .agents/skills/ui-quality-audit/
    ├── SKILL.md
    └── references/
        ├── audit-matrix.md
        └── report-template.md

Each future skill will live in its own directory with its own SKILL.md and focused reference files. The existing [antigravity-seo project](https://github.com/devrishan/antigravity-seo) is a separate Antigravity plugin with subagents and Python tooling; it is not copied here. A portable SEO module can be added after its tool and credential requirements are reviewed. The official format is documented at https://agentskills.io/specification.

## Inspiration and attribution

The audit-first workflow was inspired by [Unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky, shared under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). This repository is independently authored and does not include Unslop source files.

## Contributing

Propose a focused skill or improvement with a reproducible use case. Keep skill instructions portable, document any product-specific limitations, and cite sources. Do not add credentials, analytics, or unrelated project data.

## License

MIT. See LICENSE.


