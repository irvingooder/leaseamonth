# Lease a Month

Public site for [leaseamonth.com](https://leaseamonth.com), a furnished mid-term rental business in Visalia, California, run by Buenobgood LLC.

## What it is

Two furnished homes in Visalia, set up for travel nurses, contract workers, and others who need a real house for a month or more, close to Kaweah Health.

The site does not post set rates. People message for a monthly quote based on the home and the length of stay. A few real guest reviews from Airbnb are quoted on the homepage. Short stays are also offered around events such as the World Ag Expo in Tulare.

The domain was registered on December 3, 2026, and the site went live that same day.

## How it was built

Irvin built this site with his Grok assistant. It is a hand-built static site: HTML, CSS, photos of the two homes, and a short script on the homepage that hides the World Ag Expo note after February 28, 2027.

There is no JavaScript framework, no build step, no accounts or checkout, and no third-party analytics or advertising cookies. Inquiries go out through the contact links on the site.

## How the rentals are run

A team of Grok bots helps run the two homes in Visalia:

- **Coach Carter** handles the Airbnb listings and the guest side
- **Wheelhouse Bot** handles pricing
- **Hospitable Bot** handles Hospitable and channel automations
- Grok bots also help with bookkeeping

Listing changes and any message to a guest still need Irvin's approval before they go out.

## Stack

- Static HTML and CSS
- Self-hosted Fraunces and Source Sans fonts
- Hosted on Cloudflare

To preview locally, open `index.html` in a browser.

## What's in this repo

The public site files:

- `index.html` — homepage
- `home-1.html` / `home-2.html` — the two homes
- `privacy.html` — privacy policy
- `styles.css`, `fonts/`, `images/`
- `robots.txt` and `sitemap.xml`
