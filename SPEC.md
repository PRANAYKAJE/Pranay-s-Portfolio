# Portfolio Website Specification

## Project Overview
- **Project Name**: Developer Portfolio
- **Type**: Single-page React website with heavy animations
- **Core Functionality**: A visually stunning portfolio showcasing developer skills, projects, and services with immersive animations inspired by graffico.it
- **Target Users**: Potential clients, employers, collaborators

## UI/UX Specification

### Layout Structure
- **Navigation**: Fixed top nav with logo, menu items, smooth scroll links
- **Hero Section**: Full viewport height with animated text and scroll indicator
- **About Section**: Split layout with image and animated text
- **Services Section**: Interactive grid with hover effects and parallax
- **Projects Section**: Horizontal scrolling gallery with cards
- **Skills Section**: Animated progress bars/counters
- **Contact Section**: Minimal form with social links
- **Footer**: Simple footer with copyright

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Visual Design

#### Color Palette
- **Background**: #0a0a0a (deep black)
- **Primary**: #f5f5f5 (off-white)
- **Accent**: #ff6b35 (vibrant orange)
- **Secondary Accent**: #00d4aa (cyan/teal)
- **Gradient**: linear-gradient(135deg, #ff6b35, #00d4aa)

#### Typography
- **Primary Font**: "Syne", sans-serif (bold, modern display font)
- **Secondary Font**: "Space Mono", monospace (for code-like elements)
- **Hero Title**: 8rem (desktop), 3rem (mobile)
- **Section Titles**: 4rem (desktop), 2rem (mobile)
- **Body Text**: 1.1rem

#### Spacing System
- Section padding: 120px vertical
- Container max-width: 1400px
- Grid gap: 40px

#### Visual Effects
- Grain texture overlay
- Glow effects on accent elements
- Smooth scroll behavior
- Cursor follower effect

### Components

#### 1. Navigation
- Logo (animated on hover)
- Menu items with underline animation
- Mobile hamburger menu with full-screen overlay

#### 2. Hero Section
- Animated headline with split text reveal
- Staggered word animation using GSAP
- Scroll indicator with bounce animation
- Floating geometric shapes background

#### 3. About Section
- Image with clip-path reveal animation
- Text with typewriter effect
- Stats counter animation

#### 4. Services Grid
- 6 service cards in 3x2 grid
- Card hover: scale, glow, icon animation
- Staggered entrance animation
- Parallax tilt effect on hover

#### 5. Projects Gallery
- Horizontal scroll container
- Project cards with image, title, tags
- Hover: reveal details, scale effect
- Drag to scroll functionality

#### 6. Skills Section
- Animated circular progress rings
- Skill bars with fill animation
- Tech tags with floating animation

#### 7. Contact Section
- Animated form inputs
- Submit button with loading state
- Social links with hover effects

### Animations (GSAP)
- **Page Load**: Full-screen reveal with logo
- **Scroll Triggers**: All sections animate on scroll into view
- **Text Animations**: Split text, character stagger, word reveal
- **Hover Effects**: Scale, glow, rotation microinteractions
- **Parallax**: Background elements move at different speeds
- **Horizontal Scroll**: Projects section uses horizontal scroll trigger
- **Counter Animation**: Numbers count up on scroll

## Functionality Specification

### Core Features
1. Smooth scroll navigation
2. Horizontal scroll for projects (scroll-triggered)
3. Animated skill counters
4. Interactive service cards with parallax
5. Form validation
6. Responsive design
7. Preloader animation

### User Interactions
- Click nav items → smooth scroll to section
- Hover cards → scale and glow effect
- Scroll → trigger section animations
- Drag projects → horizontal scroll gallery
- Submit form → loading state, success message

### Dependencies
- React 18
- GSAP (ScrollTrigger, ScrollToPlugin)
- Framer Motion (for additional animations)

## Acceptance Criteria
1. Page loads with preloader animation
2. All sections animate on scroll
3. Horizontal scroll works for projects
4. All hover effects functional
5. Navigation smooth scrolls to sections
6. Fully responsive on all breakpoints
7. No console errors
8. Animations are smooth (60fps)
