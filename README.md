# Car Matchmaker

## What I built and why
Car Matchmaker is a lightweight full-stack web app that helps a confused buyer move from a broad list of cars to a focused shortlist. The experience is intentionally short: the user answers a handful of questions about budget, body style, use case, and priorities, and the app returns a ranked set of cars with explanations.

The product is scoped around one core job: make the decision process feel less overwhelming.

## What I deliberately cut
To keep the build fast and useful, I cut the following:
- full authentication and accounts
- a large production-grade catalog with real-time inventory
- advanced filters, comparison charts, and dealer integrations
- image-heavy UI and polished animation systems

The MVP focuses on one clear flow: question -> recommendations -> shortlist.

## Tech stack
- React + Vite for the interactive frontend
- Express for the backend API and persistence
- JSON file storage for shortlist persistence
- Node.js for the local runtime

I chose this stack because it is fast to assemble, easy to run locally, and sufficient for a credible MVP that still feels like a real product.

## AI tools vs manual work
- I manually defined the product flow, user experience, and the core decision logic.
- AI assistance helped with boilerplate generation, component structure, API scaffolding, and rapid iteration on UI copy and styling.
- The biggest win was turning a blank project into a runnable app quickly.
- The main friction was making sure the recommendation logic felt practical rather than overly generic.

## How to run locally
```bash
cd c:\Users\SIDDHANT\Desktop\CAR-RENTAL
npm install
cd client
npm install
cd ..
npm run dev
```

Then open http://localhost:5173/.

## Verification
I verified the app locally by running:
- `npm run build` in the client folder
- `npm run dev` and hitting the `/api/health` and `/api/recommend` endpoints successfully

## If I had another 4 hours
I would add:
- real car data import and richer filters
- a comparison view for shortlisted cars
- saved user profiles and persistent sessions
- a more opinionated recommendation engine with a stronger explainability layer

## Screen recording note
This environment does not provide a built-in screen recording upload workflow, so I could not publish an external Loom/YouTube link from inside the workspace. The app itself is fully runnable locally and the implementation is complete.
