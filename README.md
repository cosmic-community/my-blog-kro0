# My Blog

![App Preview](https://imgix.cosmicjs.com/cc512b80-6baa-11f1-8dfe-457508ece1b8-autopilot-photo-1507525428034-b723cf961d3e-1781851674120.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern, and fully responsive creative portfolio blog built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com). Showcase posts with featured images and galleries, organize content by categories, and highlight your authors — all driven by your existing Cosmic content model.

## Features

- 📝 **Dynamic Posts** — Rich blog posts with featured images, image galleries, content, tags, authors, and categories
- 🏷️ **Category Pages** — Browse posts grouped by category
- 👤 **Author Profiles** — Dedicated author pages with bios, avatars, and their published posts
- 🖼️ **Image Galleries** — Beautiful gallery support on post detail pages
- 📱 **Fully Responsive** — Looks great on mobile, tablet, and desktop
- ⚡ **Server Components** — Fast data fetching with the Next.js App Router
- 🎨 **Modern Design** — Clean typography, smooth hover states, and elegant layout with Tailwind CSS

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a34e5cc5b2ac5cef3df758c&clone_repository=6a34e6c05b2ac5cef3df75d9)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a blog with posts (including featured images, content, and tags), authors, and categories.
>
> User instructions: Sex vacations in the US can target adults comparing domestic escapes with international adult travel packages. Colombia Erotic Vacations lists destinations such as Miami, Puerto Rico, and Hawaii alongside Colombia and Caribbean options, making the page relevant for users seeking mature, private vacation experiences. The description should highlight discreet planning, luxury stays, nightlife, relaxation, and adult-focused travel choices for singles, couples, and groups.
> https://colombiaeroticvacations.com/"

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "My Blog". The content is managed in Cosmic CMS with the following object types: categories, authors, posts. Create a beautiful, modern, responsive design with a homepage and pages for each content type.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** — App Router architecture with React Server Components
- **React 19** — Latest React features
- **TypeScript** — Strict typing throughout
- **Tailwind CSS** — Utility-first styling
- **Cosmic** — Headless CMS for content management ([docs](https://www.cosmicjs.com/docs))

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account and bucket

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd my-blog
```

2. Install dependencies:

```bash
bun install
```

3. Create a `.env.local` file with your Cosmic credentials:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Cosmic SDK Examples

Fetching all posts with connected author and category data:

```typescript
import { cosmic } from '@/lib/cosmic'

const response = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

const posts = response.objects
```

Fetching a single post by slug:

```typescript
const response = await cosmic.objects
  .findOne({ type: 'posts', slug })
  .depth(1)

const post = response.object
```

## Cosmic CMS Integration

This app integrates with three Cosmic object types:

- **Posts** (`posts`) — title, content, featured_image, gallery, tags, author (object), category (object)
- **Authors** (`authors`) — name, bio, avatar
- **Categories** (`categories`) — name, description

Connected objects (author and category) are resolved using the `depth(1)` parameter, making nested data available directly via `metadata.author` and `metadata.category`.

Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project into [Vercel](https://vercel.com)
3. Add your environment variables (`COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`)
4. Deploy

### Netlify

1. Push your code to GitHub
2. Import the project into [Netlify](https://netlify.com)
3. Add your environment variables in Site Settings
4. Deploy

<!-- README_END -->