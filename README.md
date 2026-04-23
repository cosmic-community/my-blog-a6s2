# My Blog - Creative Portfolio

![App Preview](https://imgix.cosmicjs.com/9bc01aa0-3f39-11f1-8d30-073df91da89f-autopilot-photo-1473093295043-cdd812d0e601-1776965208384.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern blog built with Next.js 16 and Cosmic CMS.

## Features

- 📝 Dynamic blog posts with featured images and tags
- 🏷️ Category pages with filtered posts
- 👤 Author profile pages
- 🎨 Modern, responsive design
- ⚡ Server-side rendering
- 🖼️ Optimized images via imgix

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69ea5626e7db2e70c67e7fef&clone_repository=69ea56dfe7db2e70c67e802c)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a blog with posts (including featured images, content, and tags), authors, and categories. User instructions: A blog with posts and categories"

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "My Blog". The content is managed in Cosmic CMS with the following object types: categories, authors, posts. Create a beautiful, modern, responsive design with a homepage and pages for each content type. User instructions: A blog with posts and categories

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Cosmic SDK

## Getting Started

### Prerequisites
- Bun installed
- A Cosmic account and bucket

### Installation

```bash
bun install
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch all posts with author and category
const { objects } = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This app integrates with three Cosmic object types: posts, categories, and authors, using the `depth` parameter for connected object data.

## Deployment Options

Deploy to Vercel or Netlify. Set environment variables:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`

<!-- README_END -->