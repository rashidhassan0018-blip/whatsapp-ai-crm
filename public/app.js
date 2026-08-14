// ==========================================
// Nexus WhatsApp AI CRM - Client Controller
// ==========================================

let conversationsData = [];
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

async function loadConversations() {
  try {
    const params = new URLSearchParams();
    if (activeStageFilter !== 'all') params.append('stage', activeStageFilter);
    if (activeSearchQuery) params.append('search', activeSearchQuery);

    const res = await fetch(`/api/conversations?${params.toString()}`);
    const result = await res.json();

    if (result.success) {
      conversationsData = result.data;
      renderConversationsList();
      
      // Keep active conversation selected if still in list
      const activeExists = conversationsData.some(c => c.id === activeConvId);
      if (!activeExists && conversationsData.length > 0) {
        activeConvId = conversationsData[0].id;
      }
      if (conversationsData.length > 0) {
        loadActiveChat();
      }
    }
  } catch (err) {
    console.error('Error fetching conversations:', err);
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
    }
  } catch (err) {
    console.error('Error fetching active chat:', err);
  }
}

async function loadAnalytics() {
  try {
    const res = await fetch('/api/analytics');
    const result = await res.json();
    if (result.success) {
      metricPipelineVal.textContent = `$${result.data.pipelineValue.toLocaleString()}`;
    }
  } catch (err) {
    console.error('Error fetching analytics:', err);
  }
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
    }
  } catch (err) {
    console.error('Error sending message:', err);
  }
});

// AI Intent Generator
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
      }
    } catch (err) {
      suggestionText.textContent = 'Failed to generate AI suggestion.';
    }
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

  try {
    await fetch(`/api/contacts/${conv.contact.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stage: newStage })
    });
    loadConversations();
  } catch (err) {
    console.error('Error updating stage:', err);
  }
});

// Save CRM Notes
btnSaveNotes.addEventListener('click', async () => {
  const notes = intelNotes.value.trim();
  const conv = conversationsData.find(c => c.id === activeConvId);
  if (!conv) return;

  btnSaveNotes.disabled = true;
  saveStatus.textContent = 'Saving...';

  try {
    const res = await fetch(`/api/contacts/${conv.contact.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ notes })
    });
    const result = await res.json();

    if (result.success) {
      saveStatus.textContent = '✓ Saved successfully';
      setTimeout(() => { saveStatus.textContent = ''; }, 3000);
    }
  } catch (err) {
    saveStatus.textContent = 'Failed to save.';
  } finally {
    btnSaveNotes.disabled = false;
  }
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
