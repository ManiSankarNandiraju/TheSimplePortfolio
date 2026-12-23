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

| Page | Address | What is on it |
|---|---|---|
| Home | `/` | Photo in an ornate frame, tool carousel, works. Professional mode adds current company, Download CV, stats and experience (temple drawing on the left, pinned while the jobs scroll). |
| About | `/about` | Photo in a scroll frame, quick facts, "Hire me"; a drawing beside the resume QR code; cover letter form (Professional); education. |
| Services | `/services` | Lotus drawing beside the heading, services, grouped skill tiles, education. |
| Works | `/portfolio` | Lion drawing beside the heading, filterable work cards with a full-screen viewer, skills-by-year line graph. The menu says Works; the address is still `/portfolio` so old links keep working. |
| Contact | `/contact` | Call, email and visit buttons, social links with a dancer sculpture below, framed message form, spider-tracker map of Guntur. |

The menu is a box fixed at the bottom of the screen: words on wide screens (Home is an icon), icons only on phones.
Every page ends with the social links, copyright and a kolam.

## Resume and cover letter

- Professional: Download CV and the QR code give the short resume. Personal: the QR code gives the full resume. The QR codes point to the live site.
- Cover letter: the visitor types a position and organisation; `components/CoverLetter.tsx` fills the Word template in the browser (using `fflate`) and downloads a `.docx`. Nothing typed is sent anywhere.
- To update the letter, replace `frontend/public/cover-letter-template.docx` and keep the three strings listed in the table above. Type each one in a single go in Word, so it is not split in the file.

## Design

- Black and white. Light mode swaps theme colours only; the page is never filtered as a whole.
- No underlines. Buttons have square corners.
- Icons are preferred to small images. Skills are shown as line graphs, not bars.
- The name does not animate (the surname changes to Telugu in Personal mode), and other motion stays slow. Reduced-motion settings are respected.
- Artwork is stored as cut-outs or masks in the theme's text colour, so it stays subtle in both display modes. The source images are kept outside this repo, one folder up.
- Temple pillars frame both sides at 1100px and wider. Below that there is a faint pattern behind a dark tint: one on Home, another on the other pages.
- Dividers are flowers on every page except Contact, which has a key pattern.
- Phones (760px and narrower) are told once per visit that the site is best on a desktop.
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
- 2026-12-22: redesigned the site (commits `f99f68d` to `b860836`) and published it.
- 2026-12-23 (`4b5428f`): Professional / Personal and display modes, settings menu, bottom menu, tracker map, first artwork frames, phone and tablet layout.
- 2026-12-23 (`64a2f4f`): new frames on Home and About, flower and key dividers, footer kolam (drawn for this site), cover letter form, full resume in Personal mode, About sections rearranged, unboxed larger QR code, desktop suggestion on phones, earlier favicon restored.
- 2026-12-23 (after `64a2f4f`): drawings on Home, Services, Works and Contact; Portfolio renamed to Works; icon menu on phones; phone background pattern brought back under a dark tint.

## Still to check

- The skill values and the headline numbers under each job should be confirmed.
- The resume PDF still says "Kyren Consultancy Services".
- The full resume's "Reason for gap" section says the current work is freelancing, and mentions visa rejections and funding. It is public.
- The cover letter shows the home address and phone number. It is public.
- Open a downloaded cover letter in Word and check the layout.
- Send a test message through the contact form.
- Try the phone layout on a real Galaxy A55 and a tablet; light mode has had little checking.
- Confirm licences for the frame and drawing artwork and the Spider-Man style face on the map.
- Unused images that can be removed: `hero-frame.png`, `rule.png`, `favicon-flower.png`, `apple-icon.png`.

## Next

0. Decide what the game in Game mode is.
1. Spring Boot backend in `backend/`, deployed on Vercel from `Dockerfile.vercel`.
2. Admin login to edit the content. Text in MongoDB Atlas, files uploaded directly to Cloudinary.
3. A GitHub Actions workflow, run by hand, that rebuilds the static site from the backend.
4. The live site stays static and does not depend on the backend at runtime.
