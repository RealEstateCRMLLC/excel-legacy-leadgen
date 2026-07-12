# ZILLOW PREMIER AGENT: ROI & TRACKING STRATEGY

## OVERVIEW
Agent 5C oversees the Zillow Premier Agent (ZPA) spend. Because Zillow leads are typically expensive and highly competitive, our strategy focuses on speed-to-lead and strict ROI tracking to ensure profitability.

## THE ZILLOW REALITY
- Zillow leads are generally buyers, often calling about specific listings.
- They are calling multiple agents simultaneously.
- If we do not answer the phone live, the lead is lost to the next agent in the Zillow rotation.

## SPEED-TO-LEAD PROTOCOL
1. **Live Connection Setup:** Zillow's Concierge service will call the designated routing number.
2. **Routing:** The call routes simultaneously to Hank, Harry, and Don (Round Robin / Blast). The first to answer claims the lead.
3. **If Missed:** The CRM (Follow Up Boss) instantly ingests the lead via API and immediately fires an automated text (Agent 7B script):
   *"Hi {Name}, I saw you just inquired about {Address} on Zillow. I'm checking the showing schedule now—are you free to see it this afternoon?"*

## ROI TRACKING METHODOLOGY

To ensure our ZPA spend is profitable, we must track the entire lifecycle from click to commission.

### 1. Tagging & Source Attribution
- All leads arriving via the Zillow API must be strictly tagged as `Source: Zillow Premier`.
- No agent is permitted to manually change this source tag.

### 2. The 4-Tier Conversion Funnel
Agent 5D (Campaign Analyst) monitors the following metrics monthly:
- **Tier 1 (Lead Volume):** Total leads received vs. Monthly Spend (Cost Per Lead).
- **Tier 2 (Connection Rate):** Percentage of Zillow leads successfully contacted within 5 minutes. (Target: >85%).
- **Tier 3 (Appointment Rate):** Percentage of contacted leads who agree to a showing or buyer consultation. (Target: >15%).
- **Tier 4 (Closing ROI):** Total Gross Commission Income (GCI) generated from Zillow leads divided by total Zillow ad spend. (Target ROI: 4x-6x minimum).

### 3. Review Cultivation (The Flywheel)
Zillow heavily favors agents with recent, high-rated reviews in their ad rotation.
- Agent 4C (Review Generation) is responsible for ensuring *every* closed transaction (regardless of lead source) results in a Zillow review request.
- A higher review count increases our "Share of Voice" in targeted SE Michigan zip codes, effectively lowering our true CPL over time.
