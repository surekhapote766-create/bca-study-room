# BCA Study Room

A lightweight, responsive study site for five BCA subjects. Each week has plain-language explanations, worked examples, a three-question practice quiz and a five-question exam. Exams are untimed, allow retries and pass at 4/5. Best scores and reading progress are stored in the browser.

## What is included

- Weeks 1–6 for Mathematics, Computer Essentials, Problem Solving and Algorithmic Thinking, Principles of Management, and Communicative English.
- 30 study units, with explanations, examples and question banks.
- Week 1 lessons cover the topics listed in the corresponding LMS modules using original explanations and practice questions.
- Downloadable original study slides in PDF and PPTX for Mathematics weeks 2–6 and English weeks 2–3.
- English weeks 4–6 and Computer Essentials week 6 are clearly marked optional revision units because the corresponding lecture materials were unavailable. They are independent practice, not summaries of those lectures.
- Links to the relevant Amrita LMS courses. Access to the LMS requires your own login.

## Run locally

With Node.js installed, open a terminal in this folder and run

    npm start

Open http://127.0.0.1:8000/ in your browser. You can also use Python 3

    python -m http.server 8000 --bind 127.0.0.1

No build step or account is needed. Run npm test to validate the lesson data and slide files.

## GitHub Pages website

Open https://surekhapote766-create.github.io/bca-study-room/ to study in your browser. The Pages workflow deploys the site automatically when main changes. The website and its authored slide downloads are public. Original LMS files are excluded.

## Optional GitHub Codespaces

From the repository, select **Code → Codespaces → Create codespace on main**. The site starts automatically. Open port **8000** in the Ports panel if the browser does not open. Keep its visibility **Private**. GitHub requires authentication for private forwarded ports.

Codespaces usage can consume your GitHub allowance or incur charges. Stop the codespace when finished. For a free local alternative, use npm start as described above.

Codespaces is optional for editing or running the site. The Pages site is available without starting a codespace.

## Optional private LMS library

If you have permission to use the downloaded LMS files, import them locally from the existing outputs folder. In PowerShell, run

    .\scripts\import-local-library.ps1 -Source "C:\path\to\outputs"

Then open http://127.0.0.1:8000/?library=1 . PDF and PPTX files found under each subject's Week 1–6 folders appear alongside the corresponding lessons. The generated library folder is ignored by Git and excluded from the Pages deployment. Keep it private and do not upload restricted course files to a public repository.

## Study flow

Choose a subject, open a week, read its examples and mark it read. Try the practice quiz for immediate feedback, then take the weekly exam. Results include explanations. Search finds topics across the lesson text. Progress is specific to the browser and device and can be lost if browser data is cleared.

## Edit content

Lesson content and question banks live in the JavaScript files under content/. Each question has a prompt, correct answer, two alternatives and an explanation. The site uses ordinary HTML, CSS and JavaScript with no external dependencies.
