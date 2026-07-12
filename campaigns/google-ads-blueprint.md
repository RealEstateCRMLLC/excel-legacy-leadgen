# GOOGLE LOCAL SEARCH ADS BLUEPRINT

## OVERVIEW
Agent 5B (Google Ads Manager) will capture ultra-high-intent users who are actively searching for real estate services in our target counties. Unlike Meta (which is interruption marketing), Google Search captures users already at the bottom of the funnel.

## CAMPAIGN 1: SELLER SEARCH (Bottom of Funnel)

### Objective
Capture users searching for agents to list their homes.

### Keyword Strategy (Exact & Phrase Match)
- "realtor near me"
- "best real estate agent in Macomb County"
- "how to sell my house fast Oakland County"
- "sell my house [City]"
- "top listing agent SE Michigan"
- *Negative Keywords:* "jobs", "salary", "classes", "exam", "rentals", "apartments"

### Ad Copy (Responsive Search Ads)
- **Headlines (H1/H2/H3):**
  - Top Realtor in [City]
  - Sell Your Home For More
  - Excel Legacy Realty Group
  - Free Custom Home Valuation
  - 5-Star Local Real Estate Experts
- **Descriptions (D1/D2):**
  - Don't settle for less. Our aggressive marketing strategies get you top dollar, fast.
  - Voted top team in SE Michigan. Contact Hank Mendez and the Excel Legacy Team today.
- **Extensions:** Sitelinks (Free Valuation, Read Our Reviews, Meet The Team), Call Extension (Direct to Agent 3 inbound line).

### Landing Page Destination
Traffic routes directly to the "Free Home Valuation" interactive capture form (defined in `content/ui-mockups.md`).

---

## CAMPAIGN 2: LOCAL SERVICE ADS (LSA) / GOOGLE SCREENED

### Objective
Dominate the very top of the Google Search Results page (above traditional PPC ads) by acquiring the "Google Screened" badge.

### Setup Requirements
1. Submit broker/agent licenses to Google for verification.
2. Submit background checks for all participating agents (Hank, Harry, Don).
3. Connect LSA profile directly to our Google Business Profile to pull in the 5-star reviews (managed by Agent 4).

### Bidding Strategy
- **Target:** "Maximize Leads" based on budget.
- **Budget Allocation:** This campaign receives priority budget as LSA leads historically convert at 3x the rate of standard PPC leads in real estate.
- **Management:** Agent 3A must mark leads as "Booked" or "Archived" directly within the Google LSA dashboard within 24 hours to maintain ad ranking algorithm favorability.

## KPIs & TRACKING
- **Target Cost Per Click (CPC):** < $5.00
- **Target Cost Per Lead (CPL):** < $50.00
- **Conversion Tracking:** Implemented via Google Tag Manager on the `ui-app` Next.js frontend, firing on the final "Thank You" step of the lead forms.
