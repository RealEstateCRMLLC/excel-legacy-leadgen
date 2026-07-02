# CRM API & INTEGRATION GUIDE

## OVERVIEW
To enable Agent 3 (Lead Generator) and Agent 7 (Outreach & Drip), we must seamlessly route all inbound leads into our central CRM and automatically apply the correct tags and action plans.

## SUPPORTED CRMs
Our primary architecture is designed to integrate with **Follow Up Boss (FUB)**, but the webhook structure is adaptable for Lofty (Chime), KVCore, or Sierra Interactive.

## 1. INBOUND LEAD INGESTION (API SETUP)

### Facebook/Instagram Lead Ads
- **Tool:** Zapier or native FUB integration.
- **Trigger:** New Lead in Facebook Lead Ads.
- **Action:** Create/Update Contact in CRM.
- **Required Mapping:**
  - Full Name -> `name`
  - Email -> `email`
  - Phone -> `phone`
  - Lead Source -> `FB Lead Ad`
  - Tags to Apply -> `Buyer_Lead_Paid`, `Needs_FollowUp`
- **Automation Trigger:** Assign to Agent Round Robin, apply "New Buyer Paid" Action Plan.

### Free Home Valuation Landing Page
- **Tool:** Custom Webhook (via Node.js/Vercel) or Zapier.
- **Data Payload:**
  ```json
  {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "address": "123 Main St, Macomb, MI",
    "source": "Website_Home_Valuation"
  }
  ```
- **Tags to Apply:** `Seller_Lead_TopFunnel`
- **Automation Trigger:** Immediately trigger the "Seller Lead Drip Campaign" (see `content/email-drip-seller.md`).

## 2. OUTBOUND LIST INGESTION (FSBO & EXPIRED)

To feed the outreach scripts in `scripts/seller-outreach-scripts.md`, we need daily automated ingestion of FSBO and Expired listings.

### Data Providers
- **Vulcan7 / RedX:** Primary sources for phone numbers and listing data.
- **Integration Method:** Daily morning API pull or automated CSV SFTP drop.

### Processing Rules
1. **Deduplication:** Before creating a new contact, query the CRM by phone number and address to prevent duplicate outreach.
2. **Tagging:**
   - FSBO Leads: Tag as `Outbound_FSBO`.
   - Expired Leads: Tag as `Outbound_Expired`.
3. **Routing:**
   - Push immediately to the integrated dialer system.
   - Alert the designated calling agent (Hank or Harry) via Slack/SMS that the daily list is loaded.

## 3. EVENT-DRIVEN WEBHOOKS (For Agent Feedback Loop)
To allow the AI agents to analyze performance, configure outbound webhooks from the CRM back to our analytics server:
- **Event:** `stage_changed` (e.g., Lead moved from "Attempting Contact" to "Appointment Set").
- **Event:** `communication_logged` (e.g., A call was made or text received).
*(These webhooks will eventually feed the AI Master Orchestrator to optimize lead scoring).*
