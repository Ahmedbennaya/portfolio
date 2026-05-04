# Ahmed Bennaya — Personal Portfolio

A premium, dark, futuristic portfolio site built with Next.js 14, TypeScript, Tailwind CSS, shadcn-style components, Framer Motion, and an optional Spline 3D scene.

## Tech

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** + custom red/black design system
- **shadcn/ui** primitives (Button, Card)
- **Framer Motion** for smooth animations
- **lucide-react** for icons
- **@splinetool/react-spline** (optional 3D)

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Place your hero image
#    Put your robot/cyber edited portrait at:  public/ahmed-robot.jpg
#    See public/README-IMAGE.txt for tips on creating the cyber edit.

# 3. Run the dev server
npm run dev

# Open http://localhost:3000
```

## Build

```bash
npm run build
npm start
```

## Where to put your image

Drop your robot/cyber-version portrait here:

```
public/ahmed-robot.jpg
```

It is referenced from `components/Hero.tsx` via `<Image src="/ahmed-robot.jpg" />`.

## Customizing contact info

Open `components/Contact.tsx` and edit the constants at the top:

```ts
const EMAIL = "bargaouirideauxtahar@gmail.com";
const PHONE = "+216 00 000 000";
const WHATSAPP = "21600000000";
```

## Optional: enable the Spline 3D scene

`components/ui/spline-scene.tsx` is ready to use. To drop a 3D scene anywhere:

```tsx
import SplineScene from "@/components/ui/spline-scene";

<div className="h-[500px] w-full">
  <SplineScene scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode" />
</div>
```

## File structure

```
app/
  layout.tsx
  page.tsx
  globals.css
components/
  Navbar.tsx
  Hero.tsx
  About.tsx
  Skills.tsx
  Projects.tsx
  Services.tsx
  Contact.tsx
  Footer.tsx
  ParticleBackground.tsx
  ui/
    button.tsx
    card.tsx
    spotlight.tsx
    spline-scene.tsx
lib/
  utils.ts
public/
  ahmed-robot.jpg     ← place your portrait here
```
