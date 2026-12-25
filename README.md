TicketNest – Online Ticket Booking Platform (Client)

TicketNest is a MERN-stack travel platform where users discover and book bus, train, launch and flight tickets across Bangladesh. Vendors publish tickets, admins verify them, and users pay securely with Stripe.
Purpose:

Make intercity travel booking simple: browse verified tickets, send a booking request, and pay online once the vendor accepts it.

Live URL: https://ticketnest-client.vercel.app/

Key features:
Three roles: User, Vendor and Admin, each with a protected dashboard (reload-safe, no redirect to login while the session loads)

Authentication: BetterAuth email/password and Google login, JWT-protected API

Home page: Swiper hero slider, admin-advertised tickets (max 6), latest tickets from the database, Popular Routes, Why Choose Us

All Tickets: search by From/To, filter by transport type, sort by price, pagination (9 per page)

Ticket details (private): live departure countdown, Book Now modal with validation (React Hook Form)

User dashboard: overview charts, profile, booked tickets (countdown, Pay Now with Stripe, cancel pending booking, PDF ticket download), transaction history

Vendor dashboard: overview charts, add ticket (imgbb upload, optional image), my tickets (update / delete), requested bookings (accept / reject), revenue charts

Admin dashboard: overview charts, manage tickets (approve / reject), manage users (make admin / vendor, mark fraud), advertise tickets (toggle, max 6)

Dark / Light mode toggle, fully responsive, loading spinners and a custom 404 page

npm packages used: 
Framework: next, react, react-dom
authentication: better-auth, mongodb, @better-auth/mongo-adapter
UI and styling: tailwindcss, @tailwindcss/postcss, @heroui/react, @heroui/styles, @gravity-ui/icons, @gravity-ui/uikit, lucide-react, react-icons

Forms and feedback: react-hook-form, sonner

Slider and charts:	swiper, recharts
PDF tickets: 	jspdf

Run locally: 
git clone https://github.com/<your-username>/ticketnest-client.git
cd ticketnest-client
npm install
cp .env.example .env.local   # then fill in the values
npm run dev





This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More


To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
