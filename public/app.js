// ==========================================
// Nexus WhatsApp AI CRM v2.0 - Client Controller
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
      sentiment: "🔥 High Intent",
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
        type: "voice",
        duration: "0:42",
        transcription: "We need user authentication (JWT), MongoDB data modeling, and clean responsive dashboard views. Our budget is around $4,500 - $5,000.",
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
      sentiment: "🤝 Ready to Buy",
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
      sentiment: "⚡ Urgent Inquiry",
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
        type: "voice",
        duration: "0:28",
        transcription: "Can we connect our warehouse inventory system to send automated dispatch alerts via WhatsApp webhooks?",
        time: "08:45 AM",
        status: "read"
      }
    ]
  }
];

let conversationsData = JSON.parse(localStorage.getItem('nexus_wa_crm_v2') || JSON.stringify(defaultConversations));
let activeConvId = "conv-1";
let activeStageFilter = "all";
let activeSearchQuery = "";
let currentSuggestion = "";

// DOM Elements
const convList = document.getElementById('convList');
const convSearch = document.getElementById('convSearch');
const stageFilters = document.querySelectorAll('.filter-tab');

// Chat Elements
const activeAvatar = document.getElementById('activeAvatar');
const activeName = document.getElementById('activeName');
const activeCompany = document.getElementById('activeCompany');
const activePhone = document.getElementById('activePhone');
const activeSentiment = document.getElementById('activeSentiment');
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

// Modals
const broadcastModal = document.getElementById('broadcastModal');
const openBroadcastBtn = document.getElementById('openBroadcastBtn');
const closeBroadcastBtn = document.getElementById('closeBroadcastBtn');
const cancelBroadcastBtn = document.getElementById('cancelBroadcastBtn');
const broadcastForm = document.getElementById('broadcastForm');

const workflowsModal = document.getElementById('workflowsModal');
const openWorkflowsBtn = document.getElementById('openWorkflowsBtn');
const closeWorkflowsBtn = document.getElementById('closeWorkflowsBtn');

const attachModal = document.getElementById('attachModal');
const attachFileBtn = document.getElementById('attachFileBtn');
const quickDocBtn = document.getElementById('quickDocBtn');
const closeAttachBtn = document.getElementById('closeAttachBtn');

// Top Metrics
const metricPipelineVal = document.getElementById('metricPipelineVal');

// ==========================================
// Render Logic
// ==========================================

