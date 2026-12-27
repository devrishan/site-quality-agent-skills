# Site Quality Agent Skills

**Evidence-led website quality skills for compatible coding agents.**

Each skill follows the open Agent Skills format and can be installed separately into compatible clients. The workflows are provider-neutral: they use only the browser, repository, and reporting tools already available in the agent's environment.

[MIT License](LICENSE) · [Agent Skills specification](https://agentskills.io/specification) · [Contributing](CONTRIBUTING.md)

## Skills

| Skill | Best for |
| --- | --- |
| [UI Quality Audit](.agents/skills/ui-quality-audit/SKILL.md) | Responsive layout, visual consistency, theme, and interaction issues. |
| [Accessibility Audit](.agents/skills/accessibility-audit/SKILL.md) | WCAG 2.2 checks, keyboard and assistive-technology behavior, and evidence-based accessibility findings. |
| [Web Performance Audit](.agents/skills/web-performance-audit/SKILL.md) | Core Web Vitals, field-versus-lab evidence, and measured page performance. |
| [Technical SEO Audit](.agents/skills/technical-seo-audit/SKILL.md) | Crawlability, indexability, canonicals, metadata, sitemaps, structured data, and rendering. |
| [Security Audit](.agents/skills/security-audit/SKILL.md) | Application and API risks, access control, sensitive data, dependencies, cloud configuration, and AI tool boundaries. |

All five skills inspect first, show evidence, and make scoped fixes only when requested.

## Install

Install one skill into the current project with the skills CLI:

    npx skills add devrishan/site-quality-agent-skills --skill ui-quality-audit
    npx skills add devrishan/site-quality-agent-skills --skill accessibility-audit
    npx skills add devrishan/site-quality-agent-skills --skill web-performance-audit
    npx skills add devrishan/site-quality-agent-skills --skill technical-seo-audit
    npx skills add devrishan/site-quality-agent-skills --skill security-audit

The CLI supports many coding agents and can target available clients. Its supported tools and options change over time; check the current [skills CLI documentation](https://github.com/vercel-labs/skills). The open [Agent Skills specification](https://agentskills.io/specification) defines the shared skill folder and SKILL.md format, while each client controls where and how it discovers skills.

For manual installation, copy a complete skill folder into the destination agent's supported skills directory. Antigravity and Codex discover project skills under .agents/skills/<skill-name>; Claude Code uses .claude/skills/<skill-name>. Other clients may use another directory or may not support the format. Follow the destination client's current documentation, including [Antigravity's skill guide](https://antigravity.google/docs/skills).

## Try a skill

### UI review

    Audit the public pages in this project at 360, 390, 768, 900, 1280, and 1440 CSS pixels in light and dark themes. Use the actual product and audience context to guide the visual review. Separate evidence from assumptions, identify product-specific hierarchy and composition, and avoid generic AI defaults or fake imperfections. Show route and viewport evidence, rank confirmed issues, then fix shared causes and recheck affected views. Do not invent proof or deploy.

### Technical SEO review

    Audit the requested site and its key page templates. Check HTTP status, robots and indexability, canonicals, sitemap parity, rendered metadata, structured data, and performance evidence. Sample at most 100 URLs unless I give another limit. Do not ask me to paste credentials or change production settings.

### Accessibility review

    Audit these routes against WCAG 2.2 AA using the browser and tools available here. Combine automated checks with keyboard, focus, zoom/reflow, form, and content review. Report route-level evidence and clearly state what automation cannot establish. Do not claim conformance from an automated scan alone.

### Performance review

    Audit these page templates for performance. Separate real-user field data from repeatable lab measurements, name the source and date, and investigate the largest measured bottlenecks before recommending changes. Do not treat a single lab score as field performance or a ranking guarantee.

### Security review

    Review this repository and its API boundaries for security defects. Trace authentication, server-side authorization, tenant and object ownership, input handling, secrets, dependencies, deployment configuration, and any AI tool permissions. Report only evidence-backed findings with impact and confidence. Do not probe production, access secrets, or change code unless I explicitly ask.

## What these skills need

These are instruction bundles, not browser, search, analytics, or cloud connectors. They do not add credentials, API access, telemetry, or automation. An agent can only inspect a live site or interact with a product when its environment already provides the needed tools or the user supplies the relevant material. Reports must name those limits.

## Layout

    .agents/skills/
    ├── ui-quality-audit/
    │   ├── SKILL.md
    │   └── references/
    ├── accessibility-audit/
    │   ├── SKILL.md
    │   └── references/
    ├── web-performance-audit/
    │   ├── SKILL.md
    │   └── references/
    ├── security-audit/
    │   ├── SKILL.md
    │   └── references/
    └── technical-seo-audit/
        ├── SKILL.md
        └── references/

Each skill is independently installable. Add future skills as separate directories rather than making one oversized instruction file.

## Validate changes

Run `node scripts/validate-skills.mjs` before submitting a change. It checks each skill's `SKILL.md` frontmatter, confirms the skill name matches its folder, and verifies that local Markdown links resolve inside that skill. It uses only Node.js built-ins; external links and full YAML conformance are not checked. GitHub Actions runs this check and smoke-tests the CLI install layout for Codex, Claude Code, Antigravity, Cursor, and Gemini CLI on pushes and pull requests.

## Related SEO project

The existing [antigravity-seo](https://github.com/devrishan/antigravity-seo) repository is a separate Antigravity plugin with subagents and Python scripts. This repository does not copy its code or assume its runtime. The skills here are independently written, portable instruction workflows; none supplies browser automation, credentials, analytics data, or a cloud integration.

## Inspiration and attribution

The UI audit workflow was inspired by [Unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky, shared under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). This repository is independently authored and does not include Unslop source files.

## License

MIT. See [LICENSE](LICENSE).

