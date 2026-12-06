# 7RAA website

A Next.js site for 7RAA, a research journey turning local strengths into world brands through the Seven Ways methodology.

## Development

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run typecheck` to check types and `npm run build` to create the production build. Start the production build with `npm start`.

## Content and enquiries

The site uses the final copy and contact details from [7RAAcom/7Raa at commit 2e85d89](https://github.com/7RAAcom/7Raa/tree/2e85d89). Localized content lives in `app/final-content.json`, and contact and social links live in `app/site-details.ts`. The design-specific copy covers the Global Reach section and navigation. Video, talks and podcast entries are listed as coming soon, as in the source.

English, Tamil, Sinhala, German, French, Dutch and Arabic are available from the language selector or `?lang=` links. The preference is saved in a cookie. Arabic is laid out right to left.

The enquiry form prepares a WhatsApp draft for +94 70 1111 055. The visitor reviews and sends the message in WhatsApp.

## Artwork and fonts

The hero features the Laccadive Sea. The Global Reach map uses [Natural Earth 1:110m land data](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/) and shows examples of collaboration across time zones. Scroll effects respect the system reduced-motion preference and the motion control in the footer. Font licenses are in `public/fonts`.
