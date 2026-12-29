# 🎬 The Edit Log

**A content planning and performance tracking application for creators.**

The Edit Log is a visual content calendar designed to help creators plan videos, organise content ideas, track engagement and reflect on performance over time.

Built with **React, TypeScript and Vite**, with a custom calendar implementation and TikTok API integration.

[Live Demo](https://the-edit-log.vercel.app/) · [Development & Setup Guide](DEVELOPMENT.md)

---

## 📸 Project Preview

![The Edit Log calendar and monthly round-up](docs/the-edit-log.jpg)

## ✨ Key Features

- **Visual Content Calendar** – Monthly calendar with video thumbnails, status indicators and multiple posts per day.
- **Flexible Scheduling** – Reschedule posts using drag and drop or a date picker.
- **Content Management** – Organise titles, platforms, captions, planning notes and inspiration moodboards.
- **Engagement Tracking** – Calculate engagement rates using views, likes, comments and shares.
- **Monthly Round-ups** – Review content performance and reflect on progress.
- **TikTok Integration** – Import public video performance data through TikTok's API.
- **Backup & Restore** – Export and restore application data.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Type safety and data modelling |
| Vite | Development and build tooling |
| TikTok API | Video performance data |
| Vercel | Hosting and serverless functions |
| localStorage | Client-side data persistence |

## 🧠 Technical Highlights

- Built a custom monthly calendar without relying on an external calendar library.
- Implemented TikTok OAuth authentication and cursor-based API pagination.
- Designed data synchronisation to avoid partial imports when API requests fail.
- Implemented browser-based persistence and cross-tab updates using the native `storage` event.
- Added automated tests covering engagement calculations, post management, backup and TikTok synchronisation.

## 🔮 Future Improvements

- IndexedDB integration for improved image storage.
- Undo functionality for deleted posts.
- Improved keyboard accessibility and focus management.

