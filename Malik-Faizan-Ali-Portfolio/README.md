# Malik Faizan Ali — Portfolio

Personal portfolio built with Next.js, React, TypeScript, and Tailwind CSS v4.

## Run locally

**Requirements:** Node.js 20.9 or later and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm run start
```

## Project structure

```text
src/
  app/                 # Next.js routes, metadata, global styles
  components/
    layout/             # Header, footer, navigation, containers
    sections/           # Hero, about, skills, projects, research, experience
    ui/                 # Reusable project cards and UI elements
  data/                 # Portfolio content: projects, research, skills, timeline
  types/                # Shared TypeScript types

public/
  Malik-Faizan-Ali-LinkedIn-Profile.pdf
```

Most portfolio content is maintained in `src/data/`, so projects, research,
skills, and experience can be updated without changing the section layout.
