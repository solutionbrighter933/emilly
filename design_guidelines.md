# Design Guidelines: Emilly Achadinhos - Marmita Elétrica Landing Page

## Design Approach
**Reference-Based**: Premium product showcase inspired by Apple product pages, Stripe's tech aesthetic, and Linear's modern design language, elevated with Instagram-style gradients and dynamic light effects.

## Core Design Principles
1. **Premium Tech Aesthetic**: Sophisticated, clean, and futuristic
2. **Light as a Design Element**: Glowing effects, particles, and dynamic lighting
3. **Mobile-First Excellence**: Optimized for mobile viewing with touch interactions
4. **Smooth Motion**: Subtle, purposeful animations that enhance without distracting

---

## Typography System

**Primary Font**: Inter or SF Pro Display (Google Fonts CDN)
**Secondary Font**: Space Grotesk for tech feel (Google Fonts CDN)

**Hierarchy**:
- Hero Headline: 3xl-4xl (mobile) / 6xl-7xl (desktop), bold, gradient text effect
- Section Headers: 2xl-3xl (mobile) / 4xl-5xl (desktop), semibold
- Product Features: xl-2xl, medium
- Body Text: base-lg, regular, slightly increased letter-spacing for readability
- CTAs: lg-xl, semibold, uppercase tracking-wide

---

## Layout System

**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Section padding: py-16 (mobile) / py-24 (desktop)
- Component spacing: gap-6 to gap-12
- Container max-width: max-w-7xl with px-4 to px-6

**Grid Strategy**:
- Mobile: Single column (grid-cols-1)
- Tablet: 2 columns for features (md:grid-cols-2)
- Desktop: 3 columns for specifications (lg:grid-cols-3)

---

## Component Library

### 1. Hero Section (100vh)
- Full-screen immersive product showcase
- Large, high-quality product image with subtle floating animation
- Product name with animated gradient text (Instagram colors)
- Animated light particles floating in background
- Glowing CTA button with blur background effect
- Subtle scroll indicator with pulsing animation

### 2. Product Features Section
- 3 feature cards with icons (Heroicons via CDN)
- Each card has: animated icon, bold title, description
- Hover: subtle scale + glow effect
- Grid: 1 column mobile, 3 columns desktop

### 3. Technical Specifications
- Clean table/grid layout with gradient borders
- Icon + Label + Value format
- Subtle highlight on hover
- 2 columns mobile, 4 columns desktop

### 4. Product Gallery
- 3-4 high-quality product images
- Horizontal scroll on mobile, grid on desktop
- Click to enlarge with smooth modal transition
- Gradient overlay on images for depth

### 5. Benefits/Use Cases Section
- Large icons with descriptive text
- Staggered fade-in animations on scroll
- Asymmetric layout for visual interest
- 1-2 columns responsive

### 6. Social Proof (Optional)
- Customer testimonial cards with gradient borders
- Star ratings with glow effect
- Carousel on mobile, grid on desktop

### 7. Call-to-Action Section
- Bold headline with gradient text
- Primary CTA: Large button with glow + blur background
- Secondary info: Price, delivery, guarantee badges
- Dark background with light particle effects

### 8. Footer
- Minimal, tech-focused
- Brand name, social links, contact
- Gradient divider line
- Centered layout

---

## Visual Effects & Animations

**Light Particle System**:
- Small, slow-moving light particles across hero and CTA sections
- CSS animations or Canvas API
- Colors: white, soft purple, soft pink with low opacity

**Gradient Implementation**:
- Primary gradient: Purple (#8B5CF6) → Pink (#EC4899) → Orange (#F97316)
- Applied to: text, borders, button backgrounds, decorative elements
- Background: Dark blue (#0A0E27) to black (#000000) base

**Scroll Animations**:
- Fade-in on scroll (Intersection Observer)
- Subtle parallax on hero image
- Smooth transitions (300-500ms ease-out)

**Interactive Elements**:
- Buttons: Glow effect on hover, scale(1.05), background blur
- Cards: Lift effect (translateY), border glow
- Images: Subtle zoom on hover

**Performance Note**: Limit animations to CSS transforms and opacity. Use will-change sparingly.

---

## Images

**Required Images**:
1. **Hero Image**: High-resolution product shot (electric lunchbox), clean white/light background, centered, PNG with transparency - placed as main focal point with floating animation
2. **Feature Images**: 3-4 lifestyle shots showing product in use - integrated into gallery section
3. **Detail Shots**: Close-ups of product features (heating element, containers, controls)

**Treatment**: All images have subtle gradient overlay and soft glow effect to match tech aesthetic

---

## Accessibility
- Maintain WCAG AA contrast ratios despite dark theme
- All interactive elements: min 44x44px touch targets
- Focus states: visible outline with gradient glow
- Alt text for all images
- Semantic HTML structure

---

## Icon Library
**Heroicons** (via CDN) - outline style for modern, clean look
- Feature icons: Lightning (quick heating), Shield (safety), Clock (timer)
- UI icons: Arrow, Check, Star, Close

This design creates an extraordinary, premium landing page that showcases the electric lunchbox as a high-tech, desirable product through sophisticated gradients, dynamic lighting effects, and smooth interactions - all optimized for mobile-first experience.