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

Text and projects are in `frontend/content/content.json`; images are in `frontend/public/img/`.

Vercel settings: Root Directory `frontend` (the framework is set in `frontend/vercel.json`).
