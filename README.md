# UPI Payment Glossary Page (Meeticulous, Category 2)

A redesign of the Meeticulous glossary detail page for "UPI payment", built from scratch with HTML, CSS and vanilla JavaScript.

## Purpose

The page explains UPI to freelancers and service professionals who are new to online payments, and guides them to set up a booking page on Meeticulous.

## Structure

1. Breadcrumb and term header
2. Definition (highlighted)
3. How it works (4 numbered steps)
4. Why professionals use UPI (3 benefit cards)
5. Example
6. Safety tips
7. Related terms and CTA (sidebar on desktop)
8. Keep reading

## Files

- `index.html`: page markup
- `styles.css`: brand tokens (CSS variables), layout and components
- `script.js`: reveal-on-scroll animation
- `assets/images/`: reserved for images

## Run locally

Open `index.html` in a browser. No build step is needed.

## Responsive

- 375px: single column
- 1280px: main content with a sticky sidebar (340px)

## Design notes

- The definition is shown first so the answer is visible before any other content.
- Steps are numbered and the flow is written as four short cards.
- The example uses a different scenario from the original page, and the safety tips are in their own card.
- Brand colours and Poppins font match the Category 1 calculator.