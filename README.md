# Lease a Month

Public site for [leaseamonth.com](https://leaseamonth.com), a furnished mid-term rental business in Visalia, California, run by Buenobgood LLC.

## What it is

Two furnished homes in Visalia, in Tulare County in California’s Central Valley, set up for travel nurses, contract workers, weekend getaways, and anyone who wants a real house for a month or a short stay close to Kaweah Health — and about an hour from Sequoia National Park, with Kings Canyon and Yosemite as day trips.

The site does not post set rates. People message for a monthly quote based on the home and the length of stay. A few real guest reviews from Airbnb are quoted in a small carousel on the homepage, including reviews written in Spanish. Short stays are also offered around events such as the World Ag Expo in Tulare.

The domain was registered on December 3, 2026, and the site went live that same day.

## How it was built

Irvin built this site with his Grok assistant. It is a hand-built static site: HTML, CSS, photos of the two homes, and a little plain JavaScript on the homepage for a guest-review carousel and to hide the World Ag Expo note after February 28, 2027.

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
