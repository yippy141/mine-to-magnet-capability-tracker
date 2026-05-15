# Codex Review Prompts for V4

## After every pass

```txt
Review this diff as a cautious senior product engineer and research editor.

Project: Mine-to-Magnet Capability Tracker.

V4 goal: make the product more useful and visually distinctive without weakening research rigor.

Check:
1. Did this pass make the homepage shorter and clearer?
2. Did it remove excessive disclaimers from the main user journey?
3. Did it preserve source/claim discipline?
4. Did it avoid copying deep-research prose directly into public pages?
5. Did it avoid new dependencies?
6. Did it maintain mobile responsiveness?
7. Did it make badge/metadata overload worse?
8. Did any confidential/private content appear?
9. Are there broken links, missing imports, or type errors?

Suggest the smallest fixes only.
```

## Final V4 review

```txt
Perform a final red-team review of the V4 UI.

Test personas:
- corporate supply-chain executive
- policy analyst
- consulting partner
- critical-minerals researcher
- journalist

For each persona, answer:
1. Can they understand the product purpose in 10 seconds?
2. Do they know where to click next?
3. What section is most useful?
4. What section is still too academic or too dense?
5. What should be cut or moved behind a drawer?

Then provide a prioritized fix list.
```
