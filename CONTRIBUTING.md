# Contributing to MuseSquad

Thanks for your interest in MuseSquad. Bug reports, ideas, and pull requests are welcome.

## Reporting bugs and requesting features

Use the issue templates on GitHub: **Issues → New issue**. Include your MuseSquad version, platform (Windows or Android), and clear steps to reproduce a bug. Never include passwords, session cookies, tokens, or other private account data in an issue.

## Development setup

The shared interface lives in `www/` and the Windows app is Electron (`electron/`).

```bash
npm install
npm start            # run the Windows app in development
node scripts/check.js  # run the repository checks (same as CI)
```

## Pull requests

1. Fork the repository and create a branch from `main`.
2. Keep changes focused: one fix or feature per pull request.
3. Run `node scripts/check.js` and make sure it passes.
4. Describe what changed and how you tested it in the pull request template.
5. English is the default language for code, comments, and user-facing text.

## Code style

- Plain JavaScript, no build step for the shared interface in `www/`.
- Match the style of the file you are editing.
- User-facing text should be clear, professional, and in English by default.

## License

By contributing, you agree that your contributions are licensed under the MIT License, the same license as the project (see [LICENSE](LICENSE)).
