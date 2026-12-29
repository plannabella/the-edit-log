# Development & Setup Guide

Technical documentation for setting up, running and understanding The Edit Log.

## 📋 Prerequisites

- Node.js 20.19+ or 22.12+.
- npm.

## ⚙️ Installation

Clone the repository:

```bash
git clone YOUR-REPOSITORY-URL
cd the-edit-log
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## 🧪 Testing & Build

Run the automated tests:

```bash
npm test
```

Run TypeScript checks:

```bash
npm run typecheck
```

Create a production build:

```bash
npm run build
```

The test suite covers engagement calculations, post management, backup and restore functionality, and TikTok synchronisation.

## 🏗️ Project Structure

```text
the-edit-log/
├── api/
│   ├── login
│   ├── callback
│   └── videos
├── src/
│   ├── components/
│   ├── hooks/
│   ├── utils/
│   ├── ContentPlanner.tsx
│   ├── constants.ts
│   └── types.ts
├── docs/
├── tests/
└── README.md
```

### Main directories

- `api/` – TikTok authentication, callback and video retrieval endpoints.
- `components/` – Calendar, day panel, monthly round-up, footer and TikTok controls.
- `hooks/` – Application state, saved plans and public holidays.
- `utils/` – Date handling, engagement calculations, image handling, storage and TikTok synchronisation.
- `constants.ts` – Application statuses, skills and supported platforms.
- `types.ts` – TypeScript data definitions.

## 🔗 TikTok API Integration

TikTok synchronisation uses serverless functions in the `api/` directory.

**Important:** The integration is designed to run on the deployed Vercel application, not through the local Vite development server.

### Configuration

1. Import the repository into Vercel.
2. Create/configure a TikTok developer application.
3. Enable Login Kit and the following scopes:
   - `user.info.basic`
   - `video.list`
4. Add your account as a target user in the TikTok developer Sandbox.
5. Configure the OAuth redirect URI:

```text
```

6. Add the following environment variables in Vercel:

```text
TIKTOK_CLIENT_KEY
TIKTOK_CLIENT_SECRET
TIKTOK_REDIRECT_URI
```

7. Redeploy the application.

Never commit API credentials or secrets to the repository.

### Pagination

TikTok returns a maximum of 20 videos per request.

The application handles pagination through `fetchAllVideos` in `src/utils/tiktok.ts`.

1. The application requests `/api/videos`.
2. The endpoint returns videos alongside `has_more` and a pagination cursor.
3. If `has_more` is true, another request is made using the cursor.
4. This continues until all available pages have been retrieved.
5. Videos are added to the calendar together after successful retrieval.

If any page fails, the calendar is not updated with a partial import.

### TikTok Data Limitations

- Video counts represent totals at the time of synchronisation.
- Private videos are not included.
- Saves counts must be entered manually.
- Thumbnails must be uploaded manually because TikTok's returned thumbnail URLs expire after six hours.
- Skills logs are maintained manually.

## 📊 Engagement Calculation

Engagement rate is calculated using:

\[
\text{Engagement Rate} =
\frac{\text{Likes + Comments + Shares + Saves}}{\text{Views}}
\times 100
\]

## 💾 Data Storage

The application currently uses browser `localStorage` for data persistence.

The browser's native `storage` event keeps multiple open tabs updated when changes are made.

### Current limitations

- Data is stored locally and tied to the browser and application origin.
- There is no automatic synchronisation between devices.
- Browser storage is limited (typically around 5 MB, depending on the browser).
- Simultaneous edits to the same post in multiple tabs use a last-write-wins approach.
- Regular backups are recommended.

## 🌍 Public Holidays

Optional public holiday information is retrieved through the [Nager.Date API](https://date.nager.at).

No API key is required.

## 🔮 Planned Improvements

- IndexedDB integration for improved image storage.
- Undo functionality after deleting posts.
- Improved keyboard navigation and focus management within the day panel.