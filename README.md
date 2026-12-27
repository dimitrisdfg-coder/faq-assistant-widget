# faq-assistant-widget

An embeddable website assistant that answers **only** from approved entries and otherwise offers a person.

![The widget answering and handing over](docs/desktop.png)

<img src="docs/mobile.png" width="260" alt="Mobile layout">

## Problem
Website chatbots often invent prices and opening hours.

## Solution
Match the question against a short approved list. No match means saying so. Requests for a person are handed over, obvious instructions to the assistant are refused and email addresses and phone numbers are removed from what is shown.

## Architecture
```mermaid
flowchart TD
  Q[Visitor question] --> I{instruction to the assistant?}
  I -- yes --> R[refuse]
  I -- no --> H{asks for a person?}
  H -- yes --> P[hand over]
  H -- no --> K{approved entry matches?}
  K -- yes --> A[answer and name the source]
  K -- no --> U[say it is unknown, hand over]
```

## Technologies
JavaScript, Shadow DOM, CSS, `node:test`. No framework, no AI model, no network requests.

## Install and run
Open `index.html` in a browser. Tests need Node.js 20 or later: `node test.mjs`

## Usage example
```html
<script src="assistant.js"></script>
<script src="kb.js"></script>
<script src="widget.js"></script>
```
Keep `widget.css` beside the page and edit `kb.js`. Add `?demo` to the address to see two sample questions.

## Test results (19 December 2026, Node 24.20.0)
`node test.mjs`: 6 passed, 0 failed. Screenshots taken in Microsoft Edge (headless) at 1200 and 390 px. In a Chromium browser over localhost: typed question, email removal, HTML shown as text and close button worked.

## Limitations
- Word matching, not understanding: rephrased questions can be missed.
- "Hand over" is only a message here: nothing is delivered to anyone.
- Answers are in English; Greek questions match only through the listed keywords.
- No accessibility audit.

## Authors, licence and our contribution
A reduced demonstration of the approach in a MyWebgenix support product; its engine, prompts and design are not included. Developed with AI assistance (Claude Code). Requirements, review and testing were directed by Dimitris Panagos. No third-party code is included. All data is invented.

All rights reserved. See [LICENSE](LICENSE).

## Contact
Questions about this sample, or a similar small task: mywebgenix@gmail.com
