# VIDEO AUTOMATION BLUEPRINT

## OVERVIEW
To meet the aggressive daily posting cadence across TikTok, Reels, and YouTube Shorts (managed by Agent 1D and Agent 2), we will deploy an automated rendering pipeline. This removes the bottleneck of manual video editing for standard listing content and market updates.

## STACK & TOOLS
- **Remotion (React-based Video Creation):** For creating highly customizable, data-driven templates (e.g., Market Update graphics, Just Listed overlays).
- **FFmpeg:** For lightweight stitching of property photos into pan-and-zoom carousels with underlying audio tracks.
- **Node.js Scripting:** To orchestrate fetching data from the MLS/CRM, inserting it into the Remotion templates, and triggering the render.

## PIPELINE ARCHITECTURE

### 1. The "Just Listed" Pipeline
1. **Trigger:** Webhook received from MLS/CRM when a new property is marked "Active".
2. **Data Extraction:** Script pulls the top 5 high-res images, price, address, and key features.
3. **Asset Generation:**
   - FFmpeg scales and crops images to 9:16 (for Shorts/Reels/TikTok).
   - FFmpeg applies a slow "Ken Burns" zoom effect to each image.
4. **Overlay Integration:** Remotion overlays the "Just Listed" banner, text animations for key features, and brand watermark.
5. **Audio Muxing:** A pre-selected, copyright-free trending audio track is layered beneath.
6. **Output:** The final `.mp4` is pushed to a cloud storage bucket, triggering a notification to Agent 2 for review and scheduling.

### 2. The "Market Update" Pipeline
1. **Trigger:** Scheduled cron job on the 1st of every month.
2. **Data Extraction:** Pulls aggregated market stats for Macomb/Oakland counties (Inventory, Avg Price, DOM) from the data warehouse.
3. **Template Rendering:** Remotion injects this data into an animated infographic template.
4. **Output:** The final `.mp4` is exported and routed to Agent 2.

## IMPLEMENTATION TASKS (Upcoming)
- [ ] Initialize Remotion project in a new `/video-engine` directory.
- [ ] Design the base React component for the "Just Listed" vertical template.
- [ ] Write the Node wrapper to fetch MLS data and trigger `npx remotion render`.
- [ ] Test FFmpeg crossfade transitions on sample real estate imagery.
