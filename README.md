# Gal Oya Paddy Huts

React, TypeScript, Tailwind CSS and Vite. Use Node.js 24 and npm.

- Run `npm ci` and `npm run dev` for development.
- Run `npm run lint`, `npm test` and `npm run build` before release.
- Deploy `dist/` with an index.html fallback for page URLs.

Pages: Home, About, Experiences, Gallery and Contact. Page content lives in `src/pages`, shared UI in `src/components`, site data (text, photos, gallery list) in `src/data/galOyaData.ts`, and small helpers in `src/utils`. Local media lives in `public`.

There is no booking system yet. Guests get in touch through the WhatsApp button and the Contact page enquiry form, which open a WhatsApp draft. Verify the phone number, contact details and rates before launch.
