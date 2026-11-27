# MIB CMS
React + Vite task platform with a landing page, email and OAuth sign-in screens, and a full workspace (dashboard, tasks with search/filters/pagination, board, calendar, projects, team workload, activity, reminder settings).

## Run
    npm install
    npm run dev      # http://localhost:5173
    npm run build

## Theme
White and red in light mode, black and red in dark mode. The sun/moon button toggles it; the first visit follows your system setting. Colours are CSS variables at the top of `src/styles.css`.

## Try it
- Landing: `/#/`. Sign in with any valid email and an 8+ character password, or press "Fill demo credentials".
- "Continue with Google/GitHub" opens a simulated consent screen, then a sign-in handshake. No real provider is contacted.
- Account menu (top right): "View as role" switches Admin/Manager/Member/Viewer (Viewer is read-only). Shortcuts: `/` or Ctrl/Cmd+K search, `N` new task, `Esc` close menus.

## Going to production
- Replace the mock auth in `src/App.jsx` (`onAuth`) and `src/pages/OAuth.jsx` with a real backend using OAuth 2.0 Authorization Code + PKCE.
- Mock data lives in `src/data.js`. Reminder emails are simulated: connect `src/pages/Settings.jsx` to your backend or an email service.
# mib-cms
