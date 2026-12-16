# ZORVEX AURA website

Vite + React + Tailwind. Single page site (hash links, no server rewrites needed).

## Host it (your friend's server / cloud)

1. Install Node.js 18 or newer.
2. In this folder run:

       npm install
       npm run build

3. Upload the generated `dist/` folder to the web server (Nginx, Apache, any static host).
   The site is fully static - only `dist/` is needed on the server.
4. Point the domain to the server.

Before building, replace `zorvexaura.example.com` with the real domain in
`public/sitemap.xml` and `public/robots.txt`.

## Videos, admin login, visitor counter (Firebase)

Uses Firebase Authentication + Firestore (free Spark plan). The web config is in `src/lib/firebase.ts`.

1. Firebase console > Authentication > enable Email/Password, then add the admin user (`d89862403@gmail.com`).
2. Firebase console > Firestore Database > create database, then paste `firestore.rules` into the Rules tab and Publish.
3. Open `/#admin` on the site and log in.

## Editing content

Links, email, bio, images and the song URL are all in `src/config.ts`.
