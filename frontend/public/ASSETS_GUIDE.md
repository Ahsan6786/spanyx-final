# SPANYX Public Media & Assets Directory Guide

All static images and videos served by Next.js live under `frontend/public/` and are organized by page/feature domain.

## Images (`frontend/public/images/`)
- `hero/` — Homepage hero cards, Who We Are visuals, and primary brand photography
- `services/` — Service overview cards, posters, and `/what-we-create/[slug]` visuals
- `industries/` — Industry cover images and vertical-specific screenshots across 16 sectors
- `clients/` — Client & partner logos (MIT-WPU, LTC, TradeMax, Rural Immersion, Revial)
- `team/` — Leadership & engineering team portraits (`Ahsan Khan`, `Poonam Bhosale`, `Shiv Sutar`)
- `blogs/` — Blog cover images for `/blog` and `/blog/[slug]`
- `cloud/` — Cloud provider logos & infrastructure visuals (`aws.svg`, `azure.svg`, `gcp.svg`, `databse.png`, `ais.png`)
- `ai-dev/` — Assets for `/what-we-create/ai-agents/ai-development`
- `ai-chatbot/` — Assets for `/what-we-create/ai-agents/ai-chatbot-development`
- `generative-ai/` — Assets for `/what-we-create/ai-agents/generative-ai-development`
- `agentic-ai/` — Assets for `/what-we-create/ai-agents/agentic-ai`

## Videos (`frontend/public/videos/`)
- `covers/` — H.264 `yuv420p` muted hero cover videos encoded with `-movflags +faststart` for instant playback
- `industries/` — Industry-specific showcase videos
- `events/` — Events & conference video loops
- Root (`ai.mp4`, `saas.mp4`, `business-vid.mp4`, `crypto.mp4`, `scroll.mp4`, `scroll-2.mp4` + `*-mob.mp4`) — Homepage & service card desktop/mobile loops
