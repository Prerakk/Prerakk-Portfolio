import { Hono } from 'hono'

const app = new Hono()

// Worker only handles dynamic API routes.
// All static assets (index.html, /static/*, intro.mp4, css) are served directly
// by the Cloudflare Pages asset handler — the worker must NOT intercept them.
app.get('/api/health', (c) => c.json({ ok: true, name: 'Prerak Pandya Portfolio' }))

export default app
