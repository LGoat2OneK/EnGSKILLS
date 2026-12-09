# EnGSKILLS

EnGSKILLS is a structured catalogue of 115 collected engineering, design, marketing, and media skills, organized into seven categories and presented through a static, searchable interface.

Created by Mohamed ELANANI. The skills are collected from their original sources; this repository provides the catalogue, documentation, and viewer.

## Contents

- [Overview](#overview)
- [Repository layout](#repository-layout)
- [Skill catalogue](#skill-catalogue)
- [Using the viewer](#using-the-viewer)
- [Data model](#data-model)
- [Validation](#validation)
- [Compatibility](#compatibility)
- [Credits and licensing](#credits-and-licensing)

## Overview

The catalogue gives every skill a stable identifier, a category, a short description, a source path, and a list of typical outputs. The viewer renders those records as cards with category filters, full-text search, and a detail dialog.

Key properties:

- 115 skills across 7 categories
- Static site with no build step or server requirement
- Search, category filters, and per-skill detail views
- Light and dark themes with a persisted preference
- Print styles that render the full catalogue on paper
- Single source of truth in `skill-shelf/data.js`

## Repository layout

- `skills/` - collected skill folders, one per catalogue entry
- `skill-shelf/index.html` - page shell, metadata, and script loading
- `skill-shelf/styles.css` - layout, themes, interaction states, and print rules
- `skill-shelf/app.js` - rendering, filtering, search, dialog, theme, and motion
- `skill-shelf/data.js` - category definitions and all 115 skill records
- `scripts/validate-data.js` - schema, count, and folder alignment validation
- `README.md` - project documentation and the complete skill index

## Skill catalogue

The tables below list every skill with its source path and description. Each source path corresponds to a folder in `skills/`. The viewer reads the same records from `skill-shelf/data.js`.

### Summary

| Category | Skills |
| --- | ---: |
| [Marketing & Growth](#marketing--growth) | 50 |
| [Engineering](#engineering) | 21 |
| [Design & Frontend](#design--frontend) | 14 |
| [Motion / GSAP](#motion--gsap) | 8 |
| [Media Generation](#media-generation) | 6 |
| [Codebase Comprehension](#codebase-comprehension) | 9 |
| [Meta / Tooling](#meta--tooling) | 7 |
| **Total** | **115** |

### Marketing & Growth

| Skill | Source path | Description |
| --- | --- | --- |
| A/B Testing | `skills/ab-testing` | Plan and run controlled experiments that identify the better-performing variant, with a clear hypothesis and a statistically sound readout. |
| Ad Creative | `skills/ad-creative` | Produce and iterate advertising copy at scale, including headlines, descriptions, primary text, and platform-specific variations. |
| Ads | `skills/ads` | Plan and manage paid campaigns on Google, Meta, LinkedIn, and X, covering audience selection, bidding, and spend allocation. |
| AI SEO | `skills/ai-seo` | Optimize content to be cited by AI assistants and answer engines such as AI Overviews, ChatGPT, and Perplexity. |
| Analytics | `skills/analytics` | Design and implement measurement with GA4 events, GTM tags, UTM conventions, and tracking plans that hold up in review. |
| ASO | `skills/aso` | Audit and improve App Store and Google Play listings for keyword visibility, conversion, and install growth. |
| Attribution | `skills/attribution` | Determine which marketing channels generate revenue using attribution models, incrementality tests, and reconciled reporting. |
| Churn Prevention | `skills/churn-prevention` | Design cancellation flows, save offers, dunning sequences, and win-back campaigns that reduce subscriber loss. |
| Co-Marketing | `skills/co-marketing` | Find compatible partners and plan joint campaigns, cross-promotions, and co-branded initiatives. |
| Cold Email | `skills/cold-email` | Build B2B outbound programs covering prospect lists, sequences, sending infrastructure, deliverability, and reply handling. |
| Community Marketing | `skills/community-marketing` | Grow communities on Discord, Slack, forums, and Reddit into durable acquisition and retention channels. |
| Competitor Profiling | `skills/competitor-profiling` | Turn competitor websites into structured profiles covering positioning, pricing, product scope, and competitive gaps. |
| Competitors | `skills/competitors` | Create comparison and alternative pages that answer buyer questions and withstand factual review. |
| Content Strategy | `skills/content-strategy` | Define what to publish through topic clusters, editorial calendars, and content roadmaps tied to search demand. |
| Conversion Tracking | `skills/conversion-tracking` | Implement pixels, Conversions API, Enhanced Conversions, and GTM dataLayer events, verified against confirmed conversions. |
| Copy Editing | `skills/copy-editing` | Edit existing copy for clarity, accuracy, and consistency while preserving the author's voice. |
| Copywriting | `skills/copywriting` | Write landing pages, hero sections, and pricing pages grounded in a defined offer and audience. |
| CRO | `skills/cro` | Diagnose conversion problems on pages and forms, then correct layout, messaging, and points of friction. |
| Customer Research | `skills/customer-research` | Synthesize interviews, surveys, reviews, and support data into personas and voice-of-customer insight. |
| Directory Submissions | `skills/directory-submissions` | Plan and execute listings across startup, SaaS, AI, and MCP directories for discovery and backlinks. |
| Emails | `skills/emails` | Design lifecycle email programs, including welcome series, onboarding, re-engagement, and win-back flows. |
| Events | `skills/events` | Plan webinars, conferences, dinners, and trade show participation with follow-up that converts attendance into pipeline. |
| Free Tools | `skills/free-tools` | Build calculators, graders, and interactive resources that generate leads and earn links. |
| Influencer Marketing | `skills/influencer-marketing` | Select creators, structure partnerships, write briefs, and measure the return on sponsored content. |
| Launch | `skills/launch` | Coordinate product launches, Product Hunt releases, feature announcements, and release notes with a repeatable checklist. |
| Lead Magnets | `skills/lead-magnets` | Create ebooks, checklists, templates, and gated resources that justify an email address. |
| Link Building | `skills/link-building` | Earn authoritative links through prospecting, outreach, mention reclamation, and vendor due diligence. |
| Marketing Council | `skills/marketing-council` | Convene a simulated panel of experienced marketers to evaluate a question and return a structured recommendation. |
| Marketing Ideas | `skills/marketing-ideas` | Generate growth ideas, channel options, and campaign angles when the current plan has stalled. |
| Marketing Loops | `skills/marketing-loops` | Set up recurring marketing workflows that an agent can run daily or weekly, such as ad checks, content refreshes, and reply triage. |
| Marketing Plan | `skills/marketing-plan` | Produce a complete AARRR marketing plan with market sizing, budget allocation, and a 90-day roadmap. |
| Marketing Psychology | `skills/marketing-psychology` | Apply behavioral science, framing, and cognitive bias research to pages, pricing, and offers. |
| Offers | `skills/offers` | Design the commercial offer, including value stacks, guarantees, bonuses, scarcity, naming, and payment structure. |
| Onboarding | `skills/onboarding` | Design first-run flows and activation checklists that lead users to first value quickly. |
| Paywalls | `skills/paywalls` | Create in-app upgrade screens, trial walls, and feature gates placed at moments of demonstrated value. |
| Popups | `skills/popups` | Design exit-intent modals, email capture popups, and sticky bars with clear, non-intrusive behavior. |
| Pricing | `skills/pricing` | Set tiers, packaging, and price tests, and build pricing pages readable by both buyers and AI agents. |
| Product Marketing | `skills/product-marketing` | Maintain the core context document covering positioning, ideal customer profile, and brand voice. |
| Programmatic SEO | `skills/programmatic-seo` | Build template-driven page sets from structured data, including location, comparison, and directory pages. |
| Prospecting | `skills/prospecting` | Build qualified lead lists from buying signals and licensed data, enriched and verified before outreach. |
| Public Relations | `skills/public-relations` | Prepare press kits, journalist pitches, thought leadership, and crisis statements. |
| Referrals | `skills/referrals` | Design referral programs, affiliate payouts, and review campaigns that turn customers into a growth channel. |
| RevOps | `skills/revops` | Define lead scoring, routing, handoffs, and CRM hygiene so pipeline moves predictably. |
| Sales Enablement | `skills/sales-enablement` | Produce pitch decks, battle cards, one-pagers, demo scripts, and objection handling material. |
| Schema | `skills/schema` | Implement JSON-LD and structured data for rich results, knowledge panels, and machine-readable pages. |
| SEO Audit | `skills/seo-audit` | Diagnose technical SEO issues across crawling, indexing, Core Web Vitals, and ranking performance. |
| Signup | `skills/signup` | Reduce registration friction and improve trial activation through tested changes to the signup flow. |
| Site Architecture | `skills/site-architecture` | Plan sitemaps, URL structure, navigation, and internal linking before development begins. |
| SMS | `skills/sms` | Design SMS and WhatsApp programs, including welcome, cart recovery, post-purchase, and win-back flows. |
| Social | `skills/social` | Plan social content, calendars, video scripts, and listening across the platforms that matter to the audience. |

### Engineering

| Skill | Source path | Description |
| --- | --- | --- |
| API & Interface Design | `skills/api-and-interface-design` | Define stable API and module contracts across REST, GraphQL, and typed boundaries that do not break clients. |
| CI/CD & Automation | `skills/ci-cd-and-automation` | Build pipelines, quality gates, test runners, and deployment strategies that ship with confidence. |
| Code Review & Quality | `skills/code-review-and-quality` | Review changes across correctness, clarity, edge cases, and risk before merge. |
| Code Simplification | `skills/code-simplification` | Refactor for clarity without changing behavior and remove accumulated complexity. |
| Context Engineering | `skills/context-engineering` | Set up rules files, session context, and project conventions that keep agents effective. |
| Debugging & Error Recovery | `skills/debugging-and-error-recovery` | Find root causes systematically when tests fail, builds break, or behavior diverges from expectations. |
| Deprecation & Migration | `skills/deprecation-and-migration` | Plan and execute the retirement of legacy systems and the migration of their users. |
| Documentation & ADRs | `skills/documentation-and-adrs` | Write architecture decision records, API documentation, and decision logs for future maintainers. |
| Doubt-Driven Development | `skills/doubt-driven-development` | Apply adversarial review to non-trivial decisions before they are accepted. |
| Git Workflow & Versioning | `skills/git-workflow-and-versioning` | Define branching, commit, conflict resolution, release, tagging, and changelog practices. |
| Incremental Implementation | `skills/incremental-implementation` | Land large changes in small, reviewable increments instead of a single release. |
| Karpathy Guidelines | `skills/karpathy-guidelines` | Apply behavioral guidelines that reduce common coding errors through surgical changes and explicit assumptions. |
| Observability & Instrumentation | `skills/observability-and-instrumentation` | Add logging, metrics, tracing, and alerting so production behavior can be observed and diagnosed. |
| Performance Optimization | `skills/performance-optimization` | Improve frontend, backend, query, and database performance based on profiling rather than guesswork. |
| Planning & Task Breakdown | `skills/planning-and-task-breakdown` | Convert specifications into ordered, implementable tasks with realistic scope. |
| Security & Hardening | `skills/security-and-hardening` | Harden input handling, authentication, sessions, and third-party integrations. |
| Security Audit | `skills/security-audit` | Conduct focused vulnerability reviews, security assessments, and penetration test planning. |
| Shipping & Launch | `skills/shipping-and-launch` | Prepare production launches with checklists, monitoring, staged rollouts, and rollback plans. |
| Source-Driven Development | `skills/source-driven-development` | Ground implementation in official documentation and verify behavior against the version actually in use. |
| Spec-Driven Development | `skills/spec-driven-development` | Write a specification before coding when requirements are vague or the project is new. |
| Test-Driven Development | `skills/test-driven-development` | Write tests first to prove behavior, prevent regressions, and validate fixes. |

### Design & Frontend

| Skill | Source path | Description |
| --- | --- | --- |
| Brandkit | `skills/brandkit` | Create brand boards, logo systems, and identity decks with clear art direction. |
| Design Taste Frontend | `skills/taste-skill` | Build landing pages, portfolios, and redesigns with a defined visual direction instead of generic templates. |
| Design Taste v1 | `skills/taste-skill-v1` | Preserve the original design taste system for projects that depend on its exact behavior. |
| GPT Taste | `skills/gpt-tasteskill` | Build AIDA-structured pages with controlled layout variation, bento grids, and GSAP scroll choreography. |
| High-End Visual Design | `skills/soft-skill` | Apply the typography, spacing, shadow, and motion standards that make an interface feel premium. |
| Image-to-Code | `skills/image-to-code-skill` | Generate design references, analyze them, and implement the page section by section. |
| Imagegen Frontend Mobile | `skills/imagegen-frontend-mobile` | Produce app screen concepts presented in clean phone mockups for iOS and Android. |
| Imagegen Frontend Web | `skills/imagegen-frontend-web` | Generate one design reference per page section while maintaining a single palette and visual system. |
| Industrial Brutalist UI | `skills/brutalist-skill` | Build raw mechanical interfaces that combine Swiss typography with military terminal aesthetics. |
| Minimalist UI | `skills/minimalist-skill` | Design warm monochrome interfaces with typographic contrast, flat bento grids, and muted accents. |
| Redesign Existing Projects | `skills/redesign-skill` | Audit an existing product, remove generic patterns, and upgrade the visual system without breaking functionality. |
| Stitch Design Taste | `skills/stitch-skill` | Create DESIGN.md specifications that enforce premium design standards in Google Stitch. |
| Unslop | `skills/unslop` | Identify a product's own character, then correct spacing, color, typography, layout, and motion in that order. |
| Frontend UI Engineering | `skills/frontend-ui-engineering` | Build production-quality, accessible, responsive interfaces with real design-system adherence and thoughtful interaction patterns. |

### Motion / GSAP

| Skill | Source path | Description |
| --- | --- | --- |
| GSAP Core | `skills/gsap-core` | Work with the core tween API, including to, from, fromTo, easing, stagger, matchMedia, and reduced motion. |
| GSAP Frameworks | `skills/gsap-frameworks` | Integrate GSAP with Vue, Nuxt, Svelte, and SvelteKit, including lifecycle, scoping, and unmount cleanup. |
| GSAP Performance | `skills/gsap-performance` | Maintain 60fps animation using transforms, batching, and deliberate will-change usage. |
| GSAP Plugins | `skills/gsap-plugins` | Use ScrollTo, ScrollSmoother, Flip, Draggable, SplitText, SVG, physics, and CustomEase plugins. |
| GSAP React | `skills/gsap-react` | Integrate GSAP with React and Next.js using useGSAP, refs, gsap.context, and clean unmounts. |
| GSAP ScrollTrigger | `skills/gsap-scrolltrigger` | Build pinned, scrubbed, parallax, and scroll-linked animation sequences. |
| GSAP Timeline | `skills/gsap-timeline` | Sequence animation with timelines, position parameters, nesting, and playback control. |
| GSAP Utils | `skills/gsap-utils` | Apply utility helpers such as clamp, mapRange, interpolate, random, snap, toArray, wrap, and pipe. |

### Media Generation

| Skill | Source path | Description |
| --- | --- | --- |
| Higgsfield Generate | `skills/higgsfield-generate` | Generate images, video, 3D assets, and audio through the Higgsfield model stack. |
| Higgsfield Product Photoshoot | `skills/higgsfield-product-photoshoot` | Produce studio and lifestyle product photography, advertising packs, and virtual try-on imagery. |
| Higgsfield Soul ID | `skills/higgsfield-soul-id` | Train a reusable face model for identity-consistent image and video generation. |
| Higgsfield Websites | `skills/higgsfield-websites` | Build, edit, and deploy full-stack React 19 sites and applications on Cloudflare Workers. |
| Image | `skills/image` | Create marketing imagery including hero images, social graphics, mockups, banners, and Open Graph images. |
| Video | `skills/video` | Produce AI video, product demonstrations, programmatic video, and short-form clips. |

### Codebase Comprehension

| Skill | Source path | Description |
| --- | --- | --- |
| Understand | `skills/understand` | Generate an interactive knowledge graph of a codebase's architecture and relationships. |
| Understand Chat | `skills/understand-chat` | Query a codebase through its knowledge graph using natural language. |
| Understand Dashboard | `skills/understand-dashboard` | Explore a codebase knowledge graph in an interactive web dashboard. |
| Understand Diff | `skills/understand-diff` | Analyze git diffs and pull requests by affected components, impact, and risk. |
| Understand Domain | `skills/understand-domain` | Extract business domain logic into an interactive flow graph. |
| Understand Explain | `skills/understand-explain` | Produce detailed walkthroughs of a specific file, function, or module. |
| Understand Figma | `skills/understand-figma` | Convert a Figma file into a design knowledge graph with tokens and component relationships. |
| Understand Knowledge | `skills/understand-knowledge` | Map an LLM wiki into an entity graph with topic clusters and implicit relationships. |
| Understand Onboard | `skills/understand-onboard` | Generate an onboarding guide that helps new team members understand a project. |

### Meta / Tooling

| Skill | Source path | Description |
| --- | --- | --- |
| Browser Testing with DevTools | `skills/browser-testing-with-devtools` | Test in real browsers with DOM inspection, console monitoring, network logs, and runtime checks. |
| Find Skills | `skills/find-skills` | Discover and install skills when a task requires a capability that is not currently available. |
| Full Output Enforcement | `skills/output-skill` | Enforce complete output with no stubs or placeholders, including clean splits at token limits. |
| Idea Refine | `skills/idea-refine` | Stress-test a raw idea, expand the option space, and converge on a sharper concept. |
| Interview Me | `skills/interview-me` | Interview the requester one question at a time until the underlying intent is clear. |
| Reverse Engineer Anything | `skills/reverse-engineer-anything` | Decompile, compare versions, and reconstruct web applications as agent environments. |
| Using Agent Skills | `skills/using-agent-skills` | Route tasks to the appropriate skill through the meta-skill discovery workflow. |

## Using the viewer

Open `skill-shelf/index.html` in a modern browser. No installation, server, or build step is required.

Available interactions:

- Press `/` to focus search; press `Escape` to close the detail dialog.
- Use the category chips to filter the shelf; counts update with the active filter.
- Select any card to open its full record, including source path and outputs.
- Use `Copy name` or `Copy path` to copy a skill name or its `skills/<id>` path.
- Toggle the theme with the control in the masthead; the choice is stored in `localStorage`.
- Print the page to produce a two-column catalogue with all cards expanded.

The viewer loads GSAP and ScrollTrigger from a CDN for entrance and scroll reveals. If the CDN is unavailable, the page remains fully usable and falls back to native reveal handling. Animation adapts automatically to the operating system reduced-motion preference.

## Data model

All catalogue content lives in `skill-shelf/data.js`. Each skill record has the following shape:

```js
{
  n: 1,
  id: "ab-testing",
  name: "A/B Testing",
  cat: "marketing",
  desc: "Plan and run controlled experiments that identify the better-performing variant, with a clear hypothesis and a statistically sound readout.",
  builds: ["Experiment plans", "Variant tests", "ICE scoring"]
}
```

Field definitions:

- `n` - catalogue sequence number.
- `id` - unique kebab-case identifier and the folder name under `skills/`.
- `name` - display name.
- `cat` - category identifier, matching an entry in `CATS`.
- `desc` - single-sentence description of the skill.
- `builds` - representative outputs the skill can produce.

## Validation

Run the catalogue validator from the repository root:

```sh
node scripts/validate-data.js
```

It checks record and category counts, unique identifiers, required fields, valid category references, description formatting, the expected number of skills per category, and that every record maps to an existing folder in `skills/` with no unlisted folders.

## Compatibility

The viewer targets current versions of Chrome, Edge, Firefox, and Safari. It uses standard browser APIs and supports opening directly from the filesystem. JavaScript is required for rendering; the source data remains readable without it.

## Credits and licensing

Created and maintained by Mohamed ELANANI.

The skills are collected from their original authors and are not authored in this repository. Individual skills remain subject to the terms of their original sources. The catalogue structure and viewer present those skills in a consistent, inspectable format.
