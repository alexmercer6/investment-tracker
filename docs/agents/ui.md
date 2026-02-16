# UI — Agent Context

Styling conventions for this project. Use this doc when building or styling components.

## Stack

- Tailwind CSS 4
- daisyUI 5

## CSS Entry

`app/app.css`:

- `@import "tailwindcss"`
- `@plugin "daisyui"`
- Optional `@theme` block for fonts (e.g. `--font-sans`)

## Primary Reference

`.cursor/rules/daisyui.mdc` — full daisyUI 5 reference: component class names, colors, modifiers, and usage rules. Use it for detailed component docs.

## Conventions

- **Colors**: Prefer daisyUI semantic colors (`primary`, `base-content`, `error`, `success`, etc.) so theming works across light/dark
- **Components**: Use daisyUI components when available: `btn`, `card`, `input`, `modal`, `navbar`, etc.
- **Customization**: Layer Tailwind utilities on top; use `!` suffix only when needed to override specificity
- **HTML**: Use semantic elements; make layouts responsive with Tailwind breakpoints (`sm:`, `md:`, `lg:`)

## Config

Tailwind v4 uses CSS-based config only — no `tailwind.config.js`. All config lives in the CSS file.
