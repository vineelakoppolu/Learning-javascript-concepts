# Shopping app (React + Vite + Tailwind)

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Figma

Design reference: [Shopping Website (Community) on Figma](https://www.figma.com/design/uxfThYP9vhdWGhxGaWf4kh/Shopping-Website--Community-?node-id=2-221&t=MeL0gaF6LgxhkIqM-4).

**Note:** Figma MCP `get_design_context` was not available (plan/tool call limit), so the landing page in `src/LandingPage.tsx` is a **hand-built responsive layout** in React + Tailwind, not a pixel export from that file.

To match the file **exactly**:

1. When MCP works, run `get_design_context` with `fileKey=uxfThYP9vhdWGhxGaWf4kh` and the frame node id you need (e.g. canvas `0:1` or a specific frame like `2:221` → `2:221` in API).
2. Paste the generated code into `src/LandingPage.tsx` (and keep Tailwind + Vite as now).
