# Forum content and SEO

- Every new forum question must have 2–4 relevant topic tags. Replies inherit the thread's tags.
- Use the shared classifier in `assets/forum-tags.js`; update its taxonomy for a new topic rather than creating keyword variants.
- Run `node scripts/sync_forum.mjs` before building or publishing to refresh public question pages, tag pages and sitemap inputs. This reads only the public forum API.
- Keep question URLs stable, use ordinary HTML links, unique metadata and accurate QAPage markup. Never mark an answer accepted unless the forum records it as accepted.
- Preserve anonymous question authors and keep private names, emails, phone numbers, sessions and credentials out of generated pages.
- Do not add keyword stuffing, fake votes, invented references or claims that tags guarantee search rankings.
