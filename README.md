# Truthfinder SEO Platform

![App Preview](https://imgix.cosmicjs.com/8fab7440-530b-11f1-8cae-3ba0530d6aa4-autopilot-photo-1551836022-deb4988cc6c0-1779144454506.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A high-performance Next.js application for Truthfinder SEO content, powered by Cosmic CMS.

## Features

- 📍 Location-based SEO pages
- 🏷️ Category browsing
- 📄 Rich SEO page templates with FAQs
- 🔍 Full meta tag optimization
- 📱 Mobile-responsive design
- ⚡ Server-side rendered for performance

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a0b968dc9307e7d2c5af4d2&clone_repository=6a0b97b0c9307e7d2c5af52a)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: Truthfinder SEO content"

### Code Generation Prompt

> Build a Next.js application for a website called "Truthfinder". The content is managed in Cosmic CMS with the following object types: categories, locations, seo-pages. Create a beautiful, modern, responsive design with a homepage and pages for each content type.

## Technologies

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Cosmic SDK

## Getting Started

### Prerequisites
- Bun installed
- Cosmic account and bucket

### Installation
```bash
bun install
bun run dev
```

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: pages } = await cosmic.objects
  .find({ type: 'seo-pages' })
  .depth(1)
```

## Cosmic CMS Integration

Uses [Cosmic](https://www.cosmicjs.com/docs) to manage categories, locations, and SEO pages.

## Deployment Options

- Vercel (recommended)
- Netlify

<!-- README_END -->