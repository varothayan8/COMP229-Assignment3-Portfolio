# COMP229 Assignment 3 — MyPortfolio
Varothayan Arumairatnam | Web Application Development

An upgrade of the original Assignment 2 React portfolio and Express/Mongoose API. The original styling, résumé, pages and project images are retained. MongoDB provides the live project and qualification records; the admin dashboard manages contacts, projects, qualifications and regular user accounts.

## Windows / VS Code setup
Requirements: Node.js 22 LTS (or newer), npm, a running local MongoDB Community Server or an existing MongoDB Atlas cluster.
1. Extract the ZIP. Open the `MyPortfolio` folder in VS Code.
2. In the first PowerShell terminal, run `npm ci` then `Copy-Item .env.example .env`. Edit `.env` if using Atlas: set `MONGODB_URI` to your own Atlas URI, with database `PortfolioAssignment3`. The database user must have read/write access and Atlas Network Access must allow your IP. Never publish `.env`. For local MongoDB, use the provided URI and start the MongoDB service. Use a separate database from Assignment 2.
3. Run `npm start`. The server connects to MongoDB and creates the demo admin and initial portfolio records if the database is fresh. Wait for `API listening on http://localhost:3000`. Keep the terminal open.
4. In a second PowerShell terminal (from MyPortfolio), run `cd client`, `npm ci`, `npm run dev`. Open the URL printed by Vite (normally http://localhost:5173). Vite proxies API and authentication calls to port 3000.
5. Sign in using the demo admin credentials below. Dashboard -> select a tab -> Add record -> Save record. Edit or Delete using the record buttons. The Projects and Education public pages read MongoDB records. The Contact Me form saves all five fields and is available to admin accounts only.
6. Sign out, sign up with a new email and password (6 or more characters), then sign in. The regular user can read projects, qualifications and contact records but sees no mutation controls. User accounts are managed by admins only; signup cannot grant admin privileges.

## Demo credentials (local coursework only)
- Admin: `admin@portfolio.test` / `PortfolioAdmin123!`
- Normal user: create using the Sign up page (e.g. `student@example.test` / `Student123!`).
- Admin is stored in MongoDB with role `admin` and a hashed password. No plaintext passwords are stored in database records. Existing admins are not overwritten on restart. To change the seed credentials, set them in `.env` before starting against a fresh database.
- The supplied defaults are for a local demonstration, not a public deployment. Set a strong JWT secret and admin password before deployment. Use dummy contact records: the assignment requires signed-in regular users to have read access to contacts. A real public portfolio should restrict private contact messages to admins and may permit public message submission separately.

## API / permissions
| Route | Method | Permission |
|---|---|---|
| /auth/signin | POST | Public, valid credentials |
| /auth/signout | GET | Signed in, invalidates that user's tokens |
| /auth/me | GET | Signed in |
| /api/users | POST | Public signup, role always user |
| /api/users or /api/users/:userId | GET / PUT / DELETE as applicable | Admin only; seeded admin cannot be changed/deleted |
| /api/projects or /api/qualifications (+ /:id) | GET | Public |
| /api/contacts (+ /:id) | GET | Signed in |
| /api/projects, /api/qualifications, /api/contacts | POST / DELETE | Admin only |
| /api/projects/:id, /api/qualifications/:id, /api/contacts/:id | PUT / DELETE | Admin only |

JWT bearer tokens expire after two hours; the server checks the current database role and token version. Sign-out increments tokenVersion and clears the browser session. React controlled inputs, context and state manage forms, authentication, loading, errors and successful requests.

## Verify before submission
With backend running, open a third terminal at MyPortfolio: `npm run test:api`. This tests admin login, signup role escalation prevention, invalid credentials, full CRUD on all three objects, read-only user permissions, and sign-out. It creates and cleans up dummy records. Run before opening the browser demo because signing out the admin invalidates all its existing tokens. Run `cd client` then `npm run build` to verify the production frontend bundle. The Postman collection provides example requests; the automated test covers the expected statuses.

Manual screenshots: home, signup, admin signin/dashboard, project create/edit/delete, education create/edit/delete, contact form and stored record, normal user dashboard (no edit controls), API test output and MongoDB collections. Use dummy data. Never expose `.env`, JWTs or MongoDB connection strings in screenshots.

## GitHub / submission
Create a new empty repository named `COMP229-Assignment3-Portfolio` on GitHub (or update the original course repo using a clone). For a new repo, from MyPortfolio:
```
git init
git add .
git commit -m "COMP229 Assignment 3 full stack portfolio"
git branch -M main
git remote add origin https://github.com/varothayan8/COMP229-Assignment3-Portfolio.git
git push -u origin main
```
Replace the URL if the repo has a different name. Check GitHub shows the files. Do not commit `.env`, `node_modules`, or `dist`. Submit ZIP, GitHub link, and Word screenshot document with actual screenshots inserted.

## Validation status
Source syntax was checked in the preparation environment. npm packages could not be installed there (registry/cache unavailable) and MongoDB was not available; run the local API and browser checks above before submitting. No runtime test results or screenshots are fabricated.
