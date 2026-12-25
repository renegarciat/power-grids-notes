# EI2435 / EI2436 Power Grid Technology Study Notes

Interactive study tool and exam cheatsheet for KTH EI2435 / EI2436 (Power Grid Technology and Substation Design), built around the 6 recurring problem types from past exams (`2020` to `2026`).

## Contents

- `learning_tool/`: Standalone interactive web app covering all 6 exam modules (basics & intuition, live engineering simulators, past-exam walkthroughs, 19 component flashcards, Quiz #1 Foundations Warm-Up, and Quiz #2 Problem 1 Picture ID with real exam photos).
- `cheatsheet/`: LaTeX source (`cheatsheet.tex`), compiled PDF (`cheatsheet.pdf`), and reference figures (`misc/`) for the allowed exam formula sheet.

## Running the Interactive Learning Tool

Open `learning_tool/index.html` directly in a browser, or start a local server:

```bash
python3 -m http.server 8000 --directory learning_tool
```

Then visit `http://localhost:8000`.
