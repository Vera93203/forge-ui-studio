# Forge UI Studio

**Accessible, themeable React design system with an interactive documentation playground.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Open_Studio-6366f1?style=for-the-badge&logo=googlechrome&logoColor=white)](https://forge-ui-studio-507307610839.europe-west2.run.app/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](./LICENSE)

[View live demo](https://forge-ui-studio-507307610839.europe-west2.run.app/) · [Report bug](https://github.com/Vera93203/forge-ui-studio/issues) · [Request feature](https://github.com/Vera93203/forge-ui-studio/issues)

---

## Showcase

Forge UI Studio is a **portfolio-grade component library** paired with a full **design-token workshop**. Browse 21 production-ready primitives, tune colors and radii in real time, copy JSX snippets, and review accessibility guidance—all in one interface.

<p align="center">
  <a href="https://forge-ui-studio-507307610839.europe-west2.run.app/">
    <img src="./docs/studio-preview.png" alt="Forge UI Studio — live sandbox with theme tokens, component explorer, prop controls, and code export" width="100%" />
  </a>
</p>

<p align="center">
  <strong><a href="https://forge-ui-studio-507307610839.europe-west2.run.app/">→ Open the live studio</a></strong>
</p>

### What you can do in the studio

| Area | Capability |
|------|------------|
| **Forge Tokens Studio** | Palette presets (Forge, Oceanic, Forest, Crimson, Cyberpunk), primary/ring color pickers, Sharp / Soft / Round radius |
| **Component explorer** | 21 components across Core, Feedback, Overlay, and Data |
| **Live sandbox** | Interactive props (variant, size, loading, icons, errors) with instant preview |
| **Code export** | Copy-paste React snippets that update as you change props |
| **Accessibility** | Per-component WCAG 2.1 AA checklist and simulated test runner UI |
| **Themes** | Light / dark mode with CSS variable–driven theming |

---

## Why this project

Most component libraries ship static Storybook pages. **Forge UI Studio** goes further:

- **Design tokens → components** — Tokens map to `--forge-*` CSS variables applied across every primitive.
- **Developer experience** — Polymorphic APIs (`Button as="a"`), strict TypeScript, and consistent prop patterns.
- **Accessibility by default** — Focus traps on modals/drawers, `aria-*` on forms, keyboard paths on overlays.
- **Deployable demo** — The studio itself is a Vite app you can run locally or host (see [live deployment](https://forge-ui-studio-507307610839.europe-west2.run.app/)).

---

## Tech stack

| Layer | Technology |
|-------|------------|
| UI | React 19 |
| Build | Vite 6 |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`) |
| Language | TypeScript 5.8 |
| Icons | Lucide React |
| Motion | Motion |

---

## Quick start

### Prerequisites

- Node.js 18+ (20+ recommended)
- npm, pnpm, or yarn

### Run locally

```bash
git clone https://github.com/Vera93203/forge-ui-studio.git
cd forge-ui-studio
npm install
npm run dev
```

Open **http://localhost:3000** — same experience as the [hosted demo](https://forge-ui-studio-507307610839.europe-west2.run.app/).

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Dev server (port 3000) |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview production build |
| `npm run lint` | Type-check (`tsc --noEmit`) |

---

## Component catalog

### Core — forms & actions

`Button` · `Input` · `Textarea` · `Label` · `Select` · `Checkbox` · `RadioGroup` · `Switch`

### Feedback

`Alert` · `Spinner` · `Skeleton` · `Progress` · `Toast` (`ToastProvider` + `useToast`)

### Overlay

`Modal` · `Drawer` · `Popover` · `Tooltip` · `Dropdown`

### Data display

`Badge` · `Avatar` · `DataTable` (sort, search, pagination)

---

## Usage example

Components live in `packages/forge-ui/`. Import from the library path in this repo:

```tsx
import { Button, Input, Label, ToastProvider } from "./packages/forge-ui/src/index";
import { Sparkles } from "lucide-react";

function Demo() {
  return (
    <Button variant="primary" size="md" startIcon={<Sparkles size={16} />}>
      Execute action
    </Button>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <Demo />
    </ToastProvider>
  );
}
```

### Theming

```tsx
import { useTheme } from "./packages/forge-ui/src/hooks/useTheme";

const { theme, toggleTheme, updateTokens } = useTheme("light");

updateTokens({ primary: "#1d4ed8", ring: "#60a5fa" });
```

Override CSS variables globally:

```css
:root {
  --forge-primary: #0f172a;
  --forge-ring: #3b82f6;
  --forge-radius-md: 8px;
}
```

---

## Project structure

```
forge-ui-studio/
├── docs/
│   └── studio-preview.png      # README showcase screenshot
├── packages/forge-ui/src/
│   ├── components/             # 21 UI primitives
│   ├── hooks/                  # useTheme, useMediaQuery
│   └── theme/                  # Design tokens
├── src/
│   ├── App.tsx                 # Interactive studio app
│   └── index.css
└── vite.config.ts
```

---

## Deployment

The live studio is deployed on **Google Cloud Run** (Europe West 2):

**https://forge-ui-studio-507307610839.europe-west2.run.app/**

To build and deploy your own instance:

```bash
npm run build
# Serve dist/ with any static host or container platform
```

---

## Roadmap

- [ ] Publish `@forge-ui/core` to npm (ESM + CJS via tsup)
- [ ] Vitest + Testing Library + axe-core
- [ ] Storybook documentation
- [ ] GitHub Actions CI

---

## Contributing

1. Fork [Vera93203/forge-ui-studio](https://github.com/Vera93203/forge-ui-studio)
2. Create a branch: `git checkout -b feat/your-feature`
3. Run `npm run lint && npm run build`
4. Open a pull request with screenshots for UI changes

---

## License

[Apache License 2.0](./LICENSE) — see SPDX headers in source files.

---

<p align="center">
  Built by <a href="https://github.com/Vera93203">Vera93203</a> ·
  <a href="https://forge-ui-studio-507307610839.europe-west2.run.app/">Live demo</a>
</p>
