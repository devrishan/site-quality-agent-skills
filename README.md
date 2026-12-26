# Site Quality Agent Skills

**Evidence-led, modular skills for improving websites across AI coding agents.**

Each skill uses the open Agent Skills format and can be installed separately into compatible clients.

[MIT License](LICENSE) · [Agent Skills specification](https://agentskills.io/specification) · [Contributing](CONTRIBUTING.md)

## Skills

| Skill | Best for |
| --- | --- |
| [UI Quality Audit](.agents/skills/ui-quality-audit/SKILL.md) | Responsive layout, theme, accessibility, and interaction issues. |
| [Technical SEO Audit](.agents/skills/technical-seo-audit/SKILL.md) | Crawlability, indexability, canonicals, metadata, sitemaps, structured data, rendering, and measured performance. |

Both skills inspect first, show evidence, and make scoped fixes only when requested.

## Install

Install one skill into the current project with the skills CLI:

    npx skills add devrishan/site-quality-agent-skills --skill ui-quality-audit
    npx skills add devrishan/site-quality-agent-skills --skill technical-seo-audit

The CLI supports many coding agents and can target available clients. Its supported tools and options change over time; check the current [skills CLI documentation](https://github.com/vercel-labs/skills). The open [Agent Skills specification](https://agentskills.io/specification) defines the shared skill folder and SKILL.md format, while each client controls where and how it discovers skills.

For manual installation, copy a complete skill folder into the destination agent's supported skills directory. Antigravity and Codex use .agents/skills/<skill-name>; Claude Code uses .claude/skills/<skill-name>. Other clients may use another directory or may not support the format.

## Try a skill

### UI review

    Audit the public pages in this project at 360, 390, 768, 900, 1280, and 1440 CSS pixels in light and dark themes. Show route and viewport evidence, rank confirmed issues, then fix the shared causes and recheck the affected views. Do not deploy.

### Technical SEO review

    Audit the requested site and its key page templates. Check HTTP status, robots and indexability, canonicals, sitemap parity, rendered metadata, structured data, and performance evidence. Sample at most 100 URLs unless I give another limit. Do not ask me to paste credentials or change production settings.

## What these skills need

These are instruction bundles, not browser, search, analytics, or cloud connectors. They do not add credentials, API access, telemetry, or automation. An agent can only inspect a live site or interact with a product when its environment already provides the needed tools or the user supplies the relevant material. Reports must name those limits.

## Layout

    .agents/skills/
    ├── ui-quality-audit/
    │   ├── SKILL.md
    │   └── references/
    └── technical-seo-audit/
        ├── SKILL.md
        └── references/

Each skill is independently installable. Add future skills as separate directories rather than making one oversized instruction file.

## Related SEO project

The existing [antigravity-seo](https://github.com/devrishan/antigravity-seo) repository is a separate Antigravity plugin with subagents and Python scripts. This repository does not copy its code or assume its runtime. The technical SEO skill here is a portable, instruction-only workflow that can grow after its own evidence and portability review.

## Inspiration and attribution

The UI audit workflow was inspired by [Unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky, shared under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). This repository is independently authored and does not include Unslop source files.

## License

MIT. See [LICENSE](LICENSE).

