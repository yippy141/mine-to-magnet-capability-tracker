# 10 Private Data Policy

## Keep private

- Client memos
- Raw recordings
- Unclean transcripts
- Internal red-team chats
- Paid reports
- Anything with personal names from private conversations

## Safe to commit

- Public URLs
- Short paraphrased claims backed by public URLs
- Your own methodology text
- Public source metadata
- Public company/government facts

## Use private notes as leads like this

Private note says: "workforce mechanism unclear."

Public app says only after verification: "Public official sources for Pax Silica, Pax Silica Fund, Project Vault, and FORGE do not yet disclose a dedicated training, apprenticeship, or credentialing mechanism tied to the initiative."

## Pre-demo grep

```bash
grep -R "private memo\|confidential\|Paul\|recording\|transcript" data app docs || true
```

