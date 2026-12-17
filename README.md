# NailsByDehbie

Website and booking system for a nail studio in Calabar. Clients pick a service, day and time, then confirm on WhatsApp. The owner runs everything from `/admin`: bookings, photos, prices, hours, text and contact details.

Built with React, TypeScript, Tailwind CSS, Vite and Supabase.

## Run it

```sh
npm install
npm run dev
```

Without any keys the site runs as a demo: bookings and dashboard edits are kept in the browser, and `/admin` opens without a login.

## Connect the database

1. Create a project on [supabase.com](https://supabase.com).
2. Under **Authentication**, turn off new sign-ups.
3. Open the **SQL Editor**, paste in `supabase/schema.sql` and run it.
4. Under **Authentication > Users**, add the owner's email and a password. Then run the last line of `schema.sql` with that email.
5. Copy `.env.example` to `.env.local` and fill in the project URL and publishable key. Add the same two values in Vercel.
6. Log in at `/admin` once. This saves the starting prices and hours, which bookings are checked against.

## How bookings stay safe

- The database refuses two bookings that overlap, even if they arrive at the same moment.
- Price, length and opening hours are read from the saved content, never from the visitor.
- Visitors can see which times are taken, but never names or numbers.
- Only accounts in the `owners` table can open the dashboard or change anything.
