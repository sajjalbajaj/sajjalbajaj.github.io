# Sajjal Bajaj: personal site (www.sajjalbajaj.in)

A Jekyll site published to GitHub Pages by the "Build and deploy site" GitHub Action (on push to `main`
and daily at 10:30 IST, so future-dated posts publish on their date). Light/dark theme, scroll reveals, count-up stats,
a canned Q&A and a canned chat assistant; no front-end framework.

## How the site is put together (Oct 2026)

- `_includes/seo.html` renders every page's title, description, canonical, robots, Open Graph/Twitter tags and
  one JSON-LD graph (Person + WebSite + one page entity). It replaces `{% seo %}`; don't add page-level
  BlogPosting/Article JSON-LD elsewhere. Useful front matter: `seo_title`, `description`, `schema_type`,
  `last_modified_at` (also drives sitemap `lastmod` and the "Updated" date on posts), `robots`, `about_event`.
- `_includes/analytics.html` + `assets/track.js`: GA4 and contact-click events, off until `analytics.ga4_id`
  is set in `_config.yml`.
- `_includes/service.html` renders `/services/*` pages from front matter (problems, suitable, scope,
  deliverables, process, dependencies, evidence, related, faqs).
- `/odoo/` groups posts by their `hub:` front-matter key (planning, industries, inventory, purchase,
  manufacturing, sales, accounting, website, marketing, services, hr, integrations, admin). Give every new
  Odoo post exactly one `hub`. Titles starting "How to Set Up" or "How to Build" get the "Setup guide" badge
  and are listed first.
- `/odoo/` search (`assets/odoo-search.js`) suggests subjects and guides as you type. It indexes the page's
  own lists (title, tags, description), so new posts are searchable automatically. Odoo shorthand lives in
  its `ABBREV` and `RELATED` maps.
- Case studies in `_case_studies/` need `status: anonymised` (real project, client name withheld),
  `status: documented` (client approved its name) or `status: representative` (illustration). Each status is
  labelled on the page; `order:` sets the position on /case-studies/. Write in your own words, with no client
  names or cities and no links to the MSS website. See `TEMPLATE.md`.
- `content-review/` is local-only and gitignored (the repository is public).

## Local preview

GitHub Pages builds the site itself; local preview is optional. With Ruby 3.3 and Bundler installed:

```
bundle install
python3 -m venv /tmp/mypage-social
/tmp/mypage-social/bin/python -m pip install -r scripts/social-card-requirements.txt
/tmp/mypage-social/bin/python scripts/generate_social_cards.py
JEKYLL_ENV=production bundle exec jekyll build   # output in _site/
bundle exec jekyll serve                         # http://localhost:4000
```

## Save / print as PDF
Click **“Save PDF”** in the hero (or press `Ctrl/Cmd + P`). A print stylesheet lays the page out
cleanly on A4, hides the nav / animations / “Ask” section, and drops shadows and background.

## Add your avatar (photo or animated GIF)
The hero avatar is **wired to `assets/sajjalbajaj.webp`** (with a `.jpg` fallback) and is animated with a spinning ring,
a gentle float, a slow Ken-Burns zoom, and a light shine sweep. If the file is missing it falls back
to the “SB” monogram automatically.

1. To swap it, replace `assets/sajjalbajaj.webp` and `.jpg` (or change the `src` of `avatar__img` in
   `index.html` to your file) and reload the page.
2. To fine-tune the crop, tweak `object-position` on `.avatar__img` in `styles.css`.
3. Want a moving **GIF/MP4** avatar (a “live portrait”)? Save it into `assets/` and point the
   `src` of `avatar__img` in `index.html` at it (e.g. `assets/profile.gif`).

> Note: a **true motion GIF** like the reference (where the person subtly moves) is AI *video*
> generation and can't be produced here. Make one from your photo with an image-to-video /
> live-portrait tool (e.g. **Runway, Pika, Kling, Hedra, or LivePortrait / D-ID**), export a GIF or
> short MP4, and drop it in per step 3.

## Editing content
The homepage is `index.html` (rendered through `_layouts/default.html`):
- **Hero / headline**: the `.hero` section.
- **Experience**: the `.exp-group` blocks (one per company; roles are `<li class="timeline__item">`).
- **Skills**: the `.skillgroup` lists. Shown as tag pills (LinkedIn doesn't expose numeric
  proficiency, so no percentages were invented; add/remove tags freely).
- **Certifications**: the `.certgrid` list (expiration dates intentionally omitted).
- **“Ask my portfolio” Q&A**: edit the `QA` array near the bottom of `script.js`.
- **Contact links**: the phone is a `tel:` link and the email a `mailto:` link (Contact section
  + footer); the nav has a LinkedIn icon.
- **WhatsApp button**: the floating green button (bottom-right) opens
  `https://wa.me/919914089472?text=…`. To change the number or the prefilled message, search
  `_layouts/default.html` (and the homepage contact section in `index.html`) for `wa.me`.

## Customise the look
Open `styles.css` and tweak the tokens under `:root` (light) and `:root[data-theme="dark"]` (dark):
colors, radius, fonts. The accent is amber (`--accent: #F2A81D`); change it in both blocks. Text links use
`--link` (darker amber in light mode for WCAG AA contrast).

## Security maintenance

