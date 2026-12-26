# EI2435 / EI2436 Power Grid Technology Study Notes

Interactive study tool and exam cheatsheet for KTH EI2435 / EI2436 (Power Grid Technology and Substation Design), built around the 6 recurring problem types from past exams (`2020` to `2026`).

## Live Study App (GitHub Pages)

Once GitHub Pages is enabled for the `/docs` folder on `main`, the interactive app is served at:
`https://renegarciat.github.io/power-grids-notes/`

## Contents

- `docs/`: Standalone interactive web app covering all 6 exam modules (basics & intuition, live engineering simulators, past-exam walkthroughs, 19 component flashcards, Quiz #1 Foundations Warm-Up, and Quiz #2 Problem 1 Picture ID with real exam photos).
- `cheatsheet/`: LaTeX source (`cheatsheet.tex`), compiled PDF (`cheatsheet.pdf`), and reference figures (`misc/`) for the allowed exam formula sheet.

## Running Locally

Open `docs/index.html` directly in a browser, or start a local server:

```bash
python3 -m http.server 8000 --directory docs
```

Then visit `http://localhost:8000`.
