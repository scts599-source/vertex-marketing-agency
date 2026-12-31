# Vertex Group — static multi-page website

React + Vite + Tailwind CSS, with eight routes and a custom 404. There is no application backend.

## Run and build

- `npm install`
- `npm run dev`
- `npm run build`

GitHub Actions deploys this project to GitHub Pages at `https://scts599-source.github.io/vertex-marketing-agency/` on pushes to `main`. The build creates a `404.html` fallback so client-side routes continue to load when opened directly. `vite.config.ts` sets the project-site base path; update it if the repository name changes.

## Required launch inputs

Copy `.env.example` to `.env.local`. Supply only verified company information.

1. **Domain and legal entity:** set `VITE_SITE_URL` and `VITE_LEGAL_ENTITY_NAME`. Also replace the reserved `vertexgroup.example` domain in `public/sitemap.xml` and `public/robots.txt`.
2. **Project enquiries:** set `VITE_FORM_ENDPOINT` to a real Formspree form endpoint (`https://formspree.io/f/FORM_ID`) or a CORS-enabled HTTPS CRM endpoint. The provider receives form fields through an AJAX `FormData` POST. Alternatively, set `VITE_CONTACT_EMAIL` for an explicit email-app handoff; the visitor must still press Send in their email app.
3. **Applications:** set a dedicated `VITE_APPLICATION_ENDPOINT` and/or `VITE_APPLICATIONS_EMAIL`. The general contact route is used only as an explicit fallback.
4. **WhatsApp:** set `VITE_WHATSAPP_NUMBER` to the verified digits-only international business number. Without it, the interface states that WhatsApp is not configured and never invents a destination.
5. **Legal:** have counsel review both legal pages. Insert effective dates, verified addresses, contacts, retention schedules and final dispute wording.

If no form endpoint or recipient is configured, forms deliberately create an **unsent local draft** and offer a download. They never display a false success state. Configure and test real delivery before launch.

## Analytics and privacy

GA4, Google Tag Manager and Meta Pixel are optional. Scripts initialise only when IDs are configured and the visitor accepts analytics. Route pageviews, confirmed project submissions, confirmed application submissions and real WhatsApp clicks are implemented. Unsent drafts and email handoffs are not counted as successful leads. Test with the relevant platform debug tools after adding real IDs.

## Content and imagery

The supplied Vertex Group logo and banner are used in the site identity and page headers. Portfolio pieces are labelled concept work throughout. Do not add client names, performance figures, vacancies, benefits, founder details or contact information without verification and approval.
