# Website navigation

The site has ten pages per language. Services are presented on the homepage. All three service cards are fully clickable and link directly to the dedicated contact questionnaire in the corresponding language. Each card is a single keyboard-accessible link.

```mermaid
flowchart TD
  Nav[Shared header] -->|CMR| Home[Home]
  Nav -->|About Me| About[About]
  Nav -->|Contact| Form[Contact questionnaire]
  Home -->|Explore services| Offers[Home · Service cards]
  Home -->|About Me| About
  Home -->|Professional experience| About
  About --> Grid[About · Experience grid]
  Grid -->|Choose a role| Role[Experience detail]
  Role -->|Back to experience| Grid
  Offers -->|Select a service card| Form
  Contact -->|Let's talk| Form
  Form -->|Successful submission| Confirmation[Thank you]
  Contact --> LinkedIn[LinkedIn ↗]
  About -->|Back to home| Home
  Form -->|Back to homepage| Home
  Footer[Shared footer] -->|Back to top| Current[Current page · Top]
```

## Route map

| Destination | English | Spanish |
| --- | --- | --- |
| Home | `/` | `/es` |
| Service cards | `/#services` | `/es#services` |
| Approach | `/#shift-left` | `/es#shift-left` |
| Expertise | `/#expertise` | `/es#expertise` |
| About | `/about` | `/es/about` |
| Experience grid | `/about#experience` | `/es/about#experience` |
| Experience detail | `/experience/{slug}` | `/es/experience/{slug}` |
| Return to a specific card | `/about#{slug}` | `/es/about#{slug}` |
| Homepage contact section | `/#contact` | `/es#contact` |
| Contact questionnaire | `/contact` | `/es/contact` |

The seven role slugs are `titan-os`, `fx-digital`, `grupo-digital`, `revolt-digital`, `learnlight`, `entrelazando` and `globant`. Keep them identical across languages. The language switch follows the current URL, including its fragment. Scrolling alone does not set a fragment.

## About page

- Dark editorial introduction with a two-column profile description on desktop.
- A single Professional experience section with all seven existing role cards.
- Experience cards retain their design and localized destinations, without fixed square heights.
- The standalone expertise list and duplicated professional subtitle are removed.

## Return navigation

- All 20 content pages provide a Back to top link at the bottom right.
- About provides a compact terracotta Back to home button at the top left.
- Contact retains its Back to homepage link.
- Experience details retain their return link to the corresponding experience card.
- Navigation preserves the selected language.
- The footer contains no Back to homepage link.

## CTA design and global navigation

The header follows this order: CMR brand, About Me, Contact, language switcher.

- About Me is a secondary outlined button.
- Contact is a primary filled CTA.
- Both buttons have a minimum height of 48px.
- The current page is underlined and identified with `aria-current="page"`.
- The language switcher is the rightmost navigation item.

### Primary CTA states

| State | Background | Text |
| --- | --- | --- |
| Default | `#B8432F` | `#FFFFFF` |
| Hover, keyboard focus and pressed | `#F08A75` | `#222222` |

Primary CTAs share dedicated CSS colour tokens, context-aware focus indicators, accessible borders and reduced-motion support. Pressed buttons use a subtle compression effect when motion is permitted.

### Adaptive navbar

Home and About share the same inverse section-based navbar behaviour:

- Charcoal at the initial scroll position.
- Cream when scrolling over dark content.
- Charcoal when scrolling over light content.
- Charcoal when returning to the top.

Contact and individual experience pages retain their existing navbar behaviour.

## Navigation checks

Run `npm run build` followed by `npm run test:smoke`. The export test walks internal links from each homepage, checks fragment targets and language counterparts, and flags unreachable pages. The error page and external sites are excluded. Use the same GITHUB_ACTIONS setting for build and tests when checking the GitHub Pages prefix.

Before release, check both languages on desktop and mobile.

1. Tab to Skip to content and press Enter. Confirm the sticky header leaves the content visible.
2. Confirm Services is absent from the header. From the homepage, use Explore services to reach the cards. Click anywhere on each service card and confirm navigation to the Contact page in the correct language. Verify that each card is a single keyboard tab stop.
3. Follow the professional experience link to the top of About, open a role, and return to the same card. Refresh and verify the card remains visible.
4. Open Contact from an inner page. Refresh and verify the contact questionnaire, keyboard navigation and step validation. No submission is needed.
5. Verify the Back to top footer link on every page type and the Back to home link on About and Back to homepage link on Contact. Check both languages, mobile layout and keyboard navigation.
6. Check the Cloudflare build and live routes as described in AGENTS.md. If a link regresses, record the source and target URLs, locale, and viewport. Restore the last working navigation revision with approval, rebuild, and repeat these checks.

## Legacy redirects

`/services` and `/es/services`, including trailing-slash and `.html` variants, permanently redirect to the corresponding homepage Services section.
