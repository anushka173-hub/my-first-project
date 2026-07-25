/* Interactive Features JS: Chat Widget, FAQ Accordion, Modal & Time Slots */

document.addEventListener('DOMContentLoaded', () => {
    initChatWidget();
    initFAQAccordion();
});

/* ==========================================
   1. FLOATING LIVE CHAT WIDGET LOGIC
   ========================================== */
function initChatWidget() {
    // Inject chat HTML if not already present
    if (!document.getElementById('chat-widget-btn')) {
        const chatHTML = `
            <div id="chat-widget-btn" onclick="toggleChatWindow()" title="Chat with Echo Minds">
                💬
            </div>

            <div id="chat-widget-window">
                <div class="chat-header">
                    <h4><span class="status-dot"></span> Echo Minds Support</h4>
                    <button class="chat-close-btn" onclick="toggleChatWindow()">&times;</button>
                </div>
                <div class="chat-body" id="chat-body-messages">
                    <div class="chat-msg bot">
                        Hello! 👋 Welcome to Echo Minds. How can we help you today?
                    </div>
                    <div class="chat-quick-options">
                        <button class="quick-btn" onclick="sendQuickReply('Services Offered')">Services Offered</button>
                        <button class="quick-btn" onclick="sendQuickReply('Pricing & Booking')">Pricing & Booking</button>
                        <button class="quick-btn" onclick="sendQuickReply('Contact Support')">Contact Support</button>
                    </div>
                </div>
                <div class="chat-footer">
                    <input type="text" id="chat-input-text" placeholder="Type a message..." onkeypress="handleChatKeyPress(event)">
                    <button onclick="sendChatMessage()">➤</button>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', chatHTML);
    }
}

function toggleChatWindow() {
    const win = document.getElementById('chat-widget-window');
    if (win.style.display === 'flex') {
        win.style.display = 'none';
    } else {
        win.style.display = 'flex';
        document.getElementById('chat-input-text').focus();
    }
}

function handleChatKeyPress(e) {
    if (e.key === 'Enter') {
        sendChatMessage();
    }
}

function sendChatMessage() {
    const input = document.getElementById('chat-input-text');
    const msg = input.value.trim();
    if (!msg) return;

    appendUserMessage(msg);
    input.value = '';

    setTimeout(() => {
        generateBotReply(msg);
    }, 600);
}

function sendQuickReply(text) {
    appendUserMessage(text);
    setTimeout(() => {
        generateBotReply(text);
    }, 600);
}

function appendUserMessage(text) {
    const body = document.getElementById('chat-body-messages');
    const userMsg = document.createElement('div');
    userMsg.className = 'chat-msg user';
    userMsg.textContent = text;
    body.appendChild(userMsg);
    body.scrollTop = body.scrollHeight;
}

function appendBotMessage(text) {
    const body = document.getElementById('chat-body-messages');
    const botMsg = document.createElement('div');
    botMsg.className = 'chat-msg bot';
    botMsg.innerHTML = text;
    body.appendChild(botMsg);
    body.scrollTop = body.scrollHeight;
}

function generateBotReply(userMsg) {
    const lower = userMsg.toLowerCase();
    let reply = '';

    if (lower.includes('service') || lower.includes('offer')) {
        reply = 'We offer <strong>Individual Therapy</strong>, <strong>Couples Counseling</strong>, <strong>Stress Management</strong>, <strong>Family Counseling</strong>, and <strong>Mindfulness Coaching</strong>. <a href="service.html" style="color: #047a1a;">View all services &rarr;</a>';
    } else if (lower.includes('price') || lower.includes('book') || lower.includes('cost') || lower.includes('fee')) {
        reply = 'You can easily schedule a consultation online! <a href="book.html" style="color: #047a1a;">Book an Appointment here &rarr;</a>';
    } else if (lower.includes('contact') || lower.includes('phone') || lower.includes('email') || lower.includes('location')) {
        reply = '📧 Email: info@psychologycounseling.com<br>📞 Phone: +123 456 7890<br>📍 Location: Colombo 7, Sri Lanka.';
    } else if (lower.includes('hi') || lower.includes('hello') || lower.includes('hey')) {
        reply = 'Hello! Feel free to ask any questions about our counseling services.';
    } else {
        reply = 'Thank you for reaching out! A member of our Echo Minds team will assist you shortly. You can also <a href="book.html" style="color: #047a1a;">Book a Session</a> or call us at +123 456 7890.';
    }

    appendBotMessage(reply);
}

/* ==========================================
   2. INTERACTIVE FAQ ACCORDION LOGIC
   ========================================== */
function initFAQAccordion() {
    const accordionItems = document.querySelectorAll('.accordion-item');
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        if (header) {
            header.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                accordionItems.forEach(i => i.classList.remove('active'));
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        }
    });
}

/* ==========================================
   3. ANIMATED SUCCESS MODAL POPUP LOGIC
   ========================================== */
function showCustomModal(title, message, details = null, redirectUrl = 'index.html') {
    let modalOverlay = document.getElementById('custom-modal-overlay');
    if (!modalOverlay) {
        const modalHTML = `
            <div id="custom-modal-overlay" class="custom-modal-overlay">
                <div class="custom-modal-card">
                    <div class="modal-icon-wrapper">✓</div>
                    <h3 id="modal-title">Success!</h3>
                    <p id="modal-message">Your request has been completed.</p>
                    <div id="modal-details-container" class="modal-details-list" style="display: none;"></div>
                    <button class="modal-confirm-btn" onclick="closeCustomModal()">Done</button>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        modalOverlay = document.getElementById('custom-modal-overlay');
    }

    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-message').textContent = message;

    const detailsContainer = document.getElementById('modal-details-container');
    if (details && typeof details === 'object') {
        let detailsHTML = '';
        for (const [key, val] of Object.entries(details)) {
            detailsHTML += `<div><strong>${key}:</strong> <span>${val}</span></div>`;
        }
        detailsContainer.innerHTML = detailsHTML;
        detailsContainer.style.display = 'block';
    } else {
        detailsContainer.style.display = 'none';
    }

    modalOverlay.style.display = 'flex';
    window._modalRedirectUrl = redirectUrl;
}

function closeCustomModal() {
    const modalOverlay = document.getElementById('custom-modal-overlay');
    if (modalOverlay) {
        modalOverlay.style.display = 'none';
    }
    if (window._modalRedirectUrl) {
        window.location.href = window._modalRedirectUrl;
    }
}

/* ==========================================
   4. TIME SLOT SELECTION LOGIC (`book.html`)
   ========================================== */
function selectTimeSlot(element, slotValue) {
    const slots = document.querySelectorAll('.time-slot');
    slots.forEach(s => s.classList.remove('active-slot'));
    element.classList.add('active-slot');
    window.selectedTimeSlot = slotValue;
}
