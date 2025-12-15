# Invest - Real Estate Investing Marketing Website

A premium, animation-rich marketing website for real estate investing in Dubai and Saudi Arabia, built with Next.js, Tailwind CSS, and Framer Motion.

## Features

- **Modern Design**: High-end, app-like feel on the web with smooth animations
- **Responsive**: Fully responsive design for mobile, tablet, and desktop
- **Performance Optimized**: Built with Next.js App Router for optimal performance
- **Accessibility**: WCAG compliant with keyboard navigation and screen reader support
- **SEO Optimized**: Comprehensive metadata and Open Graph tags

## Pages

- `/` - Home page with hero, stats, how it works, property teaser, and testimonials
- `/properties` - Properties listing with filters, grid view, and map toggle
- `/saudi-arabia` - Saudi Arabia investment page with Vision 2030 theme
- `/stakeone` - Premium full property ownership page
- `/tiers-and-rewards` - Interactive tier system with referral calculator
- `/golden-visa` - Golden Visa information with cost calculator and eligibility checklist
- `/retirement-visa` - Retirement Visa information with cost calculator and eligibility checklist

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Font**: Montserrat (Google Fonts)
- **TypeScript**: Full type safety

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with Header and Footer
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
│   ├── properties/         # Properties page
│   ├── saudi-arabia/       # Saudi Arabia page
│   ├── stakeone/           # StakeOne page
│   ├── tiers-and-rewards/  # Tiers & Rewards page
│   ├── golden-visa/        # Golden Visa page
│   └── retirement-visa/     # Retirement Visa page
├── components/
│   ├── Header.tsx           # Navigation header
│   ├── Footer.tsx           # Site footer
│   ├── AnimatedCounter.tsx # Animated number counter
│   ├── Marquee.tsx         # Infinite scrolling marquee
│   └── ui/                 # Reusable UI components
└── public/                 # Static assets
```

## Key Features Implementation

### Animations
- Entrance animations with Framer Motion
- Scroll-triggered animations
- Hover effects and micro-interactions
- Layout animations for filtering
- Parallax scrolling (with reduced motion support)

### Components
- Reusable Card, Button components
- Animated counters for statistics
- Marquee for social proof
- Accordion for FAQ/requirements
- Interactive tier ladder
- Cost calculators

### Accessibility
- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Reduced motion support
- Focus states

### SEO
- Page-specific metadata
- Open Graph tags
- Twitter Card support
- Semantic HTML structure

## Color Palette

- **Background White**: #FFFFFF
- **Background Light Grey**: #F9FAFB
- **Heading Text**: #0F172A
- **Primary Accent (Teal)**: #00D09C
- **Success Green**: #16A34A
- **Saudi Emerald**: #10B981
- **Trust Blue**: #1E3A8A
- **Premium Dark**: #0B1220

## Development Notes

- All pages are client components for interactivity
- Layout files contain page-specific metadata
- Animations respect `prefers-reduced-motion`
- Images use placeholder URLs (replace with actual images)
- Analytics events are logged to console (integrate with your analytics service)

## License

Private project - All rights reserved
