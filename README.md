# NewsFeed App (Vite + React + Tailwind)

This is a small news feed app built for a technical task. It fetches headlines from the NewsAPI (https://newsapi.org/) and provides search, category filtering, loading/error states, and dark mode.

Features
- Latest headline hero with background image
- Search across all categories
- Category links (top, business, world, politics, tech, culture)
- Recent articles grid (6 items)
- Loading and error states
- Light / Dark theme toggle

Setup
1. Copy the env file and add your NewsAPI key:

   cp .env
   # then edit .env and set VITE_NEWS_API_KEY

2. Install dependencies:

   npm install

3. Run dev server:

   npm run dev

Notes on deployment
- To deploy, push this repo to GitHub and connect to Vercel/Netlify. Set the environment variable VITE_NEWS_API_KEY in the hosting site's settings.

Limitations
- This environment cannot push to GitHub or deploy from here; follow the steps above to run and deploy locally.

BALOGUN AYODIMEJI TEMIDAYO
LOVE YOU ALL # baloat-newsfeed
