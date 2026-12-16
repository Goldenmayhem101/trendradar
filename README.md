# TrendRadar

Static site: 30 sourced story summaries in 7 categories, Trend Explorer (category, country, month, keyword), saved stories, recently viewed, light/dark.

- `node build.mjs` regenerates pages (`SITE_URL` sets the canonical origin). `node tests/data.test.mjs` checks counts and fields.
- Each item is our own short summary of one linked article; numbers are attributed to the source. Items marked with `*` have a month-only date because the publisher blocked automated checks.

Outstanding: confirm exact dates for starred items; refresh stories regularly (they age quickly); the handoff section on homepage sections was cut off, so the homepage uses Latest / Browse by topic / Recently viewed.
