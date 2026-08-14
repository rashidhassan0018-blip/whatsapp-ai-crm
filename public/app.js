// ==========================================
// Nexus WhatsApp AI CRM - Client Controller
// ==========================================

const defaultConversations = [
  {
    id: "conv-1",
    contact: {
      id: "cont-1",
      name: "Alexander Wright",
      phone: "+1 (555) 349-2810",
      company: "Apex Tech Labs",
      email: "alexander@apextech.io",
      stage: "Qualified",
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

let conversationsData = JSON.parse(localStorage.getItem('nexus_wa_crm') || JSON.stringify(defaultConversations));
let activeConvId = "conv-1";
let activeStageFilter = "all";
let activeSearchQuery = "";
let currentSuggestion = "";

// DOM Elements
const convList = document.getElementById('convList');
const convSearch = document.getElementById('convSearch');
const stageFilters = document.querySelectorAll('.filter-tab');

// Chat Elements
const chatHeader = document.getElementById('chatHeader');
const activeAvatar = document.getElementById('activeAvatar');
const activeName = document.getElementById('activeName');
const activeCompany = document.getElementById('activeCompany');
const activePhone = document.getElementById('activePhone');
const messagesFeed = document.getElementById('messagesFeed');
const sendMessageForm = document.getElementById('sendMessageForm');
const messageInput = document.getElementById('messageInput');

// AI Copilot Elements
const intentButtons = document.querySelectorAll('.btn-intent');
const suggestionText = document.getElementById('suggestionText');
const btnInsertSuggestion = document.getElementById('btnInsertSuggestion');
const aiAutopilotToggle = document.getElementById('aiAutopilotToggle');

// Right Drawer Elements
const intelDealVal = document.getElementById('intelDealVal');
const leadStageSelect = document.getElementById('leadStageSelect');
const intelCompany = document.getElementById('intelCompany');
const intelEmail = document.getElementById('intelEmail');
const intelPhone = document.getElementById('intelPhone');
const intelTags = document.getElementById('intelTags');
const intelNotes = document.getElementById('intelNotes');
const btnSaveNotes = document.getElementById('btnSaveNotes');
const saveStatus = document.getElementById('saveStatus');

// Broadcast Modal Elements
const broadcastModal = document.getElementById('broadcastModal');
const openBroadcastBtn = document.getElementById('openBroadcastBtn');
const closeBroadcastBtn = document.getElementById('closeBroadcastBtn');
const cancelBroadcastBtn = document.getElementById('cancelBroadcastBtn');
const broadcastForm = document.getElementById('broadcastForm');

// Top Metrics
const metricPipelineVal = document.getElementById('metricPipelineVal');

// ==========================================
// API Interaction & Fetch
// ==========================================

// Fetch tasks / conversations
async function loadConversations() {
  try {
    const params = new URLSearchParams();
    if (activeStageFilter !== 'all') params.append('stage', activeStageFilter);
    if (activeSearchQuery) params.append('search', activeSearchQuery);

    const res = await fetch(`/api/conversations?${params.toString()}`);
    const result = await res.json();

    if (result.success) {
      conversationsData = result.data;
    }
  } catch (err) {
    // Client-side filtering fallback
    let filtered = [...defaultConversations];
    if (activeStageFilter !== 'all') {
      filtered = filtered.filter(c => c.contact.stage.toLowerCase() === activeStageFilter.toLowerCase());
    }
    if (activeSearchQuery) {
      const q = activeSearchQuery.toLowerCase();
      filtered = filtered.filter(c => 
        c.contact.name.toLowerCase().includes(q) ||
        c.contact.company.toLowerCase().includes(q) ||
        c.contact.phone.includes(q) ||
        c.contact.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    conversationsData = filtered;
  }

  renderConversationsList();
  if (conversationsData.length > 0) {
    const activeExists = conversationsData.some(c => c.id === activeConvId);
    if (!activeExists) activeConvId = conversationsData[0].id;
    loadActiveChat();
  }
}

async function loadActiveChat() {
  try {
    const res = await fetch(`/api/conversations/${activeConvId}`);
    const result = await res.json();
    if (result.success) {
      const conv = result.data;
      renderChatMessages(conv);
      renderIntelDrawer(conv.contact);
      return;
    }
  } catch (err) {
    // Fallback to local state
  }

  const conv = conversationsData.find(c => c.id === activeConvId);
  if (conv) {
    conv.unread = 0;
    renderChatMessages(conv);
    renderIntelDrawer(conv.contact);
  }
}

async function loadAnalytics() {
  try {
    const res = await fetch('/api/analytics');
    const result = await res.json();
    if (result.success) {
      metricPipelineVal.textContent = `$${result.data.pipelineValue.toLocaleString()}`;
      return;
    }
  } catch (err) {}

  const totalVal = conversationsData.reduce((sum, c) => sum + (c.contact.dealValue || 0), 0);
  metricPipelineVal.textContent = `$${totalVal.toLocaleString()}`;
}

// ==========================================
// Render Views
// ==========================================

function renderConversationsList() {
  if (conversationsData.length === 0) {
    convList.innerHTML = `
      <div style="padding: 2rem 1rem; text-align: center; color: var(--text-faint); font-size: 0.82rem;">
        No conversations found for this filter.
      </div>
    `;
    return;
  }

  convList.innerHTML = conversationsData.map(conv => {
    const lastMsg = conv.messages[conv.messages.length - 1]?.text || "No messages";
    const initials = conv.contact.name.split(' ').map(n => n[0]).join('').slice(0, 2);
    const stageClass = conv.contact.stage.toLowerCase().replace(' ', '-');

    return `
      <div class="conv-item ${conv.id === activeConvId ? 'active' : ''}" onclick="selectConversation('${conv.id}')">
        <div class="conv-avatar" style="background: ${conv.contact.avatarColor || '#38bdf8'};">
          ${initials}
        </div>
        <div class="conv-meta">
          <div class="conv-top">
            <span class="conv-name">${conv.contact.name}</span>
            <span class="conv-time">${conv.lastActivity}</span>
          </div>
          <span class="conv-snippet">${escapeHTML(lastMsg)}</span>
          <div class="conv-badge-row">
            <span class="badge-stage ${stageClass}">${conv.contact.stage}</span>
            ${conv.unread > 0 ? `<span class="unread-dot">${conv.unread}</span>` : ''}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function selectConversation(convId) {
  activeConvId = convId;
  renderConversationsList();
  loadActiveChat();
  resetCopilotSuggestion();
}

function renderChatMessages(conv) {
  const initials = conv.contact.name.split(' ').map(n => n[0]).join('').slice(0, 2);
  activeAvatar.textContent = initials;
  activeAvatar.style.background = conv.contact.avatarColor || '#38bdf8';
  activeName.textContent = conv.contact.name;
  activeCompany.textContent = conv.contact.company;
  activePhone.textContent = conv.contact.phone;
  aiAutopilotToggle.checked = conv.aiAutoPilot;

  messagesFeed.innerHTML = conv.messages.map(msg => {
    let bubbleClass = "message-bubble";
    let badgeHtml = "";

    if (msg.sender === "customer") {
      bubbleClass += " customer";
    } else if (msg.sender === "ai_bot") {
      bubbleClass += " ai_bot";
      badgeHtml = `<span class="ai-bubble-badge">🤖 AI Auto-Pilot</span>`;
    } else {
      bubbleClass += " agent";
    }

    return `
      <div class="${bubbleClass}">
        ${badgeHtml}
        <div>${escapeHTML(msg.text)}</div>
        <span class="bubble-time">${msg.time} ${msg.sender !== 'customer' ? '✓✓' : ''}</span>
      </div>
    `;
  }).join('');

  // Scroll to bottom
  messagesFeed.scrollTop = messagesFeed.scrollHeight;
}

function renderIntelDrawer(contact) {
  intelDealVal.textContent = `$${contact.dealValue.toLocaleString()}`;
  leadStageSelect.value = contact.stage;
  intelCompany.textContent = contact.company;
  intelEmail.textContent = contact.email;
  intelPhone.textContent = contact.phone;
  intelNotes.value = contact.notes || '';

  intelTags.innerHTML = contact.tags.map(t => `
    <span class="intel-tag">${t}</span>
  `).join('');
}

function resetCopilotSuggestion() {
  const conv = conversationsData.find(c => c.id === activeConvId);
  const name = conv ? conv.contact.name.split(' ')[0] : 'customer';
  suggestionText.textContent = `Click any intent above to generate an intelligent, context-aware reply for ${name}.`;
  btnInsertSuggestion.style.display = 'none';
  currentSuggestion = '';
}

function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
  );
}

// ==========================================
// Messaging & AI Copilot Event Handlers
// ==========================================

sendMessageForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = messageInput.value.trim();
  if (!text) return;

  messageInput.value = '';

  const newMsg = {
    id: `msg-${Date.now()}`,
    sender: "agent",
    text: text,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    status: "sent"
  };

  try {
    const res = await fetch(`/api/conversations/${activeConvId}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, sender: "agent" })
    });
    const result = await res.json();
    if (result.success) {
      loadActiveChat();
      loadConversations();
      return;
    }
  } catch (err) {
    // Client-side local fallback
  }

  const conv = conversationsData.find(c => c.id === activeConvId);
  if (conv) {
    conv.messages.push(newMsg);
    conv.lastActivity = "Just now";
    renderChatMessages(conv);
    renderConversationsList();
  }
});

// AI Intent Generator with offline template intelligence
intentButtons.forEach(btn => {
  btn.addEventListener('click', async () => {
    const intent = btn.getAttribute('data-intent');
    suggestionText.textContent = 'Generating intelligent suggestion...';

    try {
      const res = await fetch('/api/ai/suggest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ conversationId: activeConvId, intent })
      });
      const result = await res.json();

      if (result.success) {
        currentSuggestion = result.suggestion;
        suggestionText.textContent = `"${result.suggestion}"`;
        btnInsertSuggestion.style.display = 'block';
        return;
      }
    } catch (err) {
      // Local AI generator logic
    }

    const conv = conversationsData.find(c => c.id === activeConvId);
    const name = conv ? conv.contact.name.split(' ')[0] : 'Customer';
    const dealVal = conv ? conv.contact.dealValue : 4500;

    if (intent === "quote") {
      currentSuggestion = `Hi ${name}, based on your requirements, we can deliver this within 3–4 weeks with high-performance standards for $${dealVal.toLocaleString()}. I'd love to share a formal proposal!`;
    } else if (intent === "call") {
      currentSuggestion = `I'd love to discuss the technical architecture in detail. Are you available for a brief 15-minute Google Meet or Zoom call tomorrow afternoon?`;
    } else if (intent === "technical") {
      currentSuggestion = `For this architecture, we will build a modular REST API using Node.js & Express, with JWT authentication, MongoDB schemas, and an ultra-fast React/HTML5 responsive UI.`;
    } else {
      currentSuggestion = `Hi ${name}, thanks for reaching out! I have extensive experience building scalable Full Stack and automation systems. Let's move this forward.`;
    }

    suggestionText.textContent = `"${currentSuggestion}"`;
    btnInsertSuggestion.style.display = 'block';
  });
});

