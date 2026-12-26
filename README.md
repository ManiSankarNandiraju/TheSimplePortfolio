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
| Tools in the Personal carousel | `tools` in `content.json` |
| AI tools and extra dev tools in the Professional carousel | `aiTools`, `proTools` in `content.json` |
| Icons, by name | `frontend/components/Icon.tsx` |
| Work at each organisation | `story` (and `logo`) on each job in `content.json` |
| Education timeline | `education.timeline` in `content.json` |
| Background grid and lights | `frontend/components/Backdrop.tsx` |
| Resume (Download CV, and the QR code in Professional) | `frontend/public/Mani-Sankar-Nandiraju-Resume.pdf` |
| Full resume (QR code in Personal) | `frontend/public/Mani-Sankar-Nandiraju-Resume-Full.pdf` |
| Cover letter template | `frontend/public/cover-letter-template.docx` (keep `[Job Title]`, `[Company Name]` and the date `DECEMBER 14, 2026`, which the form replaces) |

Skill percentages are in `levels` in `content.json`, as `[name, current percent, [one value per year]]`. The years are in `years`. They are self-rated.

## Pages

| Page | Address | What is on it |
|---|---|---|
| Home | `/` | Photo in an ornate frame, tool carousel, "My Works". Professional mode adds current company, Download CV, stats and experience (temple drawing under the heading). Each job has "What I did" and a button to its section on Works. |
| About | `/about` | Photo in a scroll frame, quick facts including total experience, "Hire me"; a drawing beside the resume QR code; cover letter form (Professional); education timeline with a gopuram drawing. |
| Services | `/services` | Lotus drawing beside the heading, services, grouped skill tiles, "How my skills grew" (skills-by-year line graph). |
| Works | `/portfolio` | Yali drawing beside the heading, filterable work cards with a full-screen zoomable viewer, then (Professional) the detailed work at each organisation: logo on the left, pinned while its work scrolls. The menu says Works; the address is still `/portfolio`. |
| Contact | `/contact` | Lion drawing beside the heading; call, email (each with a copy button) and visit; social links including WhatsApp; dancer and kolam drawings; framed message form; spider-tracker map of Guntur. |

The menu is a box fixed at the bottom of the screen: icon and word on wide screens, icons only on phones.
Every page ends with the social links, copyright and a kolam.

## Resume and cover letter

- Professional: Download CV and the QR code give the short resume. Personal: the QR code gives the full resume. The QR codes point to the live site.
- Cover letter: the visitor types a position and organisation; `components/CoverLetter.tsx` fills the Word template in the browser (using `fflate`) and downloads a `.docx`. Nothing typed is sent anywhere.
- The date in the letter is replaced with the day it is downloaded.
- To update the letter, replace `frontend/public/cover-letter-template.docx` and keep the three strings listed in the table above. Type each one in a single go in Word, so it is not split in the file.

## Design

- Black and white. Light mode swaps theme colours only; the page is never filtered as a whole.
- No underlines. Buttons have square corners.
- Icons are preferred to small images. Skills are shown as line graphs, not bars.
- The name does not animate (the surname changes to Telugu in Personal mode), and other motion stays slow. Reduced-motion settings are respected.
- Artwork is stored as cut-outs or masks in the theme's text colour, so it stays subtle in both display modes. The source images are kept outside this repo, one folder up.
- Temple pillars frame both sides at 1100px and wider. Below that there is a faint pattern behind a dark tint: one on Home, another on the other pages.
- Dividers are flowers on every page except Contact, which has a key pattern.
- Line drawings are softer in dark mode than in light mode.
- On wide screens every divider has one grid square (56px) above and below it.

## Phones (760px and narrower)

These rules are mostly at the end of `app/globals.css`.

- A modal says once per visit that the site is best on a desktop.
- The top bar is pinned. The mode switch shows a short "Pro" or "Per".
- Dividers run edge to edge without fading and hold a whole number of motifs.
- One faint background pattern behind each page.
- Filler drawings are hidden on Home (temple), About, Services, Works and Contact.
- About shows the text and "Hire me" before the photo.
- The tracker map stacks instead of overlaying: a plain, untinted, shorter map box (zoom buttons top-left, pin centred) with the info card as a full-width block below it, rather than a card floating over a tall map.
- Organisation work has a solid pinned logo bar and plain cards.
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

- 2026-12-23 (later rounds): education timeline and gopuram drawing; yali and sharper lion drawings; key-pattern card borders; zoomable picture viewer; WhatsApp link; detailed work per organisation from the full resume; Contact social links filtered by mode; cover letter date; still map smoke; phone layout reworked page by page.
- 2026-12-24: "What I did" expands by default; education timeline filled in with real data (corrected university name, MBA in progress, ECIL internship, Intermediate and school), one consistent layout for every entry; "Open secret" easter egg beside "My Works" (Professional only); social links and tool/tech carousels coloured by real brand colour; real artwork for CapCut, KineMaster, Spline and Sweet Home 3D (no icon-library logo exists for them); Java icon fixed; Claude/Cursor/Gemini/ChatGPT moved to the Professional carousel; many more tools added to the Personal and Professional carousels (see `tools`, `aiTools`, `proTools` in `content.json`); "OpenAI" tag corrected to OpenRouter; Experience timeline connector line toned down (was overpowering the text next to it); four unused images removed.
- 2026-12-26 (uncommitted): copy buttons beside the phone number and email on Contact (`components/CopyButton.tsx`); the Contact/Works/Services heading drawing now sticks to the right edge of the heading row (flex layout, grows to fit whichever is taller) instead of trailing the headline text and sometimes poking into the top bar; the Contact tracker map's phone layout was rebuilt rather than patched — see the Phones section above and `components/SpiderMap.tsx` (it now also reloads the map if its box is resized after the initial load).

## Still to check

- The organisation work on Works is kept general: no employer security findings or infrastructure internals. The full resume PDF still has them.
- The skill values and the headline numbers under each job should be confirmed.
- The resume PDF still says "Kyren Consultancy Services".
- The full resume's "Reason for gap" section says the current work is freelancing, and mentions visa rejections and funding. It is public.
- The cover letter shows the home address and phone number. It is public.
- Open a downloaded cover letter in Word and check the layout.
- Send a test message through the contact form.
- Try the phone layout on a real Galaxy A55 and a tablet; light mode has had little checking.
- Confirm licences for the frame and drawing artwork and the Spider-Man style face on the map.
- A reported "space" next to "Mani Sankar" in the Hero heading on narrow screens could not be reproduced on the desktop viewport; could not be tested at phone/tablet widths either (the browser tool's window could not be resized in this environment). Needs checking on an actual phone or tablet.
- Circuit Wizard, MATLAB, Canva, Flow and Higgsfield (Personal carousel) have no logo in any icon library in use (`simple-icons`, `tabler-icons`, `font-awesome`, `bootstrap-icons`), so they show a generic stand-in icon. Real artwork could be added the same way CapCut/KineMaster/Spline/Sweet Home 3D were, if supplied.

## Next

0. Decide what the game in Game mode is.
1. Spring Boot backend in `backend/`, deployed on Vercel from `Dockerfile.vercel`.
2. Admin login to edit the content. Text in MongoDB Atlas, files uploaded directly to Cloudinary.
3. A GitHub Actions workflow, run by hand, that rebuilds the static site from the backend.
4. The live site stays static and does not depend on the backend at runtime.
