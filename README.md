This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Season schedules

Season dates, bilingual date labels, and local times are maintained in [`src/lib/content.ts`](src/lib/content.ts), along with the shared `seasonVenue`. They appear on the home page, season list, and season detail pages.

Unofficial full-show playlist links, video credits, and ordered song lists are maintained in [`src/lib/seasonVideos.ts`](src/lib/seasonVideos.ts). Add confidently matched individual YouTube video IDs to a song's `clips`; leave uncertain matches without a clip until verified. A song can have multiple clips, including partial medleys. Season pages indicate that these are unofficial recordings, and the full playlists include MC segments.

Set `title` and `titleBn` for each song and clip. For example, replace an unmatched entry with the following, using the video's own title, its Bangla-script equivalent, and the ID after `v=` in its YouTube URL:

```ts
{ title: "Alada Alada", titleBn: "আলাদা আলাদা", clips: [{ title: "Video title", titleBn: "ভিডিওর শিরোনাম", videoId: "VIDEO_ID" }] },
```

The song link and its YouTube thumbnail appear automatically on the season page and in the season-filtered unofficial videos section of the Videos page. Add another object to `clips` when a song or medley has multiple videos.

## Artist profiles

Artist profiles are maintained in [`src/lib/content.ts`](src/lib/content.ts). To add a photo, place it in `public/images` and set the artist's `photo` to its path, such as `/images/artist.jpg`. Leave `photo` unset when no image is available.

Photos are cropped to a square; set `photoPosition: "top"` to align the crop to the top when needed, or `photoScale: 1.15` to zoom in by 15%. Set `photoScaleOrigin` (for example, `"top right"`) to adjust the zoom's focal point. Artists are sorted by their English names, followed by profiles with `displayLast` in ascending order.

Add season numbers to each artist's `seasons` array when known (for example, `seasons: [1, 3]`). Empty arrays are not displayed and do not add artists to a season's cast. Form responses are displayed as submitted in both language versions until translations are available.

The artists page can be filtered by seasons and individual artist types. Multiple selections within either group match any selected value; when both groups are selected, artists must match a selected season and a selected type. Clearing the filters shows all artists, including those without an assigned season or type. Combined roles are mapped to individual filter types in `src/components/ArtistList.tsx`; update that mapping when adding new combined role descriptions.

Season detail pages show each season's cast as clickable artist cards. The profile dialog uses the same information and photo framing as the artists page; artists without a photo have a placeholder on their season card.

At the bottom of every season page, a digital playbill presents the season and its assigned artists. It automatically loops every 5 seconds while visible, with controls to pause, navigate, and enter fullscreen for projection. Artist slides use the existing profile fields and a short excerpt of the blurb; the complete profile remains available in the artist cards. Add artists to a season using their `seasons` arrays to include them in its playbill.

Each season's `playbillTheme` selects a palette inspired by its artwork: `warm`, `moonlight`, or `forest`. The corresponding colors are defined in `src/app/globals.css`.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
