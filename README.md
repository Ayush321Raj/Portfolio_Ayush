# Ayush Raj — Developer Portfolio

A premium personal portfolio built with React, TypeScript, Vite and Framer Motion.

## Run locally

```powershell
npm install
npm run dev
```

Open `http://localhost:5173`.

## Customize

- Personal details and project links: `src/data/profile.ts`
- Profile photograph: the hero uses `src/assets/profile_photo.jpeg`
- Project screenshots: replace the CSS dashboard previews in `src/App.tsx` and `src/App.css`
- Resume: the download buttons use `public/Ayush_Raj_Resume.pdf`
- Certificates: replace the editable certificate placeholders in `src/App.tsx`
- College Admission Agent details: add only verified information after inspecting the project source and README
- Contact form: the form currently opens the visitor's email app. Configure a form backend or service in `submitContact` if server-delivered submissions are required

## Production build

```powershell
npm run build
npm run preview
```
