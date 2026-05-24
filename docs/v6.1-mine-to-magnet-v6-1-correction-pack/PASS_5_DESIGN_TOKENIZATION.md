# Pass 5 — Design Tokenization

Claude Design's visual tokens will not show if components keep hard-coded zinc/white classes. Tokenize the most visible components first.

Use this prompt:

```txt
Tokenize the main public UI to use the design system instead of hard-coded zinc/white utilities.

Scope this pass to:
- app/page.tsx
- components/SiteHeader.tsx
- components/SiteFooter.tsx
- components/home/* if present
- app/projects/page.tsx
- app/applications/page.tsx

Replace common patterns:
- bg-white -> bg-surface or bg-paper depending on section
- bg-zinc-50 -> bg-paper-deep or bg-muted
- text-zinc-950 / text-zinc-900 -> text-foreground
- text-zinc-700 / text-zinc-600 -> text-muted-foreground
- border-zinc-200 / border-zinc-300 -> border-hairline / border-hairline-strong
- ring-zinc-* -> ring-hairline or focus-visible:ring-accent

Rules:
1. Preserve layout and content.
2. Do not token-swap blindly where a class is part of semantic status styling.
3. Keep badges only for important status signals.
4. No new dependencies.
5. If globals.css does not yet define the needed tokens, add them first.
```

After editing:

```bash
npm run lint
npm run build
```

Suggested commit:

```bash
git add .
git commit -m "Apply warm editorial design tokens"
```
