# AI Customer Support Pipeline — Band of Agents Hackathon

## What it does
A 4-agent customer support system where agents collaborate through Band to classify, resolve, format, and escalate responses to user queries automatically.

## Live Demo
- **Backend API:** https://arifhusnain-ai-support-pipeline.hf.space
- **API Docs:** https://arifhusnain-ai-support-pipeline.hf.space/docs

## Agent Pipeline

User Query
    ↓
[Agent 1] Classifier  →  Identifies category (billing/technical/account/general) + priority
    ↓
[Agent 2] Resolver    →  Finds the answer using knowledge base + Groq LLaMA
    ↓
[Agent 3] Responder   →  Formats a warm, professional reply
    ↓
[Agent 4] Escalation  →  Decides if human escalation is needed
    ↓
Answer shown to user

## How Band is Used

Each agent posts structured context to a Band chat room at every step. The next agent reads from that room — Band IS the communication layer between agents, not just a wrapper.

| Agent | Band Usage |
|-------|-----------|
| Classifier | Creates Band room, posts category + priority |
| Resolver | Reads context from Band, posts raw answer |
| Responder | Reads answer from Band, posts formatted reply |
| Escalation | Reads full context, posts escalation decision |

## Tech Stack

- **Band SDK** — agent coordination and communication
- **FastAPI** — backend API
- **Groq LLaMA 3.1** — AI model (free tier)
- **HTML/CSS/JS** — frontend chat UI
- **HuggingFace Spaces** — backend deployment

## How to Run Locally

1. Clone this repo
2. Create `.env` in backend folder:

GROQ_API_KEY=your_groq_key
BAND_API_KEY=your_band_key
BAND_AGENT_ID=your_agent_id

Install dependencies:

cd backend
pip install -r requirements.txt

Start backend:

uvicorn main:app --reload

Open frontend/index.html in browser

Hackathon Requirements Met
RequirementHow we meet it3+ agents4 agents: Classifier, Resolver, Responder, EscalationAgents communicate through BandEach agent posts/reads structured context via Band roomNot just a thin wrapperBand is the actual handoff layer between each agent stepEnterprise use caseCustomer support is Track 1 use caseWorking demoLive chat UI with real-time agent pipeline
Track
Track 1: Internal Enterprise Workflows — Customer Support Automation
Developer
Husnain Arif — Solo submission
Then commit and you're done with README!