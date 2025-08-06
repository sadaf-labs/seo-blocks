# SEO Content Generator

A simple demo that creates SEO-optimized content using AI. Works without any setup - just clone and run.

## Live Demo

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/demo-seo-blocks)

## What It Does

- Generates content automatically using multiple AI services
- Always works (even without API keys)
- Creates SEO-friendly structured data
- Supports different content types: Reviews, Guides, Comparisons, Articles

## How It Works

The system tries different methods to create content:
1. DataForSEO API (for research)
2. SerpAPI (backup research)
3. GPT-4 (high-quality content)
4. GPT-3.5 (faster content)
5. Template (always works)


Open [http://localhost:3000](http://localhost:3000) in your browser.

**Note:** Works immediately without any API keys.

## Optional: Add API Keys

For better content quality, add these to `.env.local`:

```env
OPENAI_API_KEY=key
DATAFORSEO_API_KEY=username:password
SERPAPI_KEY=key
```

## API Usage

**Generate Content:**
```http
POST /api/generate
{
  "market": "us",
  "keyword": "best coffee brands",
  "contentType": "review"
}
```

**Check Status:**
```http
GET /api/status
```

## Testing

Try these examples:
- Market: `us`, Keyword: `best coffee brands`, Type: `review`
- Market: `uk`, Keyword: `smartphone comparison`, Type: `comparison`

## Deployment

1. Connect your GitHub repository to Vercel
2. Deploy automatically

```bash
npm run build
npm start
```

## Tech Stack

Built with Next.js 15, TypeScript, and OpenAI API.
