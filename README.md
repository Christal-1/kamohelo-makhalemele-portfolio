# Kamohelo Makhalemele — Personal Brand Portfolio

A marketing-oriented personal brand website presenting Kamohelo's marketing academic foundation, commercial experience and developing interest in brand, digital and product marketing.

## Creative direction: The Brand Lab

The site is designed as a personal brand experience rather than a CV template. Its message connects customer understanding, product value, brand positioning and commercial opportunity.

### Visual system
- Ink, violet, lime, coral and warm-paper palette.
- Geometric display typography paired with expressive serif accents and compact mono labels.
- Editorial layouts, campaign-inspired artwork and a prominent, authentic profile portrait.
- A restrained visual accent system that supports the portrait and message rather than competing with them.
- Responsive image framing and accessible reduced-motion behaviour.

### Experience architecture
1. Personal brand / hero
2. Brand story
3. Marketing mindset
4. Professional experience
5. Skills and expertise
6. Selected thinking / concept studies
7. Education and development
8. Contact and opportunities

## Important content and accuracy notes

- HP is represented as a two-year graduate journey; Tarsus Distribution is represented as just over one year as an End User Specialist. Exact dates and a formal HP graduate job title were not supplied.
- North-West University and a marketing-focused academic background are included based on information supplied. The formal qualification title and dates remain to be confirmed.
- The three projects are explicitly labelled as concepts / portfolio exercises. They are not described as completed client work, live campaigns or verified business outcomes.
- No email address was supplied, so contact currently directs visitors to LinkedIn.
- Confirm Kamohelo's approval to publish the supplied profile photograph before deployment.

## Tech stack
- Next.js 15 App Router
- React 19 and TypeScript
- CSS design system with responsive layouts and CSS 3D transforms
- Lucide React icons
- Next.js Image optimisation

No additional animation or WebGL dependency is required for the current experience. The hero uses a clean editorial layout so the professional portrait and positioning message remain the focus.

## Run locally

Requirements: Node.js 20 or later and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Validate before deployment

```bash
npm run lint
npm run build
npm run start
```

Check the homepage, mobile navigation, each project route, keyboard focus, image loading and reduced-motion behaviour. The project should not be deployed until `npm run build` completes successfully.

## Deploy

1. Push the project to a Git repository.
2. Import the repository into Vercel.
3. Set `NEXT_PUBLIC_SITE_URL` to the final public website URL.
4. Deploy after the production build and content checks pass.
