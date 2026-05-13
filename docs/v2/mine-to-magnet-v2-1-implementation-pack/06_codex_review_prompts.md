# 06 Codex Review Prompts

## Review after every implementation pass

```txt
Review this diff as a cautious senior engineer and research editor.

Project: Mine-to-Magnet Capability Tracker.

Check for:
1. Any private memo, recording, or confidential content leaked into app/data/docs.
2. Any AI-generated deep-research report cited as if it were a public source.
3. Any source URL that is generic when a specific source exists.
4. Any placeholder citation marker or placeholder text.
5. Any high-confidence claim without a primary/institutional/company/academic source.
6. Any overclaim, especially about FORGE price floors, Project Vault operating inventory, Pax Silica membership, or China export-control suspension/current status.
7. Any unnecessary dependencies.
8. Any large component that should be split before further editing.

Suggest smallest fixes only.
```

## Review for tone

```txt
Review the public copy for tone.

Target tone: Economist Intelligence Unit / Bloomberg / McKinsey Insights.

Avoid:
- "companies should"
- "catastrophic"
- "wartime"
- "weaponized" unless part of a sourced quote or carefully framed
- "sharpens"
- "matters"
- "underscores"
- partisan blame
- claims that talent is the only bottleneck
- telltale "ai speak" phrasing and sentence structures

Prefer:
- "watch point"
- "evidence to monitor"
- "implication"
- "capacity conversion"
- "operating evidence"
- "public transparency remains limited"
- "topline"
- "signposts"
```
