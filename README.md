# Ege Site

Minimal static site (Astro + MDX) for blog, diary, and projects.

## Run

```bash
bun install
bun run dev
```

### Local `/cdn` proxy

In development, `/cdn/*` is proxied to the R2 public origin so image paths work locally.

## Build

```bash
bun run check
bun run build
```

## Photo Upload Workflow

Photo assets are stored in two variants:

- Production/content URL (use this): `https://cdn.egeuysal.com/photo-1080/<name>.jpg`
- Archive/full-quality source: `https://cdn.egeuysal.com/photo/<name>.jpg`

Use the upload script:

```bash
scripts/photo-upload.sh /absolute/path/to/image.jpg img-31
```

This uploads:

- `photo/img-31.jpg` in ibx (full-quality source)
- `photo-1080/img-31.jpg` in ibx (production/content image, max width 1080, max height 1350)

It needs the `p` CLI (`~/Developer/p`) and a signed-in `ibx`. Leave the name off to get the next `img-N`.

Optional flags:

```bash
scripts/photo-upload.sh ./frame.png img-32 --quality 72
```

Notes:

- Content frontmatter for photos should use `https://cdn.egeuysal.com/photo-1080/<name>.jpg`.
- Keep `/photo` originals for full-quality display and future re-exports.
- Photos cannot be overwritten: ibx never reuses a name, so use a new one.

## Content

- Blog: `src/content/blog/*.mdx`
- Diary: `src/content/diary/YYYY-MM-DD.mdx`

## Engagement and editor

Convex stores post views, likes, comments, reports, blocks, and comment images. Public writes go through `/api/engagement`; the browser never receives the Convex write secret.

Set the same write secret on the production Convex deployment before the first push:

```bash
bunx convex env set --prod INTERACTION_WRITE_SECRET <secret>
bunx convex deployment token create vercel-production --prod
```

Store the returned deploy key as `CONVEX_DEPLOY_KEY` in Vercel production. Preview deployments need a separate preview-scoped key.

The private `/editor/` route edits blog MDX and commits it to `master`, which triggers the normal Git-based Vercel deployment. Retrieve the local admin password from Keychain with:

```bash
security find-generic-password -s www-admin-password -w
```

### Automatic publication

The existing iA Writer Micropub endpoint remains the site publisher and keeps its original response contract. New Micropub commits are fanned out asynchronously by the GitHub webhook at `https://egeuysal.com/api/github-webhook`; the private editor publishes directly after writing GitHub. Both paths send new posts to the email newsletter. Editing an existing post does not repost it.

Set these additional environment variables to enable distribution:

```bash
RESEND_API_KEY=
NEWSLETTER_FROM=Ege Uysal <hi@egeuysal.com>
NEWSLETTER_TOKEN_SECRET=
GITHUB_WEBHOOK_SECRET=
```

One-time setup:

1. Verify `egeuysal.com` in Resend, create an API key, set `RESEND_API_KEY` and `NEWSLETTER_FROM`, then generate `NEWSLETTER_TOKEN_SECRET` with `openssl rand -hex 32`.
2. Add a repository push webhook to `https://egeuysal.com/api/github-webhook` with the same random value in `GITHUB_WEBHOOK_SECRET`; subscribe to the `push` event and send JSON.
3. For other publishing platforms, use the site's RSS feed at `/rss.xml` or add a separately reviewed distribution adapter.

The newsletter uses double opt-in and one-click unsubscribe. Readers do not need passwords or accounts; likes and comments continue using the existing anonymous, rate-limited flow.

## Production

Set these environment variables in Vercel (or your host):

```bash
PUBLIC_SITE_URL=https://egeuysal.com
CONVEX_URL=https://your-production-deployment.convex.cloud
CONVEX_DEPLOY_KEY=...
INTERACTION_WRITE_SECRET=...
INTERACTION_ACTOR_SALT=...
ADMIN_PASSWORD=...
ADMIN_SESSION_SECRET=...
GITHUB_TOKEN=...
```

This is used for canonical URLs, OG/Twitter URLs, RSS, robots, sitemap, and JSON-LD.
