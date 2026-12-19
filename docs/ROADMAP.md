# Roadmap

The site stays on 0.9.x until it's ready for 1.0. The full plan lives in the
private planning repo; this is the public summary.

## Done in 0.9.1
- Clean file structure, data-driven content, Projects page, three-lane Timeline, mobile header,
  self-hosted assets, contact buttons, real release date.

## Next
- **Contact form service:** add a form endpoint (for example Formspree) to `data/site.json`
  so messages send without opening an email app.
- **Lane resumes:** tag bullets in `data/resume.json` by lane (AI, Data, IT, Economics, Business)
  and generate a PDF per lane from the same source. Each PDF is approved before it's published.
- **Remaining logos and memes:** replace initials badges and caption placeholders as image files are added.
- **Career pages:** `/career/<slug>` detail pages linked from each timeline stop.
- **Later:** Sankey view of the career path, recruiter view that filters by role, footer project index,
  accessibility and performance passes, then 1.0.
