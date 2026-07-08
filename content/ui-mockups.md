# UI MOCKUPS & WIREFRAMES

## 1. HOME VALUATION CALCULATOR (LEAD MAGNET)

### Purpose
To capture top-of-funnel seller leads by offering an instant, automated home valuation, followed by a promise of a "custom, expert-reviewed" valuation.

### Wireframe Layout (Mobile First)

```text
+-------------------------------------------------+
|  [ Excel Legacy Realty Group Logo ]      [Menu] |
+-------------------------------------------------+
|                                                 |
|  HERO IMAGE (High-end SE Michigan Home)         |
|                                                 |
|  [ Header: What is Your Home Worth? ]           |
|  [ Sub: Get an instant baseline valuation ]     |
|                                                 |
|  +-------------------------------------------+  |
|  | Enter your property address...            |  |
|  +-------------------------------------------+  |
|                                                 |
|  [ BUTTON: GET MY FREE VALUATION ]              |
|                                                 |
+-------------------------------------------------+
|                                                 |
|  [ Header: Why Trust Our Valuation? ]           |
|  - Real-time MLS Data                           |
|  - Local Macomb/Oakland Expertise               |
|  - No pressure, just facts.                     |
|                                                 |
+-------------------------------------------------+
```

### User Flow
1. **Step 1 (The Hook):** User enters their address on the main landing page.
2. **Step 2 (The Capture):** A modal pops up: *"We found your property! Where should we send your full report?"* -> Inputs: Name, Email, Phone.
3. **Step 3 (The Delivery):** User is redirected to a success page showing a *baseline range* (e.g., $350k - $380k) but explicitly states: *"Hank Mendez is reviewing your specific details and will email your precise valuation shortly."*
4. **Backend Action:** Lead is ingested via Webhook (see `scripts/crm-integration-guide.md`) and the Seller Drip Campaign is triggered.

---

## 2. BUYER "DREAM HOME" FINDER

### Purpose
Interactive quiz to capture detailed buyer preferences (budget, location, deal-breakers) to feed Agent 3's inbound routing.

### Wireframe Layout
```text
+-------------------------------------------------+
|  [ Progress Bar: 25% ]                          |
+-------------------------------------------------+
|                                                 |
|  [ Question 1: What is your ideal vibe? ]       |
|                                                 |
|  [  Suburban Quiet  ]    [  Downtown Walkable ] |
|  [  Acreage/Rural   ]    [  Waterfront        ] |
|                                                 |
|  [ BUTTON: NEXT ]                               |
|                                                 |
+-------------------------------------------------+
```
*(Data captured is sent directly to the CRM as custom fields).*
