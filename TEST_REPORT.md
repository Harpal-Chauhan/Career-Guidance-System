# Validation report

## Passed

- All backend source `.js` files passed `node --check`.
- Backend automated tests: 9 passed, 0 failed.
- Skill normalization tests confirm that Profile and Dashboard use assessment skills only, expand custom `Other` entries, and deduplicate values case-insensitively.
- Environment file check: no real `.env` files are included; only `.env.example` placeholders are present.

## Not run in this environment

- Frontend production build and Oxlint: dependency installation did not complete within the available execution window, so these checks could not be run.
- Live MongoDB, browser cookie/CORS flow, and OpenRouter AI calls: these require the developer's own configured services and credentials.

Run the following locally after installing dependencies:

```bash
cd server && npm install && npm test
cd ../client && npm install && npm run build && npm run lint
```

Then start the backend and frontend using the setup instructions in `README.md` and test registration, login/logout, assessment create/update, Profile/Dashboard skill counts, career guidance, skill-gap analysis, roadmap completion, and the 5-question roadmap quiz.
