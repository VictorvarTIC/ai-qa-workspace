# Writing a QA wiki page

How to write a service reference page (Confluence, Notion, a wiki) for a QA audience. Edits go
to review first. Edit **only your own QA pages**; read others' / analyst pages, don't edit them.

## What goes in

- Write about **behavior** and **how to test**, not internal implementation.
- **Drop:** MR numbers, commit hashes, class/file names, firewall/role config, implementation
  detail. Link to the spec instead of copying it.
- **Keep:** API contracts (fields / codes / validation), statuses / enums, invariants, risk
  areas, what's implemented vs planned. Note what was verified and where.
- Don't dump raw JSON/HTML — summarize.

## Structure

- Lead: purpose + environment (links to stands / API docs). Table of contents after the lead.
- A block = heading → link to the implementing ticket → description → table → a callout note.
- One concept per page; cross-link the rest.
- **Don't** put bug links/statuses or "test results" sections in a service reference page.

## Formatting

- Prefer **tables** (API fields, role matrices, enums, validation).
- Inline code for field names and values.
- Use callout panels (info / note / warning / success / error) and status lozenges where the
  wiki supports them. Respect nesting limits (e.g. no table inside a panel, if your wiki forbids it).
- Tone: short and to the point; headings are nouns.

## A "service passport" header

Start the page with a small properties table: status, service, surfaces (API + auth), stand,
owner, related page. It gives readers one place to orient, and works with page-properties
reports.

## Before publishing

Check that macro/markup tags are balanced; after publishing, re-read and confirm the content
survived (panels, expands, layouts intact).
