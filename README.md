# VIBEHAUS Studio

VIBEHAUS is a Pinterest-inspired room transformation and aesthetic desk setup studio. This application serves as our digital portfolio and lead-generation hub.

## Overview

Unlike traditional e-commerce platforms, VIBEHAUS operates on a personalized, made-to-order model. Customers browse our curated galleries of desk setups, DIY projects, and smart decor, and then seamlessly connect with our team via WhatsApp to discuss customization options and receive quotes.

## Features

- **Dynamic Inspiration Gallery:** A beautiful masonry grid showcasing our past work and custom setups (Desk Setups, Wall Decor, Smart Decor, DIY Projects).
- **Interactive Before & After Slider:** A custom-built, touch-enabled interactive slider demonstrating "Normal Desk" vs. "Aesthetic Setup" transformations.
- **WhatsApp Integration:** Direct deep-linking to WhatsApp for personalized quotes, inquiries, and custom orders.
- **Modern Glassmorphic Design:** Premium UI aesthetics using tailwind styling, framer-motion animations, and custom typography to reflect the brand's aesthetic focus.
- **Dedicated Policy Pages:** Custom-written Privacy Policy, Terms of Service, and Refund Policies tailored to a made-to-order business model.

## Tech Stack

- **Framework:** React + Vite
- **Routing:** TanStack Router (File-based routing)
- **Styling:** Tailwind CSS v4 + Framer Motion
- **Icons:** Lucide React

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Modifying Content

- **Gallery Images:** Simply drop new image assets into `src/assets` and they will automatically populate the inspiration gallery.
- **Contact Info:** The WhatsApp number and other business details are centralized in `src/lib/data.ts`.
- **Pages:** Routing is managed dynamically via the `src/routes` directory using TanStack Router.
