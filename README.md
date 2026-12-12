# Earnings Calculator – Meeticulous Redesign

A responsive redesign of the Meeticulous Earnings Calculator (Category 1).

The calculator helps professionals estimate their yearly earnings based on session pricing, monthly bookings, and product sales. It compares the estimated earnings under Starter and Pro plans.

## Project Files

| File | Purpose |
|---|---|
| `index.html` | Main calculator page with inputs, results, plans and comparison |
| `styles.css` | Design tokens, layouts, components and responsive styling |
| `script.js` | Calculation logic, input synchronization, validation and period toggle |
| `components.html` | Reusable component showcase with different UI states |
| `README.md` | Project documentation |

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts – Poppins

No framework or build step is required.

## Run Locally

1. Download or clone this repository.
2. Open the project folder in VS Code.
3. Open `index.html` in your browser.

Alternatively, run:

```bash
npx serve .
```

## Features

- Interactive price and monthly booking sliders.
- Editable number inputs synchronized with sliders.
- Input validation with error messages.
- Yearly and monthly earnings toggle.
- Starter and Pro earnings comparison.
- Visual comparison bars.
- Responsive layout for desktop and mobile.
- Reusable component showcase.

## Components

1. **Input Field:** Slider and number input with default, focus, error and filled states.
2. **Buttons:** Primary, outline and ghost button variants.
3. **Period Toggle:** Yearly and monthly selection.
4. **Result Card:** Main earnings amount, savings difference and breakdown.
5. **Plan Cards:** Starter and Pro plan comparison.
6. **Comparison Bars:** Visual comparison of estimated earnings.
7. **Fee Row:** Platform fee comparison.
8. **Details Accordion:** Expandable information about calculation assumptions.

## Calculation Logic

- Annual appointment revenue = Price per session × Sessions per month × 12
- Annual product sales = Monthly product sales × 12
- Starter earnings = Appointment revenue × 91% + Product sales × 88%
- Pro earnings = Appointment revenue + Product sales × 94% − ₹1,199
- Monthly earnings = Annual earnings ÷ 12

The typical platform comparison uses an assumed 12% blended fee for illustration. It is not presented as a verified market average.

Actual earnings may vary depending on applicable platform fees, taxes and payment processing charges.

## Design Rationale

1. **Problem:** The original calculator experience needed clearer input fields and an easier way to compare earnings.
2. **Audience:** Indian professionals earning through appointments and digital products.
3. **Solution:** Paired sliders with editable number inputs and a prominent earnings result card.
4. **Usability:** A clear comparison of Starter and Pro helps users understand the estimated difference.
5. **Responsive Design:** Desktop and mobile layouts are optimized for different screen sizes.

## Deployment

The project can be deployed using:

- GitHub Pages
- Netlify
- Vercel

No backend or database is required.