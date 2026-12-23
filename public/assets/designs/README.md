# Project Design Covers & Source Files

This folder stores optimized, lightweight **cover images** for your portfolio projects.

## Best Workflow
- **Covers (`public/assets/designs/<project-id>.jpg`):** Keep each image compressed (1200–1600px wide, < 300 KB) so GitHub Pages loads instantly.
- **Full design archives (`.psd`, `.ai`, `.fig`, `.mp4`, poster sets):** Store them in **Google Drive** and paste the share link into each project's `driveUrl` field inside **Admin Studio (`/admin` → Projects)** or `src/data/portfolioData.js` + `public/data.json`.

When `driveUrl` is set on a project, a **Drive** button automatically appears on both the project card and its Case Study modal.
