# EnGSKILLS

EnGSKILLS is a structured catalogue of 115 engineering, design, marketing, and media skills, organized into seven categories and presented through a static, searchable interface.

Created by Mohamed ELANANI. This repository contains the viewer, the catalogue data, and the 115 skill folders under `skills/`. Every skill folder records its upstream repository, path, license, and modification status in `PROVENANCE.md` and in a local `SOURCE.md`.

## Website preview

![EnGSKILLS catalogue viewer showing the header, category filters, search field, and skill cards](skill-shelf/website_guide_prev.png)

The catalogue viewer with category filters, full-text search, and skill cards.

## Contents

- [Website preview](#website-preview)
- [Overview](#overview)
- [Repository layout](#repository-layout)
- [Skill catalogue](#skill-catalogue)
- [Using the viewer](#using-the-viewer)
- [Data model](#data-model)
- [Validation](#validation)
- [Privacy and network requests](#privacy-and-network-requests)
- [Licensing](#licensing)
- [Provenance](#provenance)
- [Third-party references](#third-party-references)
- [Compatibility](#compatibility)

## Overview

The catalogue gives every skill a stable identifier, a category, a short description, and a list of typical outputs. The viewer renders those records as cards with category filters, full-text search, and a detail dialog.

Key properties:

- 115 skills across 7 categories
- Static site with no build step or server requirement
- Search, category filters, and per-skill detail views
- Light and dark themes with a persisted preference
- Print styles that render the full catalogue on paper
- Single source of truth in `skill-shelf/data.js`
- 115 skill folders under `skills/`, each with a `SOURCE.md` and a per-skill entry in `PROVENANCE.md`
- Third-party content distributed only under verified permissive licenses

## Repository layout

- `skill-shelf/index.html` - page shell, metadata, and script loading
- `skill-shelf/styles.css` - layout, themes, interaction states, and print rules
- `skill-shelf/app.js` - rendering, filtering, search, dialog, theme, and motion
- `skill-shelf/data.js` - category definitions and all 115 skill records
- `skills/` - 115 skill folders, each with `SKILL.md` and `SOURCE.md`
- `scripts/validate-data.js` - schema and count validation
- `README.md` - project documentation and the complete skill index
- `LICENSE` - MIT license covering the original code and catalogue text
- `NOTICE` - scope of that license and where third-party terms live
- `PROVENANCE.md` - per-skill upstream source, path, tag, license, and status
- `THIRD_PARTY_LICENSES.md` - full license texts and copyright notices
- `THIRD_PARTY_NOTICES.md` - CDN, dependency, and trademark disclosures
- `CONTRIBUTING.md` - contribution and provenance rules

## Skill catalogue

The tables below list every skill with its catalogue identifier and description. The viewer reads the same records from `skill-shelf/data.js`.

### Summary

| Category | Skills |
| --- | ---: |
| [Marketing & Growth](#marketing--growth) | 50 |
| [Engineering](#engineering) | 21 |
| [Design & Frontend](#design--frontend) | 14 |
| [Motion / GSAP](#motion--gsap) | 8 |
| [Media Generation](#media-generation) | 6 |
| [Codebase Comprehension](#codebase-comprehension) | 9 |
| [Meta / Tooling](#meta-tooling) | 7 |
| **Total** | **115** |

### Marketing & Growth

| Skill | Catalogue ID | Description |
| --- | --- | --- |
| A/B Testing | `ab-testing` | Plan and run controlled experiments that identify the better-performing variant, with a clear hypothesis and a statistically sound readout. |
| Ad Creative | `ad-creative` | Produce and iterate advertising copy at scale, including headlines, descriptions, primary text, and platform-specific variations. |
| Ads | `ads` | Plan and manage paid campaigns on Google, Meta, LinkedIn, and X, covering audience selection, bidding, and spend allocation. |
| AI SEO | `ai-seo` | Optimize content to be cited by AI assistants and answer engines such as AI Overviews, ChatGPT, and Perplexity. |
| Analytics | `analytics` | Design and implement measurement with GA4 events, GTM tags, UTM conventions, and tracking plans that hold up in review. |
| ASO | `aso` | Audit and improve App Store and Google Play listings for keyword visibility, conversion, and install growth. |
| Attribution | `attribution` | Determine which marketing channels generate revenue using attribution models, incrementality tests, and reconciled reporting. |
| Churn Prevention | `churn-prevention` | Design cancellation flows, save offers, dunning sequences, and win-back campaigns that reduce subscriber loss. |
| Co-Marketing | `co-marketing` | Find compatible partners and plan joint campaigns, cross-promotions, and co-branded initiatives. |
| Cold Email | `cold-email` | Build B2B outbound programs covering prospect lists, sequences, sending infrastructure, deliverability, and reply handling. |
| Community Marketing | `community-marketing` | Grow communities on Discord, Slack, forums, and Reddit into durable acquisition and retention channels. |
| Competitor Profiling | `competitor-profiling` | Turn competitor websites into structured profiles covering positioning, pricing, product scope, and competitive gaps. |
| Competitors | `competitors` | Create comparison and alternative pages that answer buyer questions and withstand factual review. |
| Content Strategy | `content-strategy` | Define what to publish through topic clusters, editorial calendars, and content roadmaps tied to search demand. |
| Conversion Tracking | `conversion-tracking` | Implement pixels, Conversions API, Enhanced Conversions, and GTM dataLayer events, verified against confirmed conversions. |
| Copy Editing | `copy-editing` | Edit existing copy for clarity, accuracy, and consistency while preserving the author's voice. |
| Copywriting | `copywriting` | Write landing pages, hero sections, and pricing pages grounded in a defined offer and audience. |
| CRO | `cro` | Diagnose conversion problems on pages and forms, then correct layout, messaging, and points of friction. |
| Customer Research | `customer-research` | Synthesize interviews, surveys, reviews, and support data into personas and voice-of-customer insight. |
| Directory Submissions | `directory-submissions` | Plan and execute listings across startup, SaaS, AI, and MCP directories for discovery and backlinks. |
| Emails | `emails` | Design lifecycle email programs, including welcome series, onboarding, re-engagement, and win-back flows. |
| Events | `events` | Plan webinars, conferences, dinners, and trade show participation with follow-up that converts attendance into pipeline. |
| Free Tools | `free-tools` | Build calculators, graders, and interactive resources that generate leads and earn links. |
| Influencer Marketing | `influencer-marketing` | Select creators, structure partnerships, write briefs, and measure the return on sponsored content. |
| Launch | `launch` | Coordinate product launches, Product Hunt releases, feature announcements, and release notes with a repeatable checklist. |
| Lead Magnets | `lead-magnets` | Create ebooks, checklists, templates, and gated resources that justify an email address. |
| Link Building | `link-building` | Earn authoritative links through prospecting, outreach, mention reclamation, and vendor due diligence. |
| Marketing Council | `marketing-council` | Convene a simulated panel of experienced marketers to evaluate a question and return a structured recommendation. |
| Marketing Ideas | `marketing-ideas` | Generate growth ideas, channel options, and campaign angles when the current plan has stalled. |
| Marketing Loops | `marketing-loops` | Set up recurring marketing workflows that an agent can run daily or weekly, such as ad checks, content refreshes, and reply triage. |
| Marketing Plan | `marketing-plan` | Produce a complete AARRR marketing plan with market sizing, budget allocation, and a 90-day roadmap. |
| Marketing Psychology | `marketing-psychology` | Apply behavioral science, framing, and cognitive bias research to pages, pricing, and offers. |
| Offers | `offers` | Design the commercial offer, including value stacks, guarantees, bonuses, scarcity, naming, and payment structure. |
| Onboarding | `onboarding` | Design first-run flows and activation checklists that lead users to first value quickly. |
| Paywalls | `paywalls` | Create in-app upgrade screens, trial walls, and feature gates placed at moments of demonstrated value. |
| Popups | `popups` | Design exit-intent modals, email capture popups, and sticky bars with clear, non-intrusive behavior. |
| Pricing | `pricing` | Set tiers, packaging, and price tests, and build pricing pages readable by both buyers and AI agents. |
| Product Marketing | `product-marketing` | Maintain the core context document covering positioning, ideal customer profile, and brand voice. |
| Programmatic SEO | `programmatic-seo` | Build template-driven page sets from structured data, including location, comparison, and directory pages. |
| Prospecting | `prospecting` | Build qualified lead lists from buying signals and licensed data, enriched and verified before outreach. |
| Public Relations | `public-relations` | Prepare press kits, journalist pitches, thought leadership, and crisis statements. |
| Referrals | `referrals` | Design referral programs, affiliate payouts, and review campaigns that turn customers into a growth channel. |
| RevOps | `revops` | Define lead scoring, routing, handoffs, and CRM hygiene so pipeline moves predictably. |
| Sales Enablement | `sales-enablement` | Produce pitch decks, battle cards, one-pagers, demo scripts, and objection handling material. |
| Schema | `schema` | Implement JSON-LD and structured data for rich results, knowledge panels, and machine-readable pages. |
| SEO Audit | `seo-audit` | Diagnose technical SEO issues across crawling, indexing, Core Web Vitals, and ranking performance. |
| Signup | `signup` | Reduce registration friction and improve trial activation through tested changes to the signup flow. |
| Site Architecture | `site-architecture` | Plan sitemaps, URL structure, navigation, and internal linking before development begins. |
| SMS | `sms` | Design SMS and WhatsApp programs, including welcome, cart recovery, post-purchase, and win-back flows. |
| Social | `social` | Plan social content, calendars, video scripts, and listening across the platforms that matter to the audience. |

### Engineering

| Skill | Catalogue ID | Description |
| --- | --- | --- |
| API & Interface Design | `api-and-interface-design` | Define stable API and module contracts across REST, GraphQL, and typed boundaries that do not break clients. |
| CI/CD & Automation | `ci-cd-and-automation` | Build pipelines, quality gates, test runners, and deployment strategies that ship with confidence. |
| Code Review & Quality | `code-review-and-quality` | Review changes across correctness, clarity, edge cases, and risk before merge. |
| Code Simplification | `code-simplification` | Refactor for clarity without changing behavior and remove accumulated complexity. |
| Context Engineering | `context-engineering` | Set up rules files, session context, and project conventions that keep agents effective. |
| Debugging & Error Recovery | `debugging-and-error-recovery` | Find root causes systematically when tests fail, builds break, or behavior diverges from expectations. |
| Deprecation & Migration | `deprecation-and-migration` | Plan and execute the retirement of legacy systems and the migration of their users. |
| Documentation & ADRs | `documentation-and-adrs` | Write architecture decision records, API documentation, and decision logs for future maintainers. |
| Doubt-Driven Development | `doubt-driven-development` | Apply adversarial review to non-trivial decisions before they are accepted. |
| Git Workflow & Versioning | `git-workflow-and-versioning` | Define branching, commit, conflict resolution, release, tagging, and changelog practices. |
| Incremental Implementation | `incremental-implementation` | Land large changes in small, reviewable increments instead of a single release. |
| Karpathy Guidelines | `karpathy-guidelines` | Apply behavioral guidelines that reduce common coding errors through surgical changes and explicit assumptions. |
| Observability & Instrumentation | `observability-and-instrumentation` | Add logging, metrics, tracing, and alerting so production behavior can be observed and diagnosed. |
| Performance Optimization | `performance-optimization` | Improve frontend, backend, query, and database performance based on profiling rather than guesswork. |
| Planning & Task Breakdown | `planning-and-task-breakdown` | Convert specifications into ordered, implementable tasks with realistic scope. |
| Security & Hardening | `security-and-hardening` | Harden input handling, authentication, sessions, and third-party integrations. |
| Security Audit | `security-audit` | Conduct focused vulnerability reviews, security assessments, and penetration test planning. |
| Shipping & Launch | `shipping-and-launch` | Prepare production launches with checklists, monitoring, staged rollouts, and rollback plans. |
| Source-Driven Development | `source-driven-development` | Ground implementation in official documentation and verify behavior against the version actually in use. |
| Spec-Driven Development | `spec-driven-development` | Write a specification before coding when requirements are vague or the project is new. |
| Test-Driven Development | `test-driven-development` | Write tests first to prove behavior, prevent regressions, and validate fixes. |

### Design & Frontend

| Skill | Catalogue ID | Description |
| --- | --- | --- |
| Brandkit | `brandkit` | Create brand boards, logo systems, and identity decks with clear art direction. |
| Design Taste Frontend | `taste-skill` | Build landing pages, portfolios, and redesigns with a defined visual direction instead of generic templates. |
| Design Taste v1 | `taste-skill-v1` | Preserve the original design taste system for projects that depend on its exact behavior. |
| GPT Taste | `gpt-tasteskill` | Build AIDA-structured pages with controlled layout variation, bento grids, and GSAP scroll choreography. |
| High-End Visual Design | `soft-skill` | Apply the typography, spacing, shadow, and motion standards that make an interface feel premium. |
| Image-to-Code | `image-to-code-skill` | Generate design references, analyze them, and implement the page section by section. |
| Imagegen Frontend Mobile | `imagegen-frontend-mobile` | Produce app screen concepts presented in clean phone mockups for iOS and Android. |
| Imagegen Frontend Web | `imagegen-frontend-web` | Generate one design reference per page section while maintaining a single palette and visual system. |
| Industrial Brutalist UI | `brutalist-skill` | Build raw mechanical interfaces that combine Swiss typography with military terminal aesthetics. |
| Minimalist UI | `minimalist-skill` | Design warm monochrome interfaces with typographic contrast, flat bento grids, and muted accents. |
| Redesign Existing Projects | `redesign-skill` | Audit an existing product, remove generic patterns, and upgrade the visual system without breaking functionality. |
| Stitch Design Taste | `stitch-skill` | Create DESIGN.md specifications that enforce premium design standards in Google Stitch. |
| Unslop | `unslop` | Identify a product's own character, then correct spacing, color, typography, layout, and motion in that order. |
| Frontend UI Engineering | `frontend-ui-engineering` | Build production-quality, accessible, responsive interfaces with real design-system adherence and thoughtful interaction patterns. |

### Motion / GSAP

| Skill | Catalogue ID | Description |
| --- | --- | --- |
| GSAP Core | `gsap-core` | Work with the core tween API, including to, from, fromTo, easing, stagger, matchMedia, and reduced motion. |
| GSAP Frameworks | `gsap-frameworks` | Integrate GSAP with Vue, Nuxt, Svelte, and SvelteKit, including lifecycle, scoping, and unmount cleanup. |
| GSAP Performance | `gsap-performance` | Maintain 60fps animation using transforms, batching, and deliberate will-change usage. |
| GSAP Plugins | `gsap-plugins` | Use ScrollTo, ScrollSmoother, Flip, Draggable, SplitText, SVG, physics, and CustomEase plugins. |
| GSAP React | `gsap-react` | Integrate GSAP with React and Next.js using useGSAP, refs, gsap.context, and clean unmounts. |
| GSAP ScrollTrigger | `gsap-scrolltrigger` | Build pinned, scrubbed, parallax, and scroll-linked animation sequences. |
| GSAP Timeline | `gsap-timeline` | Sequence animation with timelines, position parameters, nesting, and playback control. |
| GSAP Utils | `gsap-utils` | Apply utility helpers such as clamp, mapRange, interpolate, random, snap, toArray, wrap, and pipe. |

### Media Generation

| Skill | Catalogue ID | Description |
| --- | --- | --- |
| Higgsfield Generate | `higgsfield-generate` | Generate images, video, 3D assets, and audio through the Higgsfield model stack. |
| Higgsfield Product Photoshoot | `higgsfield-product-photoshoot` | Produce studio and lifestyle product photography, advertising packs, and virtual try-on imagery. |
| Higgsfield Soul ID | `higgsfield-soul-id` | Train a reusable face model for identity-consistent image and video generation. |
| Higgsfield Websites | `higgsfield-websites` | Build, edit, and deploy full-stack React 19 sites and applications on Cloudflare Workers. |
| Image | `image` | Create marketing imagery including hero images, social graphics, mockups, banners, and Open Graph images. |
| Video | `video` | Produce AI video, product demonstrations, programmatic video, and short-form clips. |

### Codebase Comprehension

| Skill | Catalogue ID | Description |
| --- | --- | --- |
| Understand | `understand` | Generate an interactive knowledge graph of a codebase's architecture and relationships. |
| Understand Chat | `understand-chat` | Query a codebase through its knowledge graph using natural language. |
| Understand Dashboard | `understand-dashboard` | Explore a codebase knowledge graph in an interactive web dashboard. |
| Understand Diff | `understand-diff` | Analyze git diffs and pull requests by affected components, impact, and risk. |
| Understand Domain | `understand-domain` | Extract business domain logic into an interactive flow graph. |
| Understand Explain | `understand-explain` | Produce detailed walkthroughs of a specific file, function, or module. |
| Understand Figma | `understand-figma` | Convert a Figma file into a design knowledge graph with tokens and component relationships. |
| Understand Knowledge | `understand-knowledge` | Map an LLM wiki into an entity graph with topic clusters and implicit relationships. |
| Understand Onboard | `understand-onboard` | Generate an onboarding guide that helps new team members understand a project. |

### Meta / Tooling

| Skill | Catalogue ID | Description |
| --- | --- | --- |
| Browser Testing with DevTools | `browser-testing-with-devtools` | Test in real browsers with DOM inspection, console monitoring, network logs, and runtime checks. |
| Find Skills | `find-skills` | Discover and install skills when a task requires a capability that is not currently available. |
| Full Output Enforcement | `output-skill` | Enforce complete output with no stubs or placeholders, including clean splits at token limits. |
| Idea Refine | `idea-refine` | Stress-test a raw idea, expand the option space, and converge on a sharper concept. |
| Interview Me | `interview-me` | Interview the requester one question at a time until the underlying intent is clear. |
| Reverse Engineer Anything | `reverse-engineer-anything` | Decompile, compare versions, and reconstruct web applications as agent environments. |
| Using Agent Skills | `using-agent-skills` | Route tasks to the appropriate skill through the meta-skill discovery workflow. |

## Using the viewer

Open `skill-shelf/index.html` in a modern browser. No installation, server, or build step is required.

Available interactions:

- Press `/` to focus search; press `Escape` to close the detail dialog.
- Use the category chips to filter the shelf; counts update with the active filter.
- Select any card to open its full record, including its catalogue identifier and outputs.
- Use `Copy name` or `Copy ID` to copy a skill name or its catalogue identifier.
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
- `id` - unique kebab-case identifier.
- `name` - display name.
- `cat` - category identifier, matching an entry in `CATS`.
- `desc` - single-sentence description of the skill.
- `builds` - representative outputs the skill can produce.

## Validation

Run the catalogue validator from the repository root:

```sh
node scripts/validate-data.js
```

It checks record and category counts, unique identifiers, required fields, valid category references, description formatting, and the expected number of skills per category.

## Privacy and network requests

The viewer has no backend and no analytics. The only stored value is the theme preference in `localStorage` under the key `shelf-theme`.

Two third-party network requests are made when the page is opened with a network connection:

- Google Fonts, for the page typefaces.
- jsDelivr, for GSAP 3.13.0 and ScrollTrigger.

These services receive the visitor's IP address and standard request metadata. For a fully self-contained deployment, download the font files and the GSAP distribution, then reference them locally.

## Licensing

The original code, catalogue structure, and catalogue descriptions are released under the MIT License. See `LICENSE`. That license does not cover the third-party skill files; see `NOTICE`.

Third-party skill content in `skills/` remains under its upstream licenses. The full texts and copyright notices are in `THIRD_PARTY_LICENSES.md`. Every folder carries a `SOURCE.md`, and every skill is listed in `PROVENANCE.md`.

In summary:

- The MIT-licensed collections permit redistribution and modification provided the copyright notice and permission notice travel with the files. Both are included in `THIRD_PARTY_LICENSES.md`.
- `unslop` is distributed under CC BY 4.0. Attribution is provided, changes are indicated, and the license is linked.
- Some folders are adapted: the YAML description was rewritten for the catalogue, and in a few cases instruction text was trimmed or reorganized. Those folders are marked `adapted` in `PROVENANCE.md`.

Platform names such as Google Ads, Meta, LinkedIn, and GSAP are trademarks of their respective owners and are used descriptively only. This project is not affiliated with or endorsed by any platform or upstream author.

## Provenance

`PROVENANCE.md` lists all 115 skills with their upstream repository, path, release reference, license, and status. Each folder's `SOURCE.md` carries the same record, so the origin travels with the files if a folder is copied elsewhere.

If you are an upstream author and want a correction, added attribution, or removal, open an issue with the skill identifier and the relevant source you control. The affected folder will be updated or removed.

## Third-party references

The skill folders come from these upstream collections, all under permissive licenses:

- `coreyhaines31/marketingskills` (MIT)
- `addyosmani/agent-skills` (MIT)
- `Egonex-AI/Understand-Anything` (MIT)
- `Leonxlnx/taste-skill` (MIT)
- `greensock/gsap-skills` (MIT)
- `Leonxlnx/imagegen-skills` (MIT)
- `higgsfield-ai/skills` (MIT)
- `vercel-labs/skills` (MIT)
- `morluto/rea` (MIT)
- `cloudflare/security-audit-skill` (MIT)
- `lrstanley/skills` (MIT)
- `unslop` by Damir Sokolovsky (CC BY 4.0)

See `PROVENANCE.md` for the per-skill mapping and `THIRD_PARTY_LICENSES.md` for the notices.

## Compatibility

The viewer targets current versions of Chrome, Edge, Firefox, and Safari. It uses standard browser APIs and supports opening directly from the filesystem. JavaScript is required for rendering; the source data remains readable without it.
