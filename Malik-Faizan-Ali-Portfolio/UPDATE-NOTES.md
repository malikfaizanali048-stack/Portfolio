# Portfolio Update Notes — Malik Faizan Ali

## Design preservation
The existing Next.js page structure, component hierarchy, Tailwind classes, spacing, typography, themes, responsive behavior, and animations were preserved. Changes are focused on portfolio content, identity, links, metadata, and the app icon.

## File-by-file changes

- `src/components/sections/Hero.tsx` — Replaced the original name, headline, intro, location, availability text, and social links. The download action now downloads the supplied LinkedIn profile PDF and is labelled “Download Profile” (not “CV”).
- `src/components/sections/About.tsx` — Replaced the biography with the supplied AI/ML, MLOps, DevOps, and research summary.
- `src/components/sections/WhatIDo.tsx` — Updated the three focus areas to AI/deep learning, MLOps/cloud-native DevOps, and Generative AI/application development.
- `src/data/skills.ts` — Replaced the skills with the supplied programming, ML, GenAI/computer vision, MLOps/DevOps, application, database, and cloud technologies.
- `src/data/timeline.ts` — Replaced the original work history with IST (Research Intern), Imperial Byte, DecentraSec, and Pakistan Ordnance Factories; updated education and certifications.
- `src/data/projects.ts` — Added Sentinel, Network Intrusion Detection with MLOps, PlantPlanet, ChessWala, and the Smart Institutional Operations final-year project.
- `src/data/research.ts` — Kept Sleep Mamba in its own Research section and used the approximately 83% reproduced accuracy from the supplied README. Details not present in your sources were not carried over from the original owner's research entry.
- `src/data/contact.ts` — Updated email, LinkedIn, and GitHub.
- `src/components/layout/Header.tsx` and `Footer.tsx` — Updated the initials and copyright name.
- `src/app/layout.tsx` — Updated page title, description, Open Graph/Twitter metadata, and the root-layout child type.
- `src/app/icon.png` and `src/app/favicon.ico` — Replaced the previous owner's initials with MFA using the existing dark/blue visual treatment.
- `public/Malik-Faizan-Ali-LinkedIn-Profile.pdf` — Added the supplied two-page LinkedIn profile PDF for the profile-download action.
- Removed the previous owner's CV from `public/`.
- `README.md` — Replaced the original owner's project README with install/run/build instructions.
- `UPDATE-NOTES.md` — This file.

## Fields to supply or confirm manually

1. A separate, current CV/resume PDF if you want the button to say “Download CV” instead of “Download Profile”.
2. Direct, matching repository/live-demo URLs for Sentinel, Network Intrusion Detection, PlantPlanet, ChessWala, and Sleep Mamba. These links were not added where a matching destination could not be confidently verified.
3. A profile photograph, phone number, personal website/domain, or testimonials only if you want those displayed; none were invented.

## Source reconciliation

The LinkedIn PDF's summary paragraph still describes DecentraSec as the current internship, while its detailed experience section lists IST from September 2026 to Present. The supplied README also identifies IST as current. The portfolio therefore uses IST as the current Research Internship and keeps DecentraSec in July–August 2026.

## Validation

- ESLint: passed.
- TypeScript (`tsc --noEmit`): passed.
- A full production build could not be completed in the packaging environment: the supplied `node_modules` contained only the Windows SWC binary, while the Linux build environment needed a Linux SWC package and network access to download it was unavailable. Run `npm install` on your machine before building; the dependency lockfile is included.
