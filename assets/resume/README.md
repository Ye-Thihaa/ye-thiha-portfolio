# Portfolio resume

The dark, one-page A4 resume is generated from `content.json` by `scripts/generate-resume.py`. It uses the same JetBrains Mono, Space Grotesk, and Caveat Brush families as the website, embedded as searchable text. All contact information, education dates, GPA, coursework, languages, and DevMatch contributions were transcribed from the existing resume. SwarmLens and DevHabit descriptions and team benchmark figures came from the portfolio data. Team projects are identified as such.

Edit `content.json` to revise the resume. No missing dates, job experience, personal project roles, or outcomes have been invented.

## Generate and inspect

Use Python with `reportlab` and `pypdf` installed:

```sh
python scripts/generate-resume.py
pdftoppm -png -singlefile output/pdf/Ye-Thiha-Resume.pdf tmp/pdfs/resume-preview
```

Inspect the rendered page before replacing the website download:

```sh
python scripts/generate-resume.py --publish
```

The candidate goes to `output/pdf/Ye-Thiha-Resume.pdf`; publishing copies the validated candidate to `public/resume.pdf`. The Home and About download links already use `/resume.pdf`, so both update together. The generator rejects overflowing paragraphs, extra pages, missing searchable text, and unresolved TODOs.

## Font licenses

The TTF fonts in `fonts/` were downloaded from Google's official `fonts.gstatic.com` service. They are distributed under the SIL Open Font License; the corresponding license texts already live in `public/fonts/caveatbrush-OFL.txt`, `public/fonts/jetbrainsmono-OFL.txt`, and `public/fonts/spacegrotesk-OFL.txt`.

This is a dark screen-oriented resume matching the portfolio. It is not an ink-saving print layout.