See `SECURITY.md` for private reporting and repository controls. Run
`python3 -m unittest discover -s scripts -p 'test_*.py'` and
`python3 scripts/check_publish.py` before publication. After a Jekyll build, run
`python3 scripts/check_publish.py --site _site` to check the generated artifact too.
The Pages workflow runs these checks before upload. Dependabot proposes dependency
updates and the security workflow analyses source code; review the results before merging.

## Accessibility & performance
- Semantic landmarks, keyboard focus styles, `aria-live` on the Q&A answer.
- Full `prefers-reduced-motion` support (animations, typing, and count-up all disable).
- Theme preference persists via `localStorage` and respects your OS setting on first visit.
- No external JS/CSS except Google Fonts (and Google Analytics, only if a GA4 ID is configured).

## Writing a new blog post (daily)
The blog uses Jekyll and GitHub Pages. Start each article from `blog-post-template.md`.

Read `content-plan/search-and-ai-content-standard.md` before planning a new topic. Keep the demand
evidence and full Search Console exports in the private `content-review/` directory. Prefer improving
the existing article that answers an intent over creating another page for a synonym or version label.
An article needs a useful, original contribution as well as correct formatting and sources.

1. Create `_posts/YYYY-MM-DD-title-with-dashes.md`. Set the publication date and time,
   description, eight relevant existing tags, subject hub and two or three useful FAQs.
   Use a specific promise in `seo_title` under 60 characters and a unique description
   of 140 to 155 characters. These are editorial targets, not Google's display limits.
   Include a version or country only when the article supports it. Avoid the
   `Short answer:` label in metadata and do not promise a step count the article lacks.
2. Open with `**Short answer:**` and answer the title directly. Explain version and
   edition limits, use natural question headings where useful, and include practical
   examples. Use British spelling and avoid em and en dashes.
3. Check technical claims against specific official sources. Verify internal links are
   published by the article's scheduled time. Clearly label historical previews and
   illustrative examples. Do not invent results, prices or product capabilities.
4. Run `ruby scripts/check_content.rb --strict _posts/YYYY-MM-DD-title-with-dashes.md`.
   Review the rendered article when a Jekyll environment is available. The checker
   validates structure; source accuracy and usefulness require editorial review.
5. Review the diff and commit only the intended files. Push when publication is authorised.
   Scheduled posts appear after a successful build that includes their publication time.

Every build generates a distinct 1200 by 630 PNG sharing card for each post, including
scheduled posts, and selects `summary_large_image`. Generated images and their lookup
file are ignored by Git. Custom raster `image` values remain supported. Use
`social_image` and `social_image_alt` for a sharing-only override. SVG article images
use the generated PNG in sharing metadata. The Inter font and its OFL licence are in
`scripts/fonts`; they are used at build time and do not add a web font request.

For a CTR experiment, save the complete Search Console date window and page-level
clicks, impressions, CTR and average position privately before editing. Keep active
experiments separate. Compare complete 28-day windows after deployment and recrawl,
including query, device and country changes. Reindex only after the changed page is
live. Sharing images and snippet edits can be evaluated, but do not guarantee more clicks.

The content quality workflow checks all articles and applies the stricter standard to
new files. It reports separately from deployment. Use `ruby scripts/check_content.rb --json`
for the full editorial audit; missing FAQs or question headings in older posts are review
prompts, not instructions to add repetitive filler.

Run `python3 scripts/check_originality.py --strict` with the new post paths as well. It
reports identical prose of at least 45 words and rejects new paragraphs shared across
three or more articles. Inspect reports rather than rewriting the same filler with synonyms.
Use `/editorial-policy/` for the public sourcing approach and link shared acceptance
advice to `/resources/erp-acceptance-evidence/`. Use the length needed to answer the task;
do not add paragraphs just to reach a word target. These checks do not establish factual
accuracy, originality beyond exact matches, or likely AI citations.

Jekyll adds published posts to the blog, RSS feed, sitemap and `llms.txt` directory. The
post layout renders visible FAQs and their matching structured data from the same fields.
Do not add duplicate schema blocks to article bodies. Clear answers and accurate sources
help readers and search systems, but do not guarantee rankings or AI citations.

Google's generative AI guidance retains ordinary SEO fundamentals and prioritises useful original
content. It does not require `llms.txt`, artificial content chunks or special AI schema. Keep that file
as an optional content directory. Measure Google AI impressions in the dedicated Search Console report
where available, and keep them distinct from clicks, visits and enquiries. A before/after comparison
must use comparable periods and account for publication dates and reporting delays.
Google retired FAQ rich results in May 2026. Visible FAQs can still help readers; their markup is not
a promise of a Google FAQ display or AI visibility.

## Forum tags and search pages

Every question automatically receives 2–4 relevant tags from `assets/forum-tags.js`.
Replies use the thread's tags. Maintain that shared taxonomy when adding new subject areas.
Run `node scripts/sync_forum.mjs` before a Jekyll build to refresh public question pages,
tag archives, unique metadata and QAPage markup. It reads public fields only, keeps
question URLs stable and removes pages for discussions no longer publicly visible.
The Pages workflow runs this step on every deployment and on an hourly schedule.
New questions show tags immediately in the live forum; their static search pages and
new replies are refreshed on the next successful build. Check with
`node --test scripts/test_forum_seo.mjs` and `node --check assets/forum.js`.
