# Sakura Real Estate Website

![App Preview](https://imgix.cosmicjs.com/1dd2e500-0ea1-11f1-9952-1582d60f337a-photo-1505843513577-22bb7d21e455-1771622057358.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A modern, bilingual corporate website for a Japanese real estate company, powered by Cosmic. It renders localized pages (EN/JA), site settings, and SEO content from your existing Cosmic bucket.

## Features
- Locale-aware content rendering (English/Japanese)
- Dynamic page routing for Home, About, Contact, and more
- Site settings integration (logo, tagline, contact details)
- Responsive layout with hero sections and CTA-friendly content
- Markdown-rendered page content with typography styling
- SEO metadata support per page

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6998cc867db31e89b4a9072e&clone_repository=6998cf967db31e89b4a90993)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "设计日本房产公司的企业官网 /支持日语/英语两种语言"

### Code Generation Prompt

> Based on the content model I created for "设计日本房产公司的企业官网 /支持日语/英语两种语言", now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used
- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Cosmic SDK
- Marked (Markdown rendering)

## Getting Started

### Prerequisites
- Bun installed globally
- A Cosmic bucket with the provided content model

### Installation
```bash
// terminal.sh
bun install
bun run dev
```

## Cosmic SDK Examples
```ts
// lib/cosmic.ts
import { createBucketClient } from '@cosmicjs/sdk'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})
```

## Cosmic CMS Integration
This app uses the Cosmic content model:
- **pages**: page_title, hero_heading, hero_subheading, body_content, featured_image, SEO fields, and sort_order
- **site-settings**: company name, logo, contact info, social links, and brand settings

The SDK queries are localized using `locale: 'en' | 'ja'` for bilingual support. Read more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options
- **Vercel**: Recommended for Next.js
- **Netlify**: Works for static exports
- Ensure your environment variables are set in your hosting provider:
  - COSMIC_BUCKET_SLUG
  - COSMIC_READ_KEY
  - COSMIC_WRITE_KEY
<!-- README_END -->