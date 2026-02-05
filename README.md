# Cloudflare Worker App

A simple "Hello World" application deployed on Cloudflare Workers.

## Live Demo

🌐 [https://hello-world-app.aidencullo.workers.dev](https://hello-world-app.aidencullo.workers.dev)

## Features

- Beautiful gradient background (pink/red)
- Responsive design
- Deployed globally on Cloudflare's edge network
- Instant updates

## Deployment

1. Install Wrangler CLI:
   ```bash
   npm install -g wrangler
   ```

2. Login to Cloudflare:
   ```bash
   npx wrangler login
   ```

3. Deploy:
   ```bash
   npx wrangler deploy
   ```

## Project Structure

- `src/index.js` - Main Worker script that returns the HTML
- `wrangler.toml` - Cloudflare Worker configuration
- `index.html` - Original static HTML (not used in Worker deployment)

## Version

Current version: 2.0