function loadConversations() {
  let filtered = [...conversationsData];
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

  if (filtered.length === 0) {
    convList.innerHTML = `
      <div style="padding: 2rem 1rem; text-align: center; color: var(--text-faint); font-size: 0.82rem;">
        No conversations found for this filter.
      </div>
    `;
    return;
  }

  convList.innerHTML = filtered.map(conv => {
    const lastMsgObj = conv.messages[conv.messages.length - 1];
    let lastMsg = lastMsgObj ? (lastMsgObj.type === 'voice' ? `🎙️ Voice Note (${lastMsgObj.duration})` : lastMsgObj.text) : "No messages";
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

  const totalVal = conversationsData.reduce((sum, c) => sum + (c.contact.dealValue || 0), 0);
  metricPipelineVal.textContent = `$${totalVal.toLocaleString()}`;
}

function selectConversation(convId) {
  activeConvId = convId;
  const conv = conversationsData.find(c => c.id === convId);
  if (conv) conv.unread = 0;
  saveLocalState();
  loadConversations();
  loadActiveChat();
  resetCopilotSuggestion();
}

function loadActiveChat() {
  const conv = conversationsData.find(c => c.id === activeConvId);
  if (!conv) return;

  const initials = conv.contact.name.split(' ').map(n => n[0]).join('').slice(0, 2);
  activeAvatar.textContent = initials;
  activeAvatar.style.background = conv.contact.avatarColor || '#38bdf8';
  activeName.textContent = conv.contact.name;
  activeCompany.textContent = conv.contact.company;
  activePhone.textContent = conv.contact.phone;
  activeSentiment.textContent = conv.contact.sentiment || '🔥 High Intent';
  aiAutopilotToggle.checked = conv.aiAutoPilot;

  messagesFeed.innerHTML = conv.messages.map(msg => {
    let bubbleClass = "message-bubble";
    let badgeHtml = "";

    if (msg.sender === "customer") bubbleClass += " customer";
    else if (msg.sender === "ai_bot") {
      bubbleClass += " ai_bot";
      badgeHtml = `<span class="ai-bubble-badge">🤖 AI Auto-Pilot</span>`;
    } else {
      bubbleClass += " agent";
    }

    let innerContent = "";
    if (msg.type === "voice") {
      innerContent = `
        <div class="voice-note-card">
          <button class="btn-play-voice" onclick="togglePlayVoice(this)">▶</button>
          <div class="voice-waveform">
            <span class="wave-bar"></span>
            <span class="wave-bar"></span>
            <span class="wave-bar"></span>
            <span class="wave-bar"></span>
            <span class="wave-bar"></span>
            <span class="wave-bar"></span>
          </div>
          <span style="font-size: 0.75rem; color: var(--text-muted);">${msg.duration}</span>
        </div>
        <div class="voice-transcription-box">
          <small>🎙️ AI Transcribed & Summarized</small>
          "${escapeHTML(msg.transcription)}"
        </div>
      `;
    } else if (msg.type === "document") {
      innerContent = `
        <div class="doc-attachment-card">
          <span class="doc-ico">📄</span>
          <div class="doc-meta">
            <strong>${escapeHTML(msg.text)}</strong>
            <small>Verified PDF Asset • 2.4 MB</small>
          </div>
        </div>
      `;
    } else {
      innerContent = `<div>${escapeHTML(msg.text)}</div>`;
    }

    return `
      <div class="${bubbleClass}">
        ${badgeHtml}
        ${innerContent}
        <span class="bubble-time">${msg.time} ${msg.sender !== 'customer' ? '✓✓' : ''}</span>
      </div>
    `;
  }).join('');

  messagesFeed.scrollTop = messagesFeed.scrollHeight;
  renderIntelDrawer(conv.contact);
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
  const name = conv ? conv.contact.name.split(' ')[0] : 'Customer';
  suggestionText.textContent = `Click any intent above to generate an intelligent, context-aware reply for ${name}.`;
  btnInsertSuggestion.style.display = 'none';
  currentSuggestion = '';
}

function togglePlayVoice(btn) {
  if (btn.textContent === '▶') {
    btn.textContent = '❚❚';
    setTimeout(() => { btn.textContent = '▶'; }, 3000);
  } else {
    btn.textContent = '▶';
  }
}

function saveLocalState() {
  localStorage.setItem('nexus_wa_crm_v2', JSON.stringify(conversationsData));
}

function escapeHTML(str) {
  return String(str).replace(/[&<>'"]/g, 
    tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
  );
}

// ==========================================
// Event Listeners
// ==========================================

sendMessageForm.addEventListener('submit', (e) => {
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

  const conv = conversationsData.find(c => c.id === activeConvId);
  if (conv) {
    conv.messages.push(newMsg);
    conv.lastActivity = "Just now";
    saveLocalState();
    loadActiveChat();
    loadConversations();
  }
});

function sendAttachment(fileName) {
  const conv = conversationsData.find(c => c.id === activeConvId);
  if (!conv) return;

  const newMsg = {
    id: `msg-${Date.now()}`,
    sender: "agent",
    type: "document",
    text: fileName,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    status: "sent"
  };

  conv.messages.push(newMsg);
  conv.lastActivity = "Just now";
  saveLocalState();
  loadActiveChat();
  loadConversations();
  closeAttachModal();
}

// AI Intent Generator
intentButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const intent = btn.getAttribute('data-intent');
    const conv = conversationsData.find(c => c.id === activeConvId);
    const name = conv ? conv.contact.name.split(' ')[0] : 'Customer';
    const dealVal = conv ? conv.contact.dealValue : 4800;

    if (intent === "quote") {
      currentSuggestion = `Hi ${name}, based on your requirements, we can deliver this within 3–4 weeks with high-performance standards for $${dealVal.toLocaleString()}. I'd love to share our technical proposal!`;
    } else if (intent === "call") {
      currentSuggestion = `I'd love to discuss the technical architecture in detail. Are you available for a brief 15-minute Google Meet or Zoom call tomorrow afternoon?`;
    } else if (intent === "technical") {
      currentSuggestion = `For this architecture, we will build a modular REST API using Node.js & Express, with JWT authentication, MongoDB schemas, and an ultra-fast React/HTML5 responsive UI.`;
    } else if (intent === "transcribe") {
      currentSuggestion = `Hi ${name}, I listened to your voice note! We can absolutely integrate the webhook dispatch alerts with your warehouse system. Let's set up the API endpoints.`;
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

// Stage Select Change
leadStageSelect.addEventListener('change', (e) => {
  const newStage = e.target.value;
  const conv = conversationsData.find(c => c.id === activeConvId);
  if (!conv) return;

  conv.contact.stage = newStage;
  saveLocalState();
  loadConversations();
});

// Save CRM Notes
btnSaveNotes.addEventListener('click', () => {
  const notes = intelNotes.value.trim();
  const conv = conversationsData.find(c => c.id === activeConvId);
  if (!conv) return;

  conv.contact.notes = notes;
  saveLocalState();
  saveStatus.textContent = '✓ Saved successfully';
  setTimeout(() => { saveStatus.textContent = ''; }, 3000);
});

// Search & Filter
convSearch.addEventListener('input', (e) => {
  activeSearchQuery = e.target.value.trim();
  loadConversations();
});

stageFilters.forEach(tab => {
  tab.addEventListener('click', () => {
    stageFilters.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activeStageFilter = tab.getAttribute('data-stage');
    loadConversations();
  });
});

// Workflows Modal
openWorkflowsBtn.addEventListener('click', () => { workflowsModal.classList.add('active'); });
closeWorkflowsBtn.addEventListener('click', () => { workflowsModal.classList.remove('active'); });
workflowsModal.addEventListener('click', (e) => { if (e.target === workflowsModal) workflowsModal.classList.remove('active'); });

// Broadcast Modal
openBroadcastBtn.addEventListener('click', () => { broadcastModal.classList.add('active'); });
function closeBroadcast() { broadcastModal.classList.remove('active'); broadcastForm.reset(); }
closeBroadcastBtn.addEventListener('click', closeBroadcast);
cancelBroadcastBtn.addEventListener('click', closeBroadcast);
broadcastModal.addEventListener('click', (e) => { if (e.target === broadcastModal) closeBroadcast(); });

broadcastForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('✓ Automated WhatsApp Campaign successfully dispatched to target tag!');
  closeBroadcast();
});

// Attach Modal
function openAttachModal() { attachModal.classList.add('active'); }
function closeAttachModal() { attachModal.classList.remove('active'); }
attachFileBtn.addEventListener('click', openAttachModal);
quickDocBtn.addEventListener('click', openAttachModal);
closeAttachBtn.addEventListener('click', closeAttachModal);
attachModal.addEventListener('click', (e) => { if (e.target === attachModal) closeAttachModal(); });

// Init
document.addEventListener('DOMContentLoaded', () => {
  loadConversations();
  loadActiveChat();
});
