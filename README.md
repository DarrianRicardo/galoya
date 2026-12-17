# Gal Oya Paddy Huts

React, TypeScript, Tailwind CSS and Vite. Use Node.js 24 and npm.

- Run `npm ci` and `npm run dev` for development.
- Run `npm run lint`, `npm test` and `npm run build` before release.
- Deploy `dist/` with an index.html fallback for page URLs.

Page content lives in `src/pages`, shared UI in `src/components`, site data in `src/data`, and enquiry logic in `src/utils`. Local media lives in `public`.

Enquiries open a WhatsApp draft. Guests must send it and wait for the property to confirm availability. Verify the phone number, contact details and rates before launch.
