# Project memory

## Product intent & audience

- Marketing-focused website (online marketing / social media marketing theme); Urdu-speaking client communicating in Roman Urdu.
- Hero section features a silent, autoplaying, looping HD (1080p) background video from Pexels (free stock, no copyright issues) related to online/social media marketing.

## Brand personality & voice

- Modern, professional marketing-agency feel; content must feel premium and production-worthy.

## Visual design & UX direction

- Hero background video must be muted, looping, and mobile-compatible.
- Overlay (light white/dark tint) applied over video for text readability in both light and dark modes.

## Decisions, constraints & rationale

- Video sourced from Pexels with a verified direct file link to guarantee it works (not just an embed page URL).
- See `.bolt/prompt` for stack and styling constraints (JSX, Tailwind, lucide-react, `@/` alias).

## Open questions & assumptions

- Client may want the video swapped or the overlay opacity adjusted — await feedback.
- Assume remaining sections will follow the marketing theme; video currently limited to hero only.