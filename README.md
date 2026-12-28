# Mosquetour website

The redesigned site for https://mosquetour.com. It has a homepage and a booking page in English, Arabic, Hindi, Urdu and Filipino.

This is not live yet. Do not deploy it until the owner approves the launch.

## Folders

| Folder | Contents |
|---|---|
| `site/` | The finished website, ready to upload. It also holds the images and fonts. |
| `source/` | The code to edit. It builds the HTML, CSS and JavaScript in `site/`. |

In `source/`:

- `home.jsx`: homepage
- `register.jsx`: booking page and its words in each language
- `shared.jsx`: logo and language picker
- `icons.jsx`: icons
- `styles.css`: homepage styles and shared styles
- `register.css`: booking page styles
- `content.js`: phone, email, map link, photo list, languages and booking options
- `i18n/`: homepage words, one text file per language
- `build.mjs`: builds the pages, sitemap, `robots.txt`, `llms.txt` and search data

## Run it

You need Node.js 20 or later.

```
cd source
npm install
npm run build
```

Do not edit the HTML, CSS or JavaScript in `site/` by hand, because the next build replaces them.

To view the site, run `npx serve ../site` from `source`. Booking needs the live server's `api` folder, so times and submissions do not work locally.

## Booking API

The `api` folder is **not in this repository**. It is on the live server. The booking page uses:

- `GET api/availability.php?date=YYYY-MM-DD`
- `POST api/register.php` with JSON

Keep the field names and the English option values unchanged. Every language sends the same English values.

## Deploy (not tested yet)

1. Back up the live site, including `api` and `.htaccess`.
2. Upload everything inside `site/`. **Do not delete or replace `api`.**
3. Add these lines to the existing `.htaccess`. Do not overwrite the file.

```apache
ErrorDocument 404 /404.html
RewriteEngine On
RewriteCond %{REQUEST_URI} !^/api/
RewriteCond %{HTTPS} !=on [OR]
RewriteCond %{HTTP_HOST} ^www\. [NC]
RewriteRule ^ https://mosquetour.com%{REQUEST_URI} [L,R=301]
```

4. Make test bookings in English, Arabic and one other language, with one foreign country code. Confirm the team receives them, then remove them.

## Needed before launch

- Real phone number and email, in `source/content.js`. They are empty and hidden for now.
- Confirmed block and street
- A fluent reader for the Arabic, Hindi, Urdu and Filipino text, which was written by AI
- Privacy notice
