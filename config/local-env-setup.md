# LOCAL ENVIRONMENT SETUP (FOR AI AGENTS)

## OVERVIEW
Before deploying AI-generated content (Agent 1) or automated video scripts to production, they must be tested locally. This guide outlines the required local environment for simulating the Orchestrator.

## PREREQUISITES
1. **Node.js (v18+)**: Required for running the Remotion video rendering pipeline.
2. **Python (3.10+)**: Required for running data-scraping subagents (e.g., Agent 3E: Probate Lead Scraper).
3. **FFmpeg**: Must be installed globally for video processing.

## ENVIRONMENT VARIABLES (.env)
Create a `.env` file in the root directory. **DO NOT COMMIT THIS FILE.**
```env
# AI Providers
OPENAI_API_KEY="sk-..."
ANTHROPIC_API_KEY="sk-ant-..."

# CRM Integration
FUB_API_KEY="..."

# Social Media APIs (For Agent 2 Sandbox Testing)
BUFFER_ACCESS_TOKEN="..."
```

## TESTING THE VIDEO PIPELINE LOCALLY
1. Navigate to the `video-engine` directory (once created).
2. Run `npm install`.
3. Run `npx remotion preview` to open the local browser and visually inspect the "Just Listed" and "Market Update" templates.

## TESTING AI PROMPTS
We use a lightweight Python script (`tests/prompt_tester.py` - to be created) to ping the OpenAI/Anthropic APIs with the agent instructions located in `AGENT-ARCHITECTURE.md` to verify the JSON/Markdown outputs before they are routed to the CRM or social platforms.
