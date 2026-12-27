# Design

Aim: look like a firm a family can trust with a big decision. Calm, clear and easy to check.

## Colour

| Token | Light | Use |
|---|---|---|
| `--navy` | #0a1f44 | Hero, dark sections, main buttons |
| `--gold` | #c9a227 | One main call to action per view, small accents |
| `--accent-ink` | #8a6a12 | Gold-toned icons on light backgrounds |
| `--bg-alt` | #f4f6f9 | Alternate sections |

Dark mode has its own values in `[data-theme='dark']`. A brighter multicolour version was tried and dropped because it looked less serious.

## Type

- Headings: Source Serif 4
- Body: Hind Siliguri

Fonts are stored locally in `assets/fonts/`.

## Home page order

1. Hero with the world map and routes from Dhaka
2. Four trust points
3. Services
4. What happens after you contact us
5. Why choose GVN
6. Serbia and Slovenia compared
7. Clients abroad (rotating circle)
8. Charts (hidden until verified)
9. Client comments (hidden until real ones exist)
10. Questions
11. Contact section with office hours, social links and visa success rate

## Motion

The map draws one route per second and the client circle turns one step per second. Both have a Pause button, and both respect the reduced-motion setting. Avoid adding more automatic motion.
