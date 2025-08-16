// DOM Elements
const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const voiceBtn = document.getElementById('voice-btn');
const moodButtons = document.querySelectorAll('.mood-btn');

// Voice recognition
let recognition;
let isListening = false;

// Bot configuration
const BOT_CONFIG = {
    name: 'MindEase AI',
    typingSpeed: 20,
    sessionData: {
        userName: 'Friend',
        lastMood: null,
        moodHistory: [],
        conversationHistory: []
    }
};

// Bot responses
const BOT_RESPONSES = {
    greeting: [
        "Hello! I'm your AI Mental Health Companion. How can I help you today?",
        "Hi there! I'm MindEase, your personal mental health assistant.",
        "Welcome back! I'm here to support your mental wellbeing."
    ],
    general: [
        "I'm here to listen. Tell me more.",
        "That's interesting. Can you share more?",
        "How does that make you feel?"
    ]
};

// Initialize chat
function initChat() {
    // Check if required elements exist
    if (!chatMessages || !userInput || !sendBtn) {
        console.error('Required chat elements not found');
        return;
    }

    // Set up event listeners
    sendBtn.addEventListener('click', handleUserMessage);
    
    userInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleUserMessage();
        }
    });

    // Initialize voice recognition if available
    if ('webkitSpeechRecognition' in window) {
        initVoiceRecognition();
    } else {
        if (voiceBtn) voiceBtn.style.display = 'none';
    }

    // Send initial greeting
    setTimeout(sendInitialGreeting, 1000);
}

// Handle user messages
function handleUserMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    // Add user message to chat
    addMessage(message, 'user');
    userInput.value = '';

    // Show typing indicator
    const typingIndicator = showTypingIndicator();

    // Simulate bot thinking
    setTimeout(() => {
        typingIndicator.remove();
        const response = getRandomResponse(BOT_RESPONSES.general);
        addMessage(response, 'bot');
    }, 1000);
}

// Add message to chat
function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    messageDiv.innerHTML = `
        <div class="avatar">${sender === 'bot' ? '🤖' : '👤'}</div>
        <div class="message-content">
            <p>${text}</p>
        </div>
    `;
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

// Show typing indicator
function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot-message typing-indicator';
    typingDiv.innerHTML = `
        <div class="avatar">🤖</div>
        <div class="typing">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;
    chatMessages.appendChild(typingDiv);
    scrollToBottom();
    return typingDiv;
}

// Initialize voice recognition
function initVoiceRecognition() {
    if (!voiceBtn) return;
    
    try {
        recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
        recognition.continuous = false;
        recognition.interimResults = false;

        voiceBtn.addEventListener('click', () => {
            if (isListening) {
                recognition.stop();
            } else {
                recognition.start();
                voiceBtn.classList.add('listening');
            }
            isListening = !isListening;
        });

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            userInput.value = transcript;
            handleUserMessage();
        };

        recognition.onend = () => {
            isListening = false;
            voiceBtn.classList.remove('listening');
        };
    } catch (error) {
        console.error('Error initializing voice recognition:', error);
        voiceBtn.style.display = 'none';
    }
}

// Helper functions
function getRandomResponse(responses) {
    return responses[Math.floor(Math.random() * responses.length)];
}

function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendInitialGreeting() {
    const greeting = getRandomResponse(BOT_RESPONSES.greeting);
    addMessage(greeting, 'bot');
}

// Initialize chat when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initChat);
} else {
    initChat();
}
