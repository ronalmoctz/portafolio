# Graph Report - portafolio  (2026-11-28)

## Corpus Check
- 54 files · ~115,491 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 1, .log 1, .css 1)

## Summary
- 154 nodes · 164 edges · 19 communities (9 shown, 10 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 11 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e0449ce8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- CertificatesCarrousel.astro
- Layout.astro
- Intro.astro
- tsconfig.json
- JourneyTimeline.astro
- ProjectsCarrousel.astro
- ThemeToggle.astro
- ButtonCV.astro
- 🚀 Portafolio Personal - Astro + Three.js

## God Nodes (most connected - your core abstractions)
1. `🚀 Portafolio Personal - Astro + Three.js` - 7 edges
2. `scripts` - 5 edges
3. `language()` - 5 edges
4. `paths` - 5 edges
5. `reloadTexture()` - 3 edges
6. `matchMedia` - 3 edges
7. `getThemePreference()` - 3 edges
8. `updateTheme()` - 3 edges
9. `compilerOptions` - 3 edges
10. `@fontsource-variable/source-serif-4` - 2 edges

## Surprising Connections (you probably didn't know these)
- `openCertificate()` --calls--> `language()`  [INFERRED]
  src/components/CertificatesCarrousel.astro → src/components/JourneyTimeline.astro

## Import Cycles
- None detected.

## Communities (19 total, 10 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.10
Nodes (19): dependencies, astro, @fontsource-variable/source-serif-4, three, devDependencies, tailwindcss, @tailwindcss/vite, name (+11 more)

### Community 2 - "Layout.astro"
Cohesion: 0.14
Nodes (5): @fontsource-variable/source-serif-4, LINKS, languageToggle, navItems, translations

### Community 4 - "Intro.astro"
Cohesion: 0.18
Nodes (3): createTextTexture(), onWindowResize(), reloadTexture()

### Community 5 - "tsconfig.json"
Cohesion: 0.17
Nodes (11): astro/tsconfigs/strict, compilerOptions, baseUrl, paths, exclude, extends, include, @assets/* (+3 more)

### Community 7 - "JourneyTimeline.astro"
Cohesion: 0.15
Nodes (15): openCertificate(), closeButton, graph, language(), modal, modalBody, nodeLabels, openJourney() (+7 more)

### Community 8 - "ProjectsCarrousel.astro"
Cohesion: 0.20
Nodes (3): categories, url, project

### Community 9 - "ThemeToggle.astro"
Cohesion: 0.27
Nodes (6): getThemePreference(), matchMedia, THEMES, themesMenu, updateIcon(), updateTheme()

### Community 10 - "ButtonCV.astro"
Cohesion: 0.22
Nodes (5): /CV/CV_RONALDO_MOCTEZUMA.pdf, closeCvButton, cvDialog, cvFrame, openCvButton

### Community 11 - "🚀 Portafolio Personal - Astro + Three.js"
Cohesion: 0.25
Nodes (7): ✨ Características, 💬 Contacto, 📦 Estructura del Proyecto, 🧑‍💻 Instalación y uso, 🚀 Portafolio Personal - Astro + Three.js, 🛠️ Scripts útiles, 📚 Tecnologías principales

## Knowledge Gaps
- **51 isolated node(s):** `name`, `type`, `version`, `dev`, `build` (+46 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 106 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `three` connect `package.json` to `Intro.astro`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Why does `matchMedia` connect `ThemeToggle.astro` to `ProjectsCarrousel.astro`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **Why does `@fontsource-variable/source-serif-4` connect `Layout.astro` to `package.json`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **What connects `name`, `type`, `version` to the rest of the system?**
  _51 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `CertificatesCarrousel.astro` be split into smaller, more focused modules?**
  _Cohesion score 0.13725490196078433 - nodes in this community are weakly interconnected._
- **Should `Layout.astro` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._