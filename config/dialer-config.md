# AUTOMATED DIALER CONFIGURATION

## OVERVIEW
To maximize Agent 3's outbound efficiency, we use an automated dialer (e.g., Mojo Dialer or Vulcan7's native dialer). This config outlines how to load the scripts from `scripts/seller-outreach-scripts.md` into the dialer interface dynamically.

## CAMPAIGN 1: FSBO OUTREACH
- **Source List:** `Outbound_FSBO` tag in CRM.
- **Dialing Mode:** Single-line preview dial.
- **Script Injection:**
  ```text
  [Dynamic Script Block - FSBO]
  Hi, is this {Lead.FirstName}?
  Great! My name is {Agent.FirstName} with The Excel Legacy Realty Group. I noticed your home at {Lead.Address} is for sale by owner...
  [Refer to scripts/seller-outreach-scripts.md for full text]
  ```
- **Voicemail Drop:** Pre-recorded audio file: `fsbo_voicemail_drop_v1.mp3`.
- **Call Dispositions & Automations:**
  - `Appointment Set` -> Move to "Warm Seller" stage, alert Broker.
  - `Not Interested` -> Add to 6-month nurture drip.
  - `Wrong Number` -> Flag for skip tracing.

## CAMPAIGN 2: EXPIRED LISTINGS
- **Source List:** `Outbound_Expired` tag in CRM.
- **Dialing Mode:** Multi-line power dial (morning blocks only).
- **Script Injection:**
  ```text
  [Dynamic Script Block - Expired]
  Hi, is this {Lead.FirstName}?
  Hi {Lead.FirstName}, my name is {Agent.FirstName} with The Excel Legacy Realty Group. I noticed your home at {Lead.Address} was on the market recently but didn't sell...
  [Refer to scripts/seller-outreach-scripts.md for full text]
  ```
- **Voicemail Drop:** Pre-recorded audio file: `expired_voicemail_drop_v2.mp3`.
- **Call Dispositions & Automations:**
  - `Meeting Booked` -> Tag `Expired_Appt`, send pre-listing packet via email.
  - `Listed with another agent` -> Archive lead.
