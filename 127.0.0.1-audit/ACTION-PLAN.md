# Prioritized Action Plan

## Phase 1: Critical Fixes (Week 1)
- **Configure proper 404 handling**: The single-page app Dev Server (Vite) returns a 200 catch-all for unknown routes (like `/llms.txt`). Configure it (or the production host) to return proper 404 HTTP statuses for unknown routes. This prevents soft-404 issues and crawler confusion.

## Phase 2: High-Impact Improvements (Weeks 2-3)
- **Add a valid `llms.txt`**: Publish an `llms.txt` file at the root following the guidelines of `llmstxt.org` (Starting with an H1, markdown links, blockquote summary).
- **Add WebMCP form annotations**: Annotate the `brief-form` on the homepage so that WebMCP declarative agents can safely identify and use it.

## Phase 3: Content & Authority (Month 2)
*(No immediate actions required. Content quality is exceptionally high.)*

## Phase 4: Monitoring & Iteration (Ongoing)
- **Monitor content quality metrics**: Ensure that future additions to the site maintain the current human-written, high-information-density style (Score: 80).
