# CV

Place a CV PDF in this folder, e.g. `public/cv/yusuf-cv.pdf`.

Then enable the download button on `/desk` by setting the path in
`src/content/site.ts`:

```ts
export const CV = { path: "/cv/yusuf-cv.pdf" };
```

Until `CV.path` is set, the site never links a CV — no placeholder links are
rendered.

Recommended filename: `yusuf-cv.pdf` (keep it stable for links shared with
recruiters).
