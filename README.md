# resume
My Online CV/Resume

<img width="884" alt="image" src="https://user-images.githubusercontent.com/2677573/199247580-c408fc7b-6b45-43f8-9879-6cf7c2210e28.png">

## Deploy

Cloudflare Workers, static assets only, at `cv.okuno.se` (a Route on a proxied record,
not a Custom Domain). `cloudflare/wr deploy` runs wrangler in its own container; copy
`cloudflare/.env.example` to `cloudflare/.env` first. `.assetsignore` keeps this README,
the licence and the tooling out of the site.
