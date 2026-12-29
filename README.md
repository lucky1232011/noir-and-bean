# NOIR & BEAN

**[→ View Live Website](https://lucky1232011.github.io/noir-and-bean/)** · [Menu](https://lucky1232011.github.io/noir-and-bean/menu.html) · [Coffee Finder Quiz](https://lucky1232011.github.io/noir-and-bean/quiz.html) · [Our Story](https://lucky1232011.github.io/noir-and-bean/story.html) · [Visit Us](https://lucky1232011.github.io/noir-and-bean/visit.html) · [Journal](https://lucky1232011.github.io/noir-and-bean/journal.html)

Independent specialty coffee shop and small-batch roastery — a six-page portfolio demonstration built with semantic HTML, custom CSS, and vanilla JavaScript.

## Project Structure

```
noir-and-bean/
├── index.html          # Page 01 — Home
├── menu.html           # Page 02 — Menu (6 categories, INR pricing, live filter)
├── quiz.html           # Page 03 — Find Your Perfect Brew (6-question interactive quiz)
├── story.html          # Page 04 — Our Story (philosophy, sourcing, roasting, standards)
├── visit.html          # Page 05 — Visit Us (fictional café details + validated demo form)
├── journal.html        # Page 06 — Journal (4 original coffee essays + category filter)
├── article.html        # Reusable editorial article reader view (?slug=...)
├── css/
│   └── styles.css      # Editorial design system, responsive grids, print-inspired typography
├── js/
│   ├── data.js         # Menu items, quiz questions & weights, drink profiles, journal articles
│   ├── main.js         # Mobile navigation drawer, scroll header, reveal observer
│   ├── menu.js         # Dynamic menu rendering, live category tabs & hash linking
│   ├── quiz.js         # Multi-step quiz engine, transparent scoring, tie-breaking, localStorage
│   ├── journal.js      # Featured essay, category filter & slug-based article template
│   └── visit.js        # Accessible client-side form validation & demo confirmation banner
└── assets/
    └── images/         # Local editorial specialty coffee photography (no external URLs required)
```

## Running Locally

Because the site uses plain HTML, CSS, and JavaScript, you can open `index.html` directly in a browser, or serve it with any lightweight local static server for best experience:

```bash
# Option A: Python
python -m http.server 4173

# Option B: Node.js
npx serve .
```

Then open `http://localhost:4173`.

## How the Coffee Finder Quiz Scoring Works

The **Find Your Perfect Brew** quiz (`quiz.html` + `js/quiz.js` + `js/data.js`) uses a transparent, additive point matrix across four possible drinks:

1. **The Classic Espresso** (`₹210`)
2. **The Velvet Latte** (`₹280`)
3. **The Citrus Cold Brew** (`₹310`)
4. **The Mocha Indulgence** (`₹340`)

Each of the six questions contributes points directly tied to what the answer signals:

- **Primary preference prompts (Q1 Strength & Style, Q2 Flavour Notes, Q5 Experience)** award `+3` to the primary matching drink and `+1` to an adjacent profile where relevant.
- **Context prompts (Q3 Daily Rhythm, Q4 Temperature, Q6 Café Atmosphere)** award `+1` to `+3` points to refine the match without overpowering flavour preference.
- **Deterministic tie-breaking:** If two drinks end with the exact same total score, the engine resolves the tie using the visitor's most direct taste choices in priority order: **Q1 → Q5 → Q2**.
- **Transparency & persistence:** The final result view displays the exact point tally for every drink as horizontal bars, explains *why* the drink matched based on the visitor's chosen traits, allows copying a shareable summary, and saves the latest result in `localStorage` so returning visitors can view it or retake the quiz.

## Disclaimer

NOIR & BEAN is a fictional coffee brand created as a freelance web development portfolio demonstration. All addresses, phone numbers, email addresses, and form submissions are strictly fictional demo data — no messages or payments are transmitted.
