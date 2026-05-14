# Alimbrary Codebase - Premium Portfolio & AI Chatbot

A modern, high-performance portfolio website for Alimbrary featuring an integrated AI chatbot powered by OpenAI's latest models.

## Features

- **Responsive Design** - Mobile-first approach with beautiful Tailwind CSS styling
- **AI Chatbot** - Floating chat widget with intelligent assistant powered by AI SDK 6
- **Modern Tech Stack** - Next.js 15, React 19, TypeScript, and Tailwind CSS
- **SEO Optimized** - Semantic HTML, Open Graph tags, and structured data
- **Performance Focused** - Image optimization, lazy loading, and efficient styling

## Brand Identity

- **Primary Color**: Teal (#0D9488)
- **Secondary Color**: Navy (#1E3A8A)
- **Accent Color**: Gold (#D4AF37)
- **Logo**: Custom tech owl design representing intelligence and innovation

## Project Structure

```
├── app/
│   ├── api/chat/route.ts          # AI chat API endpoint
│   ├── globals.css                 # Global styles and design tokens
│   ├── layout.tsx                  # Root layout
│   └── page.tsx                    # Homepage
├── components/
│   ├── Header.tsx                  # Navigation header
│   ├── Hero.tsx                    # Hero section
│   ├── Services.tsx                # Services showcase
│   ├── Portfolio.tsx               # Portfolio projects
│   ├── Process.tsx                 # Process workflow
│   ├── Testimonials.tsx            # Client testimonials
│   ├── CTA.tsx                     # Call-to-action section
│   ├── Footer.tsx                  # Footer
│   ├── ChatWidget.tsx              # Floating chat button
│   └── ChatModal.tsx               # Chat modal interface
├── public/                         # Static assets
├── tailwind.config.ts              # Tailwind configuration
├── next.config.ts                  # Next.js configuration
└── tsconfig.json                   # TypeScript configuration
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd alimbrary-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory (optional for development):
```
# OpenAI configuration is handled by Vercel AI Gateway
# No API key needed for default setup
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Configuration

### Chat API

The chat API uses OpenAI's GPT-5 model through the Vercel AI Gateway. The system prompt is configured in `app/api/chat/route.ts`.

### Tailwind CSS

Design tokens and colors are defined in:
- `app/globals.css` - CSS variables
- `tailwind.config.ts` - Tailwind theme configuration

### Customization

- **Logos**: Update image URLs in Header.tsx, Hero.tsx, and Footer.tsx
- **Content**: Edit component text and descriptions in each component file
- **Colors**: Modify CSS variables in `app/globals.css` or theme in `tailwind.config.ts`
- **Fonts**: Change font imports in `app/globals.css` and `tailwind.config.ts`

## Building for Production

```bash
npm run build
npm run start
```

## Deployment

Deploy to Vercel with a single click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/import/project?template=https://github.com/sample66000krp-source/portfolio)

Or manually:

```bash
npm run build
vercel deploy
```

## Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI Integration**: Vercel AI SDK 6
- **Deployment**: Vercel
- **Database**: Ready for Supabase or other integrations

## Contact & Support

- Email: contact@alimbrary.com
- Website: https://alimbrary.com
- GitHub: https://github.com/alimbrary

## License

Proprietary - Alimbrary Codebase