btnInsertSuggestion.addEventListener('click', () => {
  if (currentSuggestion) {
    messageInput.value = currentSuggestion;
    messageInput.focus();
  }
});

// Update Stage Select in Real-Time
leadStageSelect.addEventListener('change', async (e) => {
  const newStage = e.target.value;
  const conv = conversationsData.find(c => c.id === activeConvId);
  if (!conv) return;

  conv.contact.stage = newStage;
  renderConversationsList();

  try {
    await fetch(`/api/contacts/${conv.contact.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stage: newStage })
    });
  } catch (err) {}
});

// Save CRM Notes
btnSaveNotes.addEventListener('click', async () => {
  const notes = intelNotes.value.trim();
  const conv = conversationsData.find(c => c.id === activeConvId);
  if (!conv) return;

  conv.contact.notes = notes;
  saveStatus.textContent = '✓ Saved successfully';
  setTimeout(() => { saveStatus.textContent = ''; }, 3000);

  try {
    await fetch(`/api/contacts/${conv.contact.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ notes })
    });
  } catch (err) {}
});

// Search and Filter Listeners
let searchTimer;
convSearch.addEventListener('input', (e) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    activeSearchQuery = e.target.value.trim();
    loadConversations();
  }, 250);
});

stageFilters.forEach(tab => {
  tab.addEventListener('click', () => {
    stageFilters.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activeStageFilter = tab.getAttribute('data-stage');
    loadConversations();
  });
});

// ==========================================
// Broadcast Modal Handlers
// ==========================================

openBroadcastBtn.addEventListener('click', () => {
  broadcastModal.classList.add('active');
});

function closeBroadcast() {
  broadcastModal.classList.remove('active');
  broadcastForm.reset();
}

closeBroadcastBtn.addEventListener('click', closeBroadcast);
cancelBroadcastBtn.addEventListener('click', closeBroadcast);
broadcastModal.addEventListener('click', (e) => {
  if (e.target === broadcastModal) closeBroadcast();
});

broadcastForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = document.getElementById('bcTitle').value;
  const targetTag = document.getElementById('bcTag').value;
  const messageTemplate = document.getElementById('bcTemplate').value;

  try {
    const res = await fetch('/api/broadcasts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, targetTag, messageTemplate })
    });
    const result = await res.json();

    if (result.success) {
      alert(`✓ ${result.message}`);
      closeBroadcast();
      loadAnalytics();
    }
  } catch (err) {
    alert('Broadcast failed.');
  }
});

// Initialize on Load
document.addEventListener('DOMContentLoaded', () => {
  loadConversations();
  loadAnalytics();
});
