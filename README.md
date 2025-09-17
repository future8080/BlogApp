# Elegant Blog Application

A modern, responsive blog application built with Next.js, TypeScript, TailwindCSS, and React Query. Features server-side rendering (SSR), dark/light mode toggle, and a clean, elegant design.

## Features

- **Home Page**: Display list of blog posts with search functionality
- **Post Details**: Full post content with comments section
- **Responsive Design**: Mobile-first approach with TailwindCSS
- **Dark/Light Mode**: Theme toggle with system preference detection
- **Server-Side Rendering**: Next.js SSR for better performance and SEO
- **Data Fetching**: React Query for efficient API calls and caching
- **Loading States**: Skeleton loaders for better UX
- **Error Handling**: Graceful error handling with retry functionality

## Tech Stack

- **Framework**: Next.js 15.0.0 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS 4.1.13
- **Data Fetching**: React Query (@tanstack/react-query)
- **UI Components**: Custom components with shadcn/ui
- **Icons**: Lucide React
- **Theme**: next-themes for dark/light mode

## API Endpoints

This application uses JSONPlaceholder API:
- Posts: `https://jsonplaceholder.typicode.com/posts`
- Post Details: `https://jsonplaceholder.typicode.com/posts/{id}`
- Comments: `https://jsonplaceholder.typicode.com/posts/{id}/comments`

## Getting Started

### Prerequisites

- Node.js 18.0 or later
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
\`\`\`bash
git clone <your-repository-url>
cd elegant-blog
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
# or
yarn install
# or
pnpm install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
# or
yarn dev
# or
pnpm dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Server-Side Rendering (SSR)

This application leverages Next.js App Router for SSR capabilities:

- **Automatic SSR**: Pages are server-rendered by default
- **Data Fetching**: Uses React Query with SSR hydration
- **SEO Optimized**: Meta tags and structured data for better search visibility
- **Performance**: Faster initial page loads with server-rendered content

### Building for Production

1. Build the application:
\`\`\`bash
npm run build
\`\`\`

2. Start the production server:
\`\`\`bash
npm start
\`\`\`

The application will be available at [http://localhost:3000](http://localhost:3000).

## Project Structure

\`\`\`
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles and theme variables
│   ├── layout.tsx         # Root layout with theme provider
│   ├── page.tsx           # Home page with post list
│   ├── loading.tsx        # Global loading component
│   └── post/
│       └── [id]/
│           └── page.tsx   # Post details page
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   ├── theme-provider.tsx # Theme context provider
│   ├── theme-toggle.tsx  # Dark/light mode toggle
│   ├── query-provider.tsx # React Query provider
│   ├── loading-card.tsx  # Post card skeleton
│   ├── loading-post.tsx  # Post detail skeleton
│   └── error-message.tsx # Error handling component
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
└── public/              # Static assets
\`\`\`

## Key Features Implementation

### Theme System
- Automatic system theme detection
- Manual toggle between light/dark modes
- Smooth transitions between themes
- CSS custom properties for consistent theming

### Data Fetching Strategy
- React Query for server state management
- Automatic caching and background refetching
- Loading and error states
- SSR-compatible hydration

### Responsive Design
- Mobile-first approach
- Flexible grid layouts (1 column mobile, 2 tablet, 3 desktop)
- Responsive typography and spacing
- Touch-friendly interactive elements

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically with zero configuration

### Other Platforms
The application can be deployed to any platform that supports Node.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Design Reference

This application implements a modern, elegant design inspired by premium blog layouts with:
- Clean typography hierarchy
- Warm color palette (cream, brown, gold accents)
- Subtle shadows and hover effects
- Consistent spacing and visual rhythm

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.
