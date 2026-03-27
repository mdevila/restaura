# Scorched Smokehouse - Restaurant Website

A modern, fully responsive restaurant website built with React.js, Tailwind CSS, and shadcn/ui-style components.

## Tech Stack

- **React 19** with TypeScript
- **Vite** — fast build tool and dev server
- **Tailwind CSS v4** — utility-first styling
- **Framer Motion** — smooth animations and transitions
- **React Router v7** — client-side routing
- **Lucide React** — icon library

## Features

- Fully responsive, mobile-first design
- Dark / Light mode toggle with persistent preference
- Smooth scroll and page transition animations
- Form validation on Reservation and Contact pages
- Toast notification system
- Image loading skeletons
- Categorized menu with filter tabs
- Testimonial carousel
- Embedded Google Maps
- Accessible (ARIA-friendly) components

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, featured dishes, testimonials, CTA |
| Menu | `/menu` | Categorized menu with filter tabs |
| About | `/about` | Restaurant story, chef intro, gallery |
| Reservation | `/reservation` | Booking form with validation |
| Contact | `/contact` | Contact form, info cards, Google Maps |

## Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher

## Getting Started

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd restaura
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open in browser**

   Visit [http://localhost:5173](http://localhost:5173)

## Build for Production

```bash
npm run build
```

The output will be in the `dist/` folder, ready to deploy to any static hosting service (Vercel, Netlify, etc.).

## Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── layout/        # Navbar, Footer
│   └── ui/            # Button, Card, Input, Textarea, Toast, Skeleton
├── context/           # ThemeContext (dark/light mode)
├── data/              # Mock data (menu items, testimonials)
├── hooks/             # Custom hooks
├── lib/               # Utility functions (cn)
├── pages/             # Home, Menu, About, Reservation, Contact
├── App.tsx            # Root component with routing
├── main.tsx           # Entry point
└── index.css          # Tailwind imports and global styles
```
