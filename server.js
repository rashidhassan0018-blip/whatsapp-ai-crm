const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Database Simulation (In-Memory CRM Store)
let conversations = [
  {
    id: "conv-1",
    contact: {
      id: "cont-1",
      name: "Alexander Wright",
      phone: "+1 (555) 349-2810",
      company: "Apex Tech Labs",
      email: "alexander@apextech.io",
      stage: "Qualified", // Lead, Qualified, In Progress, Closed
      dealValue: 4800,
      tags: ["#WebDev", "#FullStack", "#Enterprise"],
      notes: "Looking for a custom MERN stack customer portal with secure API integrations.",
      avatarColor: "#38bdf8"
    },
    unread: 1,
    aiAutoPilot: true,
    lastActivity: "2 mins ago",
    messages: [
      {
        id: "msg-101",
        sender: "customer",
        text: "Hi Rashid! I saw your portfolio. We need a modern React + Node.js portal for our client dashboard. Are you available for a 4-week project?",
        time: "10:30 AM",
        status: "read"
      },
      {
        id: "msg-102",
        sender: "ai_bot",
        text: "Hello Alexander! Thank you for reaching out to Mohd Rashid Ansari. Yes, Rashid is currently available for high-impact Full Stack projects. Could you share a quick overview of your technical requirements and timeline?",
        time: "10:31 AM",
        status: "delivered"
      },
      {
        id: "msg-103",
        sender: "customer",
        text: "We need user authentication (JWT), MongoDB data modeling, and clean responsive dashboard views. Our budget is around $4,500 - $5,000.",
        time: "10:34 AM",
        status: "read"
      }
    ]
  },
  {
    id: "conv-2",
    contact: {
      id: "cont-2",
      name: "Sophia Martinez",
      phone: "+44 20 7946 0912",
      company: "Luxe Retailers UK",
      email: "sophia@luxeretail.co.uk",
      stage: "In Progress",
      dealValue: 3200,
      tags: ["#ECommerce", "#WordPress", "#WooCommerce"],
      notes: "Migrating from Shopify to custom WordPress/Elementor Pro with custom checkout.",
      avatarColor: "#818cf8"
    },
    unread: 0,
    aiAutoPilot: false,
    lastActivity: "15 mins ago",
    messages: [
      {
        id: "msg-201",
        sender: "customer",
        text: "Hello! We loved the Velocity Luxe demo. Can we integrate dynamic discount codes and a slide-out cart drawer into our WooCommerce site?",
        time: "09:15 AM",
        status: "read"
      },
      {
        id: "msg-202",
        sender: "agent",
        text: "Hi Sophia! Absolutely. I build custom WooCommerce solutions with custom AJAX slide-out carts, promo validation, and mobile layout optimization.",
        time: "09:20 AM",
        status: "read"
      },
      {
        id: "msg-203",
        sender: "customer",
        text: "That sounds perfect! Let's schedule a call to review the Figma design assets.",
        time: "09:45 AM",
        status: "read"
      }
    ]
  },
  {
    id: "conv-3",
    contact: {
      id: "cont-3",
      name: "Marcus Vance",
      phone: "+1 (415) 890-4421",
      company: "Vance Logistics Global",
      email: "m.vance@vancelogistics.com",
      stage: "Lead",
      dealValue: 6500,
      tags: ["#AIAutomation", "#Backend", "#PostgreSQL"],
      notes: "Inquired through WhatsApp automated campaign for API and workflow automation.",
      avatarColor: "#34d399"
    },
    unread: 2,
    aiAutoPilot: true,
    lastActivity: "1 hour ago",
    messages: [
      {
        id: "msg-301",
        sender: "customer",
        text: "Hi there! Do you build automated AI bots and CRM automation webhooks for WhatsApp Business API?",
        time: "08:10 AM",
        status: "read"
      },
      {
        id: "msg-302",
        sender: "ai_bot",
        text: "Hello Marcus! Yes, we build production-ready WhatsApp CRM tools, automated lead routing, and custom Node.js webhook engines with AI integration.",
        time: "08:11 AM",
        status: "delivered"
      },
      {
        id: "msg-303",
        sender: "customer",
        text: "Can we connect our warehouse inventory system to send automated dispatch alerts?",
        time: "08:45 AM",
        status: "read"
      }
    ]
  }
];

let broadcasts = [
  {
    id: "bc-1",
    title: "Q3 AI Automation & Web Development Services Promo",
    targetTag: "#WebDev",
    recipientsCount: 48,
    deliveredCount: 48,
    status: "Completed",
    sentAt: "2026-08-10"
  }
];

// ==========================================
// REST API Endpoints
// ==========================================

