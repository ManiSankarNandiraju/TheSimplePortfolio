# Portfolio

Personal portfolio of Mani Sankar Nandiraju: https://manisankarnandiraju.com

## Layout

- `frontend/`: Next.js (TypeScript), exported as static files. Deployed on Vercel.
- `backend/`: planned, Spring Boot with MongoDB and Cloudinary.

## Frontend

    cd frontend
    npm install
    npm run dev     # http://localhost:3000
    npm run build   # static site in out/

| What | Where |
|---|---|
| Text, projects, experience, skills | `frontend/content/content.json` |
| How the content is loaded | `frontend/lib/content.ts` (`getContent()`) |
| Pages and styles | `frontend/app/` |
| Components | `frontend/components/` |
| Images | `frontend/public/img/` |
| What shows in Professional and Personal | `frontend/lib/audience.ts` |
| Creative tools in the Personal carousel | `tools` in `content.json` |
| Icons, by name | `frontend/components/Icon.tsx` |
| Background grid and lights | `frontend/components/Backdrop.tsx` |
| Resume (Download CV, and the QR code in Professional) | `frontend/public/Mani-Sankar-Nandiraju-Resume.pdf` |
| Full resume (QR code in Personal) | `frontend/public/Mani-Sankar-Nandiraju-Resume-Full.pdf` |
| Cover letter template | `frontend/public/cover-letter-template.docx` (keep `[Job Title]`, `[Company Name]` and the date `DECEMBER 14, 2026`, which the form replaces) |

Skill percentages are in `levels` in `content.json`, as `[name, current percent, [one value per year]]`. The years are in `years`. They are self-rated.

## Pages

- Home: hero (photo in an ornate frame), tool carousel, works; in Professional mode also current company, Download CV, stats and experience.
- About: photo in a scroll frame, quick facts, "Hire me", a drawing beside the resume QR code, a cover letter form (Professional) and education.
- Services: services and grouped skill tiles.
- Portfolio: filterable work cards with a full-screen viewer, then one line graph of skills by year.
- Contact: call, email and visit buttons, a framed form, and a spider-tracker themed map of Guntur.
- Navigation is a box fixed at the bottom of the screen.

## Design

- Black and white. Light mode swaps theme colours only; the page is never filtered as a whole.
- No underlines. Buttons have square corners.
- Icons are preferred to small images. Skills are shown as line graphs, not bars.
- The name does not animate (the surname changes to Telugu in Personal mode), and other motion stays slow. Reduced-motion settings are respected.
- Temple pillars frame both sides at 1100px and wider. Phones and tablets have a plain background, and phones are told the site is best on a desktop.
- Artwork (frames, dividers, heading badge) is stored as cut-outs so it stays subtle.
- Dividers are flowers on every page except Contact, which has a key pattern. A kolam ends every page.
- The company is written as KyrenCS.

## Modes

- Professional / Personal (header switch): filters works, services, skills, titles, intro and social links. UI/UX counts as Professional.
- Display mode (menu): dark (default) or light.
- Game mode (menu): asks first, then shows a loading screen. The game itself is not built yet.

## Deploying

- Pushing to `main` publishes to the live site.
- Pushing to `redesign` creates a preview deployment only.
- Vercel settings: Root Directory `frontend` (the framework is set in `frontend/vercel.json`).
- `www` redirects to the main domain. Old `.html` addresses redirect to the new pages.

## Done

- Rebuilt the old HTML site in Next.js with a mobile-friendly design.
- Added experience, skills, stats and year-wise skill graphs (2022 to 2026).
- Put the resume in the site instead of linking to Google Drive.
- Fixed broken images caused by file name case.
- Redesigned the site on 2026-12-22 (commits `f99f68d` to `b860836`), and published it.
- 2026-12-23: modes and settings, bottom navigation, tracker map, artwork frames, phone and tablet layout.
- 2026-12-23: new frames and dividers, footer kolam, cover letter form, full resume in Personal mode.

## Still to check

- The skill values and the headline numbers under each job should be confirmed.
- The resume PDF still says "Kyren Consultancy Services".
- The full resume's "Reason for gap" section says the current work is freelancing.
- The cover letter shows the home address and phone number.
- Send a test message through the contact form.
- Try the phone layout on a real Galaxy A55 and a tablet; light mode has had little checking.
- Confirm licences for the frame artwork and the Spider-Man style face on the map.

## Next

0. Decide what the game in Game mode is.
1. Spring Boot backend in `backend/`, deployed on Vercel from `Dockerfile.vercel`.
2. Admin login to edit the content. Text in MongoDB Atlas, files uploaded directly to Cloudinary.
3. A GitHub Actions workflow, run by hand, that rebuilds the static site from the backend.
4. The live site stays static and does not depend on the backend at runtime.
