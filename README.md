# Jimmy's Diner 🍔

A restaurant ordering app built with vanilla JavaScript, HTML, and CSS. Browse a menu, build up an order, see a running total, and check out with a mock payment flow — all in the browser.

## Features

- **Menu display** — Shows a list of menu items (pizza, hamburger, beer) with an emoji, name, ingredients, and price for each.
- **Add to order** — Click the **+** button next to any item to add it to your order.
- **Live order summary** — Your order panel updates instantly, listing each item added along with a running **total price**.
- **Checkout flow** — Click **Complete Order** to open a payment modal where you enter your name, card number, and CVV.
- **Order confirmation** — After "paying," the modal closes and a friendly confirmation message appears with your name.

## How to Use It

1. Open `index.html` in your browser (or run the project locally, see below).
2. Browse the menu items shown on the page.
3. Click the **+** button next to any item to add it to your order — it appears in the order panel on the right/below.
4. Add as many items as you like; the total updates automatically as you go.
5. Click **Complete Order** to bring up the payment form.
6. Fill in your name, card number, and CVV, then click **Pay**.
7. You'll see a confirmation message thanking you by name and letting you know your order is on its way.

> Note: This is a front-end demo — no real payment is processed and no data is sent anywhere. It's meant to simulate the user experience of an ordering flow.

## Running Locally

Since this is a static site (HTML/CSS/JS with no build step), you can simply open `index.html` directly in your browser, or serve it with a lightweight local server, for example:

\`\`\`bash
npx serve .
\`\`\`

## Project Structure

| File | Purpose |
|---|---|
| `index.html` | Page markup — header, menu container, order panel, and payment modal |
| `style.css` | Styling — layout, header background image, modal, buttons, order summary |
| `script.js` | App logic — rendering the menu, handling "add to order" clicks, calculating totals, and the payment modal flow |
| `header.jpg` | Background image used in the page header |

## Why This Project Is Useful

Jimmy's Diner is a great hands-on exercise for practicing several core frontend skills:
- **Dynamic rendering from data** — building menu and order HTML from arrays of objects instead of hardcoding markup.
- **Event delegation per item** — attaching click listeners to dynamically generated buttons using unique IDs.
- **State + derived values** — maintaining an `orderArray` as state and deriving the total price from it using `reduce()`.
- **Multi-step UI flow** — managing a full user journey from browsing → ordering → checkout → confirmation, including a modal overlay.
- **Form handling** — capturing form input with `FormData` and using it to personalize the confirmation message.

It's a solid stepping stone toward building real e-commerce or ordering interfaces, since the same patterns here (cart state, running totals, checkout modals) show up in virtually every online store or food delivery app.

Happy ordering! 🍕🍺



<img width="605" height="862" alt="res2" src="https://github.com/user-attachments/assets/eaa87b1e-b2e0-4178-8190-75dd366c223e" />
<img width="622" height="837" alt="res" src="https://github.com/user-attachments/assets/65907dcd-97f8-4206-80e5-f17344fd1221" />
