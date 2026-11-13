# React + Wite

This template provides a minimal setup to get React working in Wite with HMR and some ESLint rules.

## OpenWeather setup

Create a free API key in your OpenWeather account, then copy `.env.example` to
`.env.local` and replace the placeholder:

```env
VITE_OPENWEATHER_API_KEY=your_api_key
```

Restart the development server after changing environment variables. The native `<weather-card>` Web Component is rendered through the React
`YonginWeather` component. Axios loads current weather for Yongin, South Korea,
from OpenWeather; the card displays the weather when an icon is available and
otherwise shows a loading or error message. Do not commit `.env.local`.

The typed `GitHubRepositories.tsx` card uses Axios and TanStack Query to load
React repositories from the GitHub REST API and display them in a table. Run
`npm run typecheck` to check its `Repository` type.
