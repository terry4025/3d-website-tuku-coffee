# Tuku Coffee

A high-end scrollytelling landing page for Tuku Coffee, featuring premium scroll-linked image sequences on HTML5 Canvas. Built with Next.js, Framer Motion, and Tailwind CSS to deliver an immersive, Awwwards-level web experience.

---

## Overview

Tuku Coffee is a conceptual luxury coffee brand website designed to showcase modern web interaction techniques. The core of the experience is built around a "Scrollytelling" mechanic, where a high-quality product image sequence is mapped to the user's scroll progress using HTML5 Canvas for maximum performance and smoothness.

The site blends cinematic visual assets with interactive typography and smooth motion to tell the story of artisanal roasting and the art of the perfect brew.

---

## Key Features

- **Canvas-Based Scrollytelling**: High-performance image sequence rendering mapped to scroll progress.
- **Dynamic Text Reveal**: Character-by-character "fill" animations that react to scroll depth, creating a pinned storytelling effect.
- **Immersive Visuals**: High-fidelity imagery generated specifically for the brand's dark and premium aesthetic.
- **Smooth Interaction**: Integrated with Lenis for refined, cinematic smooth scrolling.
- **Bento Grid Layouts**: Modern, responsive grid systems to showcase brand features and products.
- **3D Testimonial Carousel**: Fullscreen interactive sliders with cross-fade transitions and depth effects.

---

## Technical Stack

- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Smooth Scroll**: Lenis Scroll
- **Icons**: Lucide React
- **Typography**: Outfit (Google Fonts)
- **Assets**: Multi-frame image sequences rendered via HTML5 Canvas

---

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## Project Structure

- `src/components`: Reusable UI components including `SequenceScroll`, `TextReveal`, and `Navbar`.
- `public/sequence`: Contains the high-resolution image frames used for the canvas animation.
- `src/app`: Root layout and page structure utilizing Next.js App Router.

---

Developed with a focus on creative development and visual excellence.
