# CourseMentorAI

CourseMentorAI is an open-source learning-path helper for students. It helps learners discover courses by goal, level and topic, then build a simple study roadmap.

> Status: early rebuild (v0.4). The original project was lost after a laptop format, so this version is being rebuilt in public, step by step.

## Why this project?

Students often do not know what to learn next, which course fits their level, or how to sequence topics. CourseMentorAI aims to turn a goal like "full-stack development" or "AI" into a clear, beginner-friendly path.

## Current features (v0.4)

- Multi-page site: Home, Best Match, Learning Paths, Courses and About, with CourseMentorAI logo and navigation
- 18 real courses you can actually join, with provider links (prices checked 30 Dec 2026)
- Best-match quiz: goal, level, budget, weekly hours, learning style and language → top 3 ranked matches with reasons
- Learning-path generator: pick a goal and get ordered real courses with the reason for each step
- Filters for field, level, budget (free / ₹500 / ₹2,000), duration, format and language
- Sort by price or duration
- Responsive, beginner-friendly UI

## Roadmap

- [ ] Course detail pages
- [x] Learning-path generator by goal
- [x] Real course catalogue with honest pricing
- [x] Best-match quiz with explained recommendations
- [ ] User accounts and saved courses
- [ ] Progress tracking
- [ ] AI recommendations based on goals and skill level
- [ ] Backend API and database

## Tech stack

- HTML
- CSS
- JavaScript

Planned: React, Node.js/Express, PostgreSQL, and an AI recommendation layer.

## Run locally

Open `index.html` in your browser, or run a local server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Beginner-friendly tasks are labelled `good first issue`.

## Licence

MIT — see [LICENSE](LICENSE).
