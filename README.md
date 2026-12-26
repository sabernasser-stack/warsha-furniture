# Warsha — made-to-order furniture catalogue

![Warsha: the catalogue, the configurator and the basket](docs/desktop-front.png)

A furniture catalogue for an invented Cairo workshop: filter the pieces by category, open one to choose the fabric and the size and watch the price change, then build a basket and place the order.

**Live demo:** https://sabernasser-stack.github.io/warsha-furniture/

**This is a self-built demo by Eng Saber**, made to show front-end and interface work. Warsha is an invented furniture workshop in Shubra: every piece, price, fabric and lead time on the page was made up. No order is real and no payment is taken. It is not client work.

## What it demonstrates

- **Category chips that filter the catalogue**: All, Seating, Tables and Storage cut the six pieces down and re-render the grid.
- **A configurator that prices as you go**: five fabrics and three sizes, with the price recalculated live and the lead time stated beside it.
- **A drawing that follows the choice**: the fabric you pick repaints the piece in the panel, so the option is visible and not only named.
- **A basket drawer that behaves like a basket**: each line priced, lines removable, a running total, and a count on the header button.
- **An order that ends with a reference**, so the flow closes properly instead of stopping at a button.
- **Responsive layout**: the same flow on phone, tablet and desktop.

## How it is built

HTML5, CSS3 and vanilla JavaScript, with no build step and no libraries. The pieces, fabrics, sizes and prices live in one data block at the top of `app.js`, so the catalogue can change without touching the interface code. All state stays in the browser and nothing is sent anywhere.

## Screenshots

| Catalogue | Configurator |
| --- | --- |
| ![Front](docs/desktop-front.png) | ![Panel](docs/desktop-panel.png) |

| Basket | Order placed |
| --- | --- |
| ![Basket](docs/desktop-basket.png) | ![Order](docs/desktop-order.png) |

| Full page | Phone |
| --- | --- |
| ![Full page](docs/desktop-full.png) | ![Mobile](docs/mobile-front.png) |

---

Designed & built by Eng Saber — [Mostaql](https://mostaql.com/u/sabernasser) · [Fiverr](https://www.fiverr.com/saber_nasser) · [Freelancer](https://www.freelancer.com/u/sabernasser) · [LinkedIn](https://www.linkedin.com/in/saber-nasser-b3685740b)
