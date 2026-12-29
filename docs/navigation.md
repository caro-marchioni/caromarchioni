# Website navigation

The site has ten pages per language. Contact is a section of the homepage. The three service offers lead to the same contact section and do not preselect a service.

```mermaid
flowchart TD
  Nav[Shared header] -->|CMR| Home[Home]
  Nav -->|About Me| About[About]
  Nav -->|Services| Services[Services page]
  Nav -->|Contact| Contact[Home · Contact]
  Home -->|Explore services| Offers[Home · Service cards]
  Home -->|About Me| About
  Home -->|Professional experience| Grid[About · Experience grid]
  Services -->|Professional experience| Grid
  About --> Grid
  Grid -->|Choose a role| Role[Experience detail]
  Role -->|Back to experience| Grid
  Offers -->|Discuss this service| Contact
  Services -->|Discuss this service| Contact
  Contact --> Form[Enquiry dialog]
  Form -->|Close or Escape| Contact
  Contact --> Calendly[Calendly ↗]
  Contact --> LinkedIn[LinkedIn ↗]
  Home -->|Footer · Back to top| Home
```

## Route map

| Destination | English | Spanish |
| --- | --- | --- |
| Home | `/` | `/es` |
| Service cards | `/#services` | `/es#services` |
| Full services and outcomes | `/services` | `/es/services` |
| Approach | `/#shift-left` | `/es#shift-left` |
| Expertise | `/#expertise` | `/es#expertise` |
| About | `/about` | `/es/about` |
| Experience grid | `/about#experience` | `/es/about#experience` |
| Experience detail | `/experience/{slug}` | `/es/experience/{slug}` |
| Return to a specific card | `/about#{slug}` | `/es/about#{slug}` |
| Contact | `/#contact` | `/es#contact` |

The seven role slugs are `titan-os`, `fx-digital`, `grupo-digital`, `revolt-digital`, `learnlight`, `entrelazando` and `globant`. Keep them identical across languages. The language switch follows the current URL, including its fragment. Scrolling alone does not set a fragment.

## Navigation checks

Run `npm run build` followed by `npm run test:smoke`. The export test walks internal links from each homepage, checks fragment targets and language counterparts, and flags unreachable pages. The error page and external sites are excluded. Use the same GITHUB_ACTIONS setting for build and tests when checking the GitHub Pages prefix.

Before release, check both languages on desktop and mobile.

1. Tab to Skip to content and press Enter. Confirm the sticky header leaves the content visible.
2. Open Services from the header. From the homepage, use Explore services to reach the cards. Follow a card to Contact, go Back, then switch languages. Confirm the URL keeps the section.
3. Follow the professional experience link, open a role, and return to the same card. Refresh and verify the card remains visible.
4. Open Contact from an inner page. Refresh, open the enquiry dialog with the keyboard, then press Escape. Focus should return to the opener. No submission is needed.
5. Check the Cloudflare build and live routes as described in AGENTS.md. If a link regresses, record the source and target URLs, locale, and viewport. Restore the last working navigation revision with approval, rebuild, and repeat these checks.