// 1. GET /api/conversations
app.get('/api/conversations', (req, res) => {
  const { stage, search } = req.query;
  let results = [...conversations];

  if (stage && stage !== 'all') {
    results = results.filter(c => c.contact.stage.toLowerCase() === stage.toLowerCase());
  }

  if (search) {
    const q = search.toLowerCase();
    results = results.filter(c => 
      c.contact.name.toLowerCase().includes(q) ||
      c.contact.company.toLowerCase().includes(q) ||
      c.contact.phone.includes(q) ||
      c.contact.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  res.status(200).json({
    success: true,
    count: results.length,
    data: results
  });
});

// 2. GET /api/conversations/:id
app.get('/api/conversations/:id', (req, res) => {
  const conv = conversations.find(c => c.id === req.params.id);
  if (!conv) {
    return res.status(404).json({ success: false, error: "Conversation not found" });
  }
  conv.unread = 0; // Mark as read
  res.status(200).json({ success: true, data: conv });
});

// 3. POST /api/conversations/:id/messages
app.post('/api/conversations/:id/messages', (req, res) => {
  const { text, sender = "agent" } = req.body;
  const conv = conversations.find(c => c.id === req.params.id);

  if (!conv) {
    return res.status(404).json({ success: false, error: "Conversation not found" });
  }

  if (!text || text.trim() === '') {
    return res.status(400).json({ success: false, error: "Message text is required" });
  }

  const newMsg = {
    id: `msg-${Date.now()}`,
    sender,
    text: text.trim(),
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    status: "sent"
  };

  conv.messages.push(newMsg);
  conv.lastActivity = "Just now";

  res.status(201).json({
    success: true,
    data: newMsg
  });
});

// 4. POST /api/ai/suggest - AI Reply Generator & Copilot
app.post('/api/ai/suggest', (req, res) => {
  const { conversationId, intent = "general" } = req.body;
  const conv = conversations.find(c => c.id === conversationId);

  if (!conv) {
    return res.status(404).json({ success: false, error: "Conversation not found" });
  }

  const lastCustomerMsg = [...conv.messages].reverse().find(m => m.sender === "customer")?.text || "";

  let suggestion = "";
  if (intent === "quote") {
    suggestion = `Hi ${conv.contact.name.split(' ')[0]}, based on your requirements, we can deliver this within 3–4 weeks with high-performance standards for $${conv.contact.dealValue.toLocaleString()}. I'd love to share a formal proposal!`;
  } else if (intent === "call") {
    suggestion = `I'd love to discuss the technical architecture in detail. Are you available for a brief 15-minute Google Meet or Zoom call tomorrow afternoon?`;
  } else if (intent === "technical") {
    suggestion = `For this architecture, we will build a modular REST API using Node.js & Express, with JWT authentication, MongoDB schemas, and an ultra-fast React/HTML5 responsive UI.`;
  } else {
    suggestion = `Hi ${conv.contact.name.split(' ')[0]}, thanks for the details! I have extensive experience building scalable Full Stack and automation systems. Let's move this forward.`;
  }

  res.status(200).json({
    success: true,
    intent,
    suggestion,
    basedOn: lastCustomerMsg
  });
});

// 5. PUT /api/contacts/:id - Update Contact details & CRM pipeline stage
app.put('/api/contacts/:id', (req, res) => {
  const { stage, dealValue, notes, tags } = req.body;
  const conv = conversations.find(c => c.contact.id === req.params.id);

  if (!conv) {
    return res.status(404).json({ success: false, error: "Contact not found" });
  }

  if (stage) conv.contact.stage = stage;
  if (dealValue !== undefined) conv.contact.dealValue = parseFloat(dealValue) || 0;
  if (notes !== undefined) conv.contact.notes = notes;
  if (tags) conv.contact.tags = tags;

  res.status(200).json({
    success: true,
    message: "Contact updated successfully",
    data: conv.contact
  });
});

// 6. POST /api/broadcasts - Trigger automated WhatsApp campaign
app.post('/api/broadcasts', (req, res) => {
  const { title, targetTag, messageTemplate } = req.body;

  if (!title || !messageTemplate) {
    return res.status(400).json({ success: false, error: "Title and template are required" });
  }

  const matchingContacts = conversations.filter(c => 
    !targetTag || targetTag === 'all' || c.contact.tags.includes(targetTag)
  );

  const newBroadcast = {
    id: `bc-${Date.now().toString().slice(-4)}`,
    title,
    targetTag: targetTag || 'All Leads',
    recipientsCount: matchingContacts.length,
    deliveredCount: matchingContacts.length,
    status: "Completed",
    sentAt: new Date().toISOString().split('T')[0]
  };

  broadcasts.unshift(newBroadcast);

  res.status(201).json({
    success: true,
    message: `Automated campaign dispatched to ${matchingContacts.length} targeted WhatsApp contacts.`,
    data: newBroadcast
  });
});

// 7. GET /api/analytics
app.get('/api/analytics', (req, res) => {
  const totalLeads = conversations.length;
  const pipelineValue = conversations.reduce((sum, c) => sum + (c.contact.dealValue || 0), 0);
  const activeAutopilot = conversations.filter(c => c.aiAutoPilot).length;

  res.status(200).json({
    success: true,
    data: {
      totalLeads,
      pipelineValue,
      activeAutopilot,
      aiResolutionRate: "89.4%",
      avgResponseTime: "18s",
      totalBroadcasts: broadcasts.length
    }
  });
});

// Catch-all route
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start Server
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`📱 WhatsApp AI CRM running at http://localhost:${PORT}`);
  });
}

module.exports = app;
