# KreolCulture (PHP starter)

A small PHP + SQLite implementation based on the visible task screenshot. It includes a public website, user panel, admin panel, shared bootstrap/auth helpers, and JSON APIs.

## Requirements
- XAMPP (Apache + PHP)
- PHP PDO SQLite extension enabled

## Run
1. Copy the `KreolCulture` folder into `C:\xampp\htdocs\`.
2. Start Apache in XAMPP.
3. Open `http://localhost/KreolCulture/public/`.
4. The SQLite database is created automatically at `database/kreolculture.sqlite`.

## Create the first admin
1. Register a normal account at `http://localhost/KreolCulture/public/register.php`.
2. Open the SQLite database using DB Browser for SQLite.
3. Run this SQL, replacing the email with the account email:
   `UPDATE users SET role='admin' WHERE email='your-email@example.com';`
4. Log out and log in again. The Admin link will appear.

## API checks
- `http://localhost/KreolCulture/api/health.php`
- `http://localhost/KreolCulture/api/stories.php`
- `http://localhost/KreolCulture/api/story.php?slug=welcome-to-kreolculture`

The screenshot names `/api/health`, `/api/stories`, and `/api/stories/:slug`. This starter uses `.php` endpoints to run on basic XAMPP without URL rewriting. Add rewrite rules only if your company requires the exact clean URLs.

## Important company-task notes
- No company DOCX or existing source repository was supplied. This is a standalone starter, not an integration with mentor-owned shared code.
- The task screenshot refers to a DOCX-defined shared API list (Section 19), but that list was not available. Confirm the required endpoint contracts with your mentor before submission.
- Replace sample story content and branding with approved company content.
- Before pushing, ask your mentor for the correct GitHub repository, feature branch naming and PR target (`develop` is mentioned in the screenshot).
- For production, use HTTPS, stronger deployment configuration, rate limiting, logging, and reviewed authorization rules.

## Task-aligned web folders
The `web/public-website`, `web/user-panel`, and `web/web-admin` folders contain entry-point files for the three requested components. The working page implementations are kept in the top-level `public`, `user-panel`, and `web-admin` folders to avoid duplicating code.

With Apache `mod_rewrite` enabled and `.htaccess` overrides allowed, these clean API URLs are also available:
- `http://localhost/KreolCulture/api/health`
- `http://localhost/KreolCulture/api/stories`
- `http://localhost/KreolCulture/api/stories/welcome-to-kreolculture`

The `.php` API URLs remain available as fallback.
