# 💬 Nexus WhatsApp AI CRM & Automation Hub v2.0

<div align="center">

  <img src="https://img.shields.io/badge/Version-2.0_Pro-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="Version 2.0" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/AI_Automation-818CF8?style=for-the-badge&logo=openai&logoColor=white" alt="AI Automation" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="License" />

  <p align="center">
    An enterprise-ready WhatsApp Customer Relationship Management (CRM) and AI Automation platform featuring interactive voice note transcription, AI Copilot smart replies, workflow webhooks, deal pipelines, and automated campaign broadcasting.
  </p>

</div>

---

## 🌟 v2.0 Pro Features

- 🎙️ **Interactive Voice Note Player & AI Transcription:** Audio waveform player for incoming WhatsApp voice messages with automated text transcription and executive summary.
- ⚡ **AI Automation Workflows & Webhooks:** Configurable triggers for automated lead qualification, proposal generation, and WhatsApp dispatch webhooks.
- 🤖 **AI Copilot & Smart Reply Engine:** 1-click context-aware AI replies generated dynamically based on customer requirements (*Quote Proposals, Schedule Calls, Technical Architecture Breakdowns, Voice Note replies*).
- 📎 **Document & Proposal Attachment Dispatcher:** Send verified PDF technical proposals, Figma UI mockups, and commercial quotations directly into customer chat threads.
- 🎯 **Sentiment & Intent Badges:** Real-time customer intent classification (`🔥 High Intent`, `🤝 Ready to Buy`, `⚡ Urgent Inquiry`).
- 📊 **CRM Deal Pipeline & Contact Intel:** Track lead status (`Lead`, `Qualified`, `In Progress`, `Closed`), estimated deal values, custom tags (`#WebDev`, `#FullStack`, `#Enterprise`), and private notes.
- 📢 **Automated Campaign Broadcaster:** Schedule and send automated WhatsApp campaigns targeted by audience tags.

---

## 🛠️ Architecture Overview

```text
┌─────────────────────────────────────────────────────────────────┐
│                 Client Frontend (Dashboard v2.0)                │
│  • 3-Column WhatsApp Web UI (Chats, Feed, CRM Intel)            │
│  • Interactive Voice Waveform Player & Transcriptions           │
│  • AI Copilot Assistant, Workflows Modal & Document Attachments │
└────────────────────────────────┬────────────────────────────────┘
                                 │ HTTP REST API / JSON
┌────────────────────────────────▼────────────────────────────────┐
│                  Server (Node.js & Express)                     │
│  • Conversation Router & Voice Note Transcriber Engine          │
│  • AI Copilot Intent Engine (/api/ai/suggest)                   │
│  • Automated Campaign Broadcaster (/api/broadcasts)             │
│  • CRM Contact & Pipeline Store (/api/contacts)                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📡 REST API Documentation

| Method | Endpoint | Description | Payload / Query | Status Code |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/api/conversations` | Retrieve conversations list with stage/search filters | `?stage=Qualified&search=alex` | `200 OK` |
| **GET** | `/api/conversations/:id` | Fetch full chat history & voice notes | None | `200 OK` |
| **POST** | `/api/conversations/:id/messages` | Send message (Agent, Bot, or Document) | `{ "text": "Hello!", "type": "document" }` | `201 Created` |
| **POST** | `/api/ai/suggest` | Generate intelligent AI reply suggestion | `{ "conversationId", "intent" }` | `200 OK` |
| **PUT** | `/api/contacts/:id` | Update deal value, pipeline stage, notes, tags | `{ "stage", "dealValue", "notes" }` | `200 OK` |
| **POST** | `/api/broadcasts` | Trigger automated WhatsApp campaign | `{ "title", "targetTag", "messageTemplate" }` | `201 Created` |
| **GET** | `/api/analytics` | Get CRM & AI automation performance metrics | None | `200 OK` |

---

## 📂 Project Structure

```text
whatsapp-ai-crm/
├── server.js          # Express server, REST API routes & AI engine
├── package.json       # Dependencies and npm start scripts
├── public/            # Client-side web application
│   ├── index.html     # 3-column CRM dashboard & voice notes UI
│   ├── style.css      # WhatsApp dark theme, waveforms & Copilot styles
│   └── app.js         # Reactive UI controller, voice & workflow engine
├── .gitignore         # Git ignore rules
└── README.md          # Comprehensive documentation
```

---

## 🚀 Quick Start Guide

### 1. Clone the repository:
```bash
git clone git@github.com:rashidhassan0018-blip/whatsapp-ai-crm.git
cd whatsapp-ai-crm
```

### 2. Run locally:
Open `public/index.html` in your web browser or start a static server:
```bash
open public/index.html
```

---

## 📬 Author & Connect

- **Developer:** Mohd Rashid Ansari
- **Role:** Full Stack & AI Automation Developer
- **Email:** [rashidhassan0018@gmail.com](mailto:rashidhassan0018@gmail.com)
- **GitHub:** [@rashidhassan0018-blip](https://github.com/rashidhassan0018-blip)
- **LinkedIn:** [linkedin.com/in/rashid-hassan-173596429](https://www.linkedin.com/in/rashid-hassan-173596429/)
- **Live Portfolio:** [https://rashidhassan0018-blip.github.io/wordpress-frontend-portfolio/](https://rashidhassan0018-blip.github.io/wordpress-frontend-portfolio/)
