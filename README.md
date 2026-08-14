# 💬 Nexus WhatsApp AI CRM & Automation Hub

<div align="center">

  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/AI_Automation-818CF8?style=for-the-badge&logo=openai&logoColor=white" alt="AI Automation" />
  <img src="https://img.shields.io/badge/WhatsApp_API-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp API" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="License" />

  <p align="center">
    A full-stack WhatsApp Customer Relationship Management (CRM) and AI Automation platform featuring automated lead routing, context-aware AI Copilot replies, deal pipeline tracking, and targeted campaign broadcasting.
  </p>

</div>

---

## 🌟 Key Features

- 💬 **Multi-Channel WhatsApp Inbox:** Real-time conversation manager supporting customer inquiries, automated bot responses, and human agent replies.
- 🤖 **AI Copilot & Smart Reply Generator:** 1-click context-aware AI replies generated dynamically based on customer conversation history (Quotes, Call scheduling, Technical breakdowns).
- ⚡ **AI Auto-Pilot Toggle:** Automated lead qualification and FAQ handling with custom response latency.
- 📊 **CRM Deal Pipeline & Contact Intel:** Track lead status (`Lead`, `Qualified`, `In Progress`, `Closed`), estimated deal values, custom tags (`#WebDev`, `#FullStack`, `#Enterprise`), and private notes.
- 📢 **Automated Campaign Broadcaster:** Schedule and dispatch automated WhatsApp outreach campaigns targeted by audience tags.
- 📈 **Real-Time Analytics Bar:** Instant pipeline valuation, AI resolution rate, and response time metrics.

---

## 🛠️ Architecture Overview

```text
┌─────────────────────────────────────────────────────────────┐
│                 Client Frontend (Dashboard)                 │
│  • 3-Column WhatsApp Web UI (Chats, Feed, CRM Intel)        │
│  • Reactive AI Copilot Assistant & 1-Click Insert           │
└──────────────────────────────┬──────────────────────────────┘
                               │ HTTP REST API / JSON
┌──────────────────────────────▼──────────────────────────────┐
│                  Server (Node.js & Express)                 │
│  • Conversation Router & Message Dispatcher                 │
│  • AI Copilot Intent Engine (/api/ai/suggest)               │
│  • Automated Campaign Broadcaster (/api/broadcasts)         │
│  • CRM Contact & Pipeline Store (/api/contacts)             │
└─────────────────────────────────────────────────────────────┘
```

---

## 📡 REST API Documentation

| Method | Endpoint | Description | Payload / Query | Status Code |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/api/conversations` | Retrieve conversations list with stage/search filters | `?stage=Qualified&search=alex` | `200 OK` |
| **GET** | `/api/conversations/:id` | Fetch full chat history for a contact | None | `200 OK` |
| **POST** | `/api/conversations/:id/messages` | Send message (Agent or Bot) | `{ "text": "Hello!" }` | `201 Created` |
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
│   ├── index.html     # 3-column CRM dashboard & chat interface
│   ├── style.css      # WhatsApp dark theme & Copilot tray styles
│   └── app.js         # Reactive UI controller & API integration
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

### 2. Install dependencies:
```bash
npm install
```

### 3. Start the application:
```bash
npm start
```

### 4. Open in browser:
Open 👉 `http://localhost:3002` in your web browser.

---

## 📬 Author & Connect

- **Developer:** Mohd Rashid Ansari
- **Role:** Full Stack & AI Automation Developer
- **Email:** [rashidhassan0018@gmail.com](mailto:rashidhassan0018@gmail.com)
- **GitHub:** [@rashidhassan0018-blip](https://github.com/rashidhassan0018-blip)
- **LinkedIn:** [linkedin.com/in/rashid-hassan-173596429](https://www.linkedin.com/in/rashid-hassan-173596429/)
- **Live Portfolio:** [https://rashidhassan0018-blip.github.io/wordpress-frontend-portfolio/](https://rashidhassan0018-blip.github.io/wordpress-frontend-portfolio/)
