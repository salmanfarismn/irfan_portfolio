# Salman Faris - Portfolio Website

A modern, responsive, and production-ready personal portfolio website built with Next.js, React, Tailwind CSS, and Framer Motion. Designed to showcase backend development expertise with a focus on MERN stack technologies.

## 🎨 Features

- **Modern Dark Theme**: Sleek dark mode design with neon cyan accents
- **Fully Responsive**: Perfect layout across mobile, tablet, and desktop screens
- **Smooth Animations**: Subtle entry animations powered by Framer Motion
- **Performance Optimized**: Server Components by default with 'use client' only where needed
- **SEO Ready**: Optimized metadata and semantic HTML
- **TypeScript**: Full type safety throughout the application
- **Professional Components**: Reusable, well-structured component architecture

## 📁 Project Structure

```
port/
├── app/
│   ├── layout.tsx          # Root layout with metadata and fonts
│   ├── page.tsx            # Main home page
│   └── globals.css         # Global styles and animations
├── components/
│   ├── Navbar.tsx          # Navigation bar with smooth scrolling
│   ├── Hero.tsx            # Hero section with CTA buttons
│   ├── About.tsx           # About section with location and education
│   ├── Skills.tsx          # Technical skills with categorized cards
│   ├── Projects.tsx        # Featured projects showcase
│   ├── Contact.tsx         # Contact form and social links
│   └── Footer.tsx          # Footer with links and social icons
├── public/                 # Static assets
├── package.json            # Project dependencies
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.ts      # Tailwind CSS configuration
└── postcss.config.mjs      # PostCSS configuration
```

## 🛠️ Tech Stack

- **Next.js 16** - React framework with App Router
- **React 19** - UI library with hooks
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Advanced animations
- **Lucide React** - Beautiful SVG icons
- **Next.js Font Optimization** - Google Fonts (Inter)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, pnpm, yarn, or bun

### Installation

1. **Navigate to project directory**
```bash
cd port
```

2. **Install dependencies**
```bash
npm install
```

3. **Run development server**
```bash
npm run dev
```

4. **Open in browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Component Overview

### Hero (components/Hero.tsx)
- Main landing section with name and headline
- Call-to-action buttons (View Projects, Download Resume)
- Animated background gradients
- Social media links
- Smooth scroll indicator

### About (components/About.tsx)
- Professional bio with MERN stack focus
- Location and education information
- Hover-interactive info cards
- Skills specialization highlight

### Skills (components/Skills.tsx)
- Categorized skill badges:
  - **Backend**: Node.js, Express, Next.js API Routes
  - **Database**: MongoDB, PostgreSQL, Firebase
  - **Frontend**: React, Next.js, Tailwind CSS
  - **Tools**: Git, Docker, AWS, RESTful Design
- Expertise level progress bars
- Responsive grid layout

### Projects (components/Projects.tsx)
- Featured project cards with images
- Tech stack tags for each project
- Live demo and GitHub repository links
- Smooth hover animations
- Link to full GitHub profile

### Contact (components/Contact.tsx)
- Contact form with validation
- Email, phone, and location information
- Social media links (LinkedIn, GitHub)
- Success message feedback

### Navbar (components/Navbar.tsx)
- Fixed navigation with smooth scrolling
- Mobile-responsive hamburger menu
- Logo/brand section
- Smooth animations on hover

### Footer (components/Footer.tsx)
- Company/personal information
- Quick navigation links
- Social media icons
- Copyright information

## 🎨 Theme Customization

### Colors
The portfolio uses a dark theme with cyan accents. To customize:

Edit `tailwind.config.ts`:
```typescript
colors: {
  slate: { /* primary dark colors */ },
  cyan: { /* accent colors */ },
}
```

Edit `app/globals.css`:
```css
:root {
  --background: #020617;    /* Dark slate */
  --foreground: #f1f5f9;    /* Light slate */
}
```

### Fonts
The project uses the **Inter** font from Google Fonts. To change:

1. Edit `app/layout.tsx`:
```typescript
import { YourFont } from "next/font/google";
const yourFont = YourFont({ ... });
```

2. Update CSS variables in `app/globals.css`

## 📱 Responsive Design

All components are fully responsive using Tailwind CSS breakpoints:
- **Mobile**: Base styles (< 640px)
- **Tablet**: `sm:` and `md:` utilities (≥ 640px, ≥ 768px)
- **Desktop**: `lg:` and `xl:` utilities (≥ 1024px, ≥ 1280px)

## ✨ Animations

Animations are implemented using Framer Motion:
- **Entry animations**: Components fade and slide in on scroll
- **Hover effects**: Interactive elements scale and translate on hover
- **Scroll indicators**: Subtle bounce animations
- **Background gradients**: Gentle pulsing effects

To adjust animation timing, modify the `transition` properties in component variants.

## 🔧 Configuration

### Next.js Configuration
Edit `next.config.ts` for advanced Next.js settings.

### TypeScript
Strict TypeScript is configured in `tsconfig.json`. Components use proper typing for props.

### ESLint
The project uses Next.js ESLint configuration. Run `npm run lint` to check code quality.

## 📝 Customization Guide

### Update Personal Information

**Hero Section** - Edit `components/Hero.tsx`:
```typescript
<h1>Your Name</h1>
<p>Your Headline</p>
```

**About Section** - Edit `components/About.tsx`:
```typescript
bio: 'Your professional summary'
location: 'Your location'
education: 'Your education'
```

**Contact Links** - Edit `components/Contact.tsx`:
```typescript
email: 'your.email@example.com'
phone: '+1 (XXX) XXX-XXXX'
```

**Social Links** - Update URLs in all components:
```typescript
href="https://linkedin.com/in/yourprofile"
href="https://github.com/yourprofile"
```

### Add Your Resume

1. Place your resume PDF in the `public/` folder as `resume.pdf`
2. The download link in Hero section will automatically work

### Update Project Information

Edit `components/Projects.tsx` - Modify the `projects` array:
```typescript
{
  id: 1,
  title: 'Your Project Title',
  description: 'Project description',
  tech: ['Tech1', 'Tech2'],
  image: 'image-url',
  github: 'github-url',
  live: 'live-url',
}
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect repository to [Vercel](https://vercel.com)
3. Vercel automatically deploys on every push

### Other Platforms
The project can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- DigitalOcean
- Self-hosted servers

Build for production:
```bash
npm run build
npm start
```

## 📊 Performance Optimization

- **Server Components**: Leverages Next.js App Router for server-side rendering
- **Image Optimization**: Uses Next.js `<Image />` component for automatic optimization
- **CSS Optimization**: Tailwind CSS purges unused styles in production
- **Code Splitting**: Automatic code splitting per route
- **Font Optimization**: Google Fonts are self-hosted and optimized

## 🔒 Best Practices Implemented

- ✅ Type-safe with TypeScript
- ✅ Semantic HTML structure
- ✅ Proper meta tags and SEO
- ✅ Responsive mobile-first design
- ✅ Accessible color contrast
- ✅ Smooth animations without jank
- ✅ Clean, reusable components
- ✅ No console errors or warnings

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Lucide React Icons](https://lucide.dev)

## 📄 License

This portfolio template is free to use and modify for personal or commercial projects.

## 🤝 Support

For issues or questions:
1. Check the component files for inline comments
2. Review the Tailwind CSS and Framer Motion documentation
3. Check Next.js debugging guides

---

**Built with ❤️ using Next.js**
