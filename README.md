# iTechss — Corporate Website Redesign & Interactive Skeleton

A modern redesign and interactive navigation skeleton for **iTechss** (`www.itechss.net`), built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**. The project modernizes the brand's digital presence around its core positioning: **"People and Process Drive Product Innovation"** across **Skill-Up**, **Consultancy Services**, and **Technology Solutions**.

## Key Features & Sections

- **Navigation Skeleton & Search:** Sticky header with multi-category dropdown previews (*About Us*, *Skill-Up*, *Consultancy Services*, *Technology Solutions*), live service search filtering, a mobile navigation drawer, and a consultation trigger.
- **Hero & Three Core Pillars:** Split hero section introducing the brand value proposition paired with interactive pillar cards (*Skill-Up*, *Consultancy*, *Technology*) that sync with the services explorer.
- **Interactive Tabbed Services Explorer:** Switchable tabs organizing corporate training/skill-up programs, business process & software consultancy, and enterprise software capabilities.
- **Enterprise Products Showcase:** Dedicated showcase cards for flagship solutions including **Learning Management System (LMS)**, **E-Commerce Platform**, and **Custom ERP**.
- **Social Proof & Impact Moments:** Client engagement highlights (*Prime Bank*, *Robi Axiata*, *PMI Bangladesh*, *Soft BD*, *Max Foundation*), leadership testimonial spotlight, and event/workshop gallery.
- **Consultation Booking & Sitemap Footer:** Interactive consultation modal and a structured footer reflecting the site architecture.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React

## Project Structure

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Navbar.tsx
│   ├── MobileDrawer.tsx
│   ├── Hero.tsx
│   ├── Pillars.tsx
│   ├── ServicesTabs.tsx
│   ├── ProductsGrid.tsx
│   ├── SocialProof.tsx
│   ├── ImpactGallery.tsx
│   ├── ConsultationModal.tsx
│   └── Footer.tsx
└── data/
    └── siteData.ts
Getting Started
Install dependencies:

Bash
npm install
Run the development server:

Bash
npm run dev
Open in browser:

Visit http://localhost:3000 to view the application.

Build for production:

Bash
npm run build