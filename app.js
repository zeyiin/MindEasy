// DOM Elements
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mainNav = document.querySelector('.main-nav');
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');
const closeBtns = document.querySelectorAll('.close');
const showSignup = document.getElementById('showSignup');
const showLogin = document.getElementById('showLogin');
const currentMoodEl = document.getElementById('currentMood');

// Toggle mobile menu
mobileMenuBtn?.addEventListener('click', () => {
    mainNav.classList.toggle('active');
});

// Modal functionality
function openModal(modal) {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Event Listeners for modals
loginBtn?.addEventListener('click', () => openModal(loginModal));
signupBtn?.addEventListener('click', () => openModal(signupModal));

closeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const modal = e.target.closest('.modal');
        closeModal(modal);
    });
});

// Switch between login and signup modals
showSignup?.addEventListener('click', (e) => {
    e.preventDefault();
    closeModal(loginModal);
    openModal(signupModal);
});

showLogin?.addEventListener('click', (e) => {
    e.preventDefault();
    closeModal(signupModal);
    openModal(loginModal);
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        closeModal(e.target);
    }
});

// Update current mood
function updateMood(mood) {
    const moods = {
        happy: { text: 'Happy 😊', color: '#2dce89' },
        sad: { text: 'Sad 😢', color: '#5e72e4' },
        anxious: { text: 'Anxious 😰', color: '#fb6340' },
        angry: { text: 'Angry 😠', color: '#f5365c' },
        tired: { text: 'Tired 😴', color: '#5e72e4' }
    };

    if (moods[mood]) {
        currentMoodEl.textContent = moods[mood].text;
        currentMoodEl.style.color = moods[mood].color;
    }
}

// Initialize the app
function initApp() {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    updateAuthUI(isLoggedIn);
}

// Update UI based on authentication status
function updateAuthUI(isLoggedIn) {
    const authButtons = document.querySelector('.auth-buttons');
    if (!authButtons) return;

    if (isLoggedIn) {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        authButtons.innerHTML = `
            <span class="user-greeting">Hello, ${user.name || 'User'}</span>
            <button id="logoutBtn" class="btn btn-outline">Logout</button>
        `;
        document.getElementById('logoutBtn')?.addEventListener('click', handleLogout);
    } else {
        authButtons.innerHTML = `
            <button id="loginBtn" class="btn btn-outline">Login</button>
            <button id="signupBtn" class="btn btn-primary">Sign Up</button>
        `;
        // Reattach event listeners
        document.getElementById('loginBtn')?.addEventListener('click', () => openModal(loginModal));
        document.getElementById('signupBtn')?.addEventListener('click', () => openModal(signupModal));
    }
}

// Handle logout
function handleLogout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    updateAuthUI(false);
}

// Initialize the application when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    initApp();
    
    // Initialize mood buttons
    document.querySelectorAll('.mood-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const mood = e.target.dataset.mood;
            updateMood(mood);
            // Remove active class from all buttons
            document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            e.target.classList.add('active');
        });
    });
});

// Breathing Exercises Configuration
const BREATHING_EXERCISES = [
    {
        id: '4-7-8',
        name: '4-7-8 Breathing',
        description: 'Calms the nervous system and promotes relaxation',
        inhale: 4,
        hold: 7,
        exhale: 8,
        cycles: 4,
        benefits: 'Reduces anxiety, improves sleep, manages cravings'
    },
    {
        id: 'box',
        name: 'Box Breathing',
        description: 'Enhances focus and reduces stress',
        inhale: 4,
        hold: 4,
        exhale: 4,
        hold2: 4,
        cycles: 5,
        benefits: 'Improves concentration, reduces stress, enhances performance'
    },
    {
        id: 'equal',
        name: 'Equal Breathing',
        description: 'Balances the nervous system',
        inhale: 5,
        exhale: 5,
        cycles: 6,
        benefits: 'Reduces stress, improves focus, balances energy'
    },
    {
        id: 'alternate',
        name: 'Alternate Nostril',
        description: 'Brings balance to both brain hemispheres',
        inhale: 4,
        hold: 4,
        exhale: 4,
        cycles: 4,
        benefits: 'Reduces anxiety, improves focus, balances energy'
    }
];

// Journal Prompts
const JOURNAL_PROMPTS = [
    "What are three things you're grateful for today?",
    "Describe a recent challenge and what you learned from it.",
    "What are your top three priorities for this week?",
    "Write about a recent accomplishment you're proud of.",
    "What's something you'd like to let go of?",
    "Describe your ideal day in detail.",
    "What are three things that made you smile today?",
    "Write a letter to your future self.",
    "What's one thing you can do tomorrow to take care of yourself?",
    "What are you looking forward to in the coming week?"
];

// Sleep Sounds Configuration
const SLEEP_SOUNDS = [
    {
        id: 'rain',
        name: 'Gentle Rain',
        icon: 'fa-cloud-rain',
        src: 'sounds/rain.mp3'
    },
    {
        id: 'ocean',
        name: 'Ocean Waves',
        icon: 'fa-water',
        src: 'sounds/ocean.mp3'
    },
    {
        id: 'forest',
        name: 'Forest Ambience',
        icon: 'fa-tree',
        src: 'sounds/forest.mp3'
    },
    {
        id: 'white-noise',
        name: 'White Noise',
        icon: 'fa-wind',
        src: 'sounds/white-noise.mp3'
    },
    {
        id: 'thunder',
        name: 'Distant Thunder',
        icon: 'fa-bolt',
        src: 'sounds/thunder.mp3'
    },
    {
        id: 'fireplace',
        name: 'Crackling Fire',
        icon: 'fa-fire',
        src: 'sounds/fireplace.mp3'
    },
    {
        id: 'birds',
        name: 'Morning Birds',
        icon: 'fa-dove',
        src: 'sounds/birds.mp3'
    },
    {
        id: 'piano',
        name: 'Piano Melodies',
        icon: 'fa-music',
        src: 'sounds/piano.mp3'
    }
];

// Mindfulness Exercises
const MINDFULNESS_EXERCISES = [
    {
        id: 'body-scan',
        name: 'Body Scan',
        duration: 5,
        description: 'Gently bring awareness to each part of your body',
        instructions: [
            'Find a comfortable position',
            'Close your eyes and take a few deep breaths',
            'Start by focusing on your toes and gradually move up to your head',
            'Notice any sensations without judgment',
            'Breathe into any areas of tension'
        ]
    },
    {
        id: 'loving-kindness',
        name: 'Loving Kindness',
        duration: 5,
        description: 'Cultivate compassion for yourself and others',
        instructions: [
            'Sit comfortably and close your eyes',
            'Take a few deep breaths to center yourself',
            'Repeat these phrases in your mind:',
            'May I be happy',
            'May I be healthy',
            'May I be safe',
            'May I live with ease',
            'Then extend these wishes to others'
        ]
    },
    {
        id: 'senses',
        name: '5-4-3-2-1 Grounding',
        duration: 3,
        description: 'Ground yourself in the present moment',
        instructions: [
            'Name 5 things you can see',
            'Name 4 things you can touch',
            'Name 3 things you can hear',
            'Name 2 things you can smell',
            'Name 1 thing you can taste',
            'Take a deep breath and notice how you feel'
        ]
    },
    {
        id: 'breath-awareness',
        name: 'Breath Awareness',
        duration: 5,
        description: 'Focus on your natural breathing pattern',
        instructions: [
            'Sit comfortably with your back straight',
            'Close your eyes and bring attention to your breath',
            'Notice the sensation of air entering and leaving your nostrils',
            'When your mind wanders, gently bring it back to your breath',
            'Continue for the duration of the exercise'
        ]
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initBreathingExercises();
    initJournalPrompts();
    initSleepSounds();
    initMindfulnessExercises();
    setupMoodTracker();
    setupEmergencySupport();
});

function initBreathingExercises() {
    const container = document.getElementById('breathing-exercises');
    if (!container) return;

    BREATHING_EXERCISES.forEach(exercise => {
        const exerciseEl = document.createElement('div');
        exerciseEl.className = 'exercise-card';
        exerciseEl.innerHTML = `
            <h3>${exercise.name}</h3>
            <p>${exercise.description}</p>
            <div class="exercise-details">
                <div>Inhale: ${exercise.inhale}s</div>
                ${exercise.hold ? `<div>Hold: ${exercise.hold}s</div>` : ''}
                <div>Exhale: ${exercise.exhale}s</div>
                ${exercise.hold2 ? `<div>Hold: ${exercise.hold2}s</div>` : ''}
            </div>
            <p class="benefits">Benefits: ${exercise.benefits}</p>
            <button class="btn btn-primary start-exercise" data-exercise='${JSON.stringify(exercise)}'>
                Start Exercise
            </button>
        `;
        container.appendChild(exerciseEl);
    });

    // Add event listeners for starting exercises
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('start-exercise')) {
            const exercise = JSON.parse(e.target.dataset.exercise);
            startBreathingExercise(exercise);
        }
    });
}

function initJournalPrompts() {
    const container = document.getElementById('journal-prompts');
    if (!container) return;

    // Show a random prompt
    const randomPrompt = JOURNAL_PROMPTS[Math.floor(Math.random() * JOURNAL_PROMPTS.length)];
    const promptEl = document.createElement('div');
    promptEl.className = 'journal-prompt';
    promptEl.innerHTML = `
        <h3>Today's Journal Prompt</h3>
        <p>${randomPrompt}</p>
        <textarea class="journal-entry" placeholder="Write your thoughts here..."></textarea>
        <div class="journal-actions">
            <button class="btn btn-outline new-prompt">New Prompt</button>
            <button class="btn btn-primary save-entry">Save Entry</button>
        </div>
    `;
    container.appendChild(promptEl);

    // Add event listeners
    promptEl.querySelector('.new-prompt').addEventListener('click', () => {
        const newPrompt = JOURNAL_PROMPTS[Math.floor(Math.random() * JOURNAL_PROMPTS.length)];
        promptEl.querySelector('p').textContent = newPrompt;
        promptEl.querySelector('textarea').value = '';
    });

    promptEl.querySelector('.save-entry').addEventListener('click', () => {
        const entry = promptEl.querySelector('textarea').value.trim();
        if (entry) {
            saveJournalEntry(randomPrompt, entry);
            showAlert('Journal entry saved successfully!', 'success');
            promptEl.querySelector('textarea').value = '';
        } else {
            showAlert('Please write something before saving.', 'error');
        }
    });
}

function initSleepSounds() {
    const container = document.getElementById('sleep-sounds');
    if (!container) return;

    const soundsGrid = document.createElement('div');
    soundsGrid.className = 'sounds-grid';
    
    SLEEP_SOUNDS.forEach(sound => {
        const soundEl = document.createElement('div');
        soundEl.className = 'sound-option';
        soundEl.dataset.sound = sound.id;
        soundEl.innerHTML = `
            <i class="fas ${sound.icon}"></i>
            <span>${sound.name}</span>
            <audio src="${sound.src}" loop></audio>
        `;
        soundsGrid.appendChild(soundEl);
    });
    
    container.appendChild(soundsGrid);

    // Add event listeners for sound options
    let currentSound = null;
    soundsGrid.addEventListener('click', function(e) {
        const soundOption = e.target.closest('.sound-option');
        if (!soundOption) return;

        const audio = soundOption.querySelector('audio');
        
        // Stop current sound if playing
        if (currentSound && currentSound !== audio) {
            currentSound.pause();
            currentSound.currentTime = 0;
            soundOption.classList.remove('playing');
        }
        
        if (audio.paused) {
            audio.play();
            soundOption.classList.add('playing');
            currentSound = audio;
        } else {
            audio.pause();
            audio.currentTime = 0;
            soundOption.classList.remove('playing');
            currentSound = null;
        }
    });
}

function initMindfulnessExercises() {
    const container = document.getElementById('mindfulness-exercises');
    if (!container) return;

    const exercisesList = document.createElement('div');
    exercisesList.className = 'exercises-list';
    
    MINDFULNESS_EXERCISES.forEach(exercise => {
        const exerciseEl = document.createElement('div');
        exerciseEl.className = 'exercise-item';
        exerciseEl.dataset.exercise = exercise.id;
        exerciseEl.innerHTML = `
            <div class="exercise-header">
                <h3>${exercise.name}</h3>
                <span class="duration">${exercise.duration} min</span>
            </div>
            <p>${exercise.description}</p>
            <button class="btn btn-outline start-mindfulness" data-exercise='${JSON.stringify(exercise)}'>
                Start
            </button>
        `;
        exercisesList.appendChild(exerciseEl);
    });
    
    container.appendChild(exercisesList);

    // Add event listeners for starting exercises
    container.addEventListener('click', function(e) {
        if (e.target.classList.contains('start-mindfulness')) {
            const exercise = JSON.parse(e.target.dataset.exercise);
            startMindfulnessExercise(exercise);
        }
    });
}

function setupMoodTracker() {
    const moodForm = document.getElementById('mood-tracker-form');
    if (!moodForm) return;

    const moodSlider = moodForm.querySelector('.mood-slider');
    const moodValue = moodForm.querySelector('.mood-value');
    const moodEmoji = moodForm.querySelector('.mood-emoji');
    const moodNote = moodForm.querySelector('.mood-note');

    // Update mood display when slider changes
    moodSlider.addEventListener('input', function() {
        const value = parseInt(this.value);
        const moodData = getMoodData(value);
        
        moodValue.textContent = moodData.text;
        moodEmoji.textContent = moodData.emoji;
        moodNote.value = ''; // Clear previous note when mood changes
    });

    // Handle form submission
    moodForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const moodValue = parseInt(moodSlider.value);
        const moodNoteValue = moodNote.value.trim();
        const moodData = getMoodData(moodValue);
        
        // Save mood data to local storage
        const moodEntry = {
            date: new Date().toISOString(),
            mood: moodValue,
            moodText: moodData.text,
            note: moodNoteValue
        };
        
        saveMoodEntry(moodEntry);
        showAlert('Mood logged successfully!', 'success');
        
        // Reset form
        moodNote.value = '';
        moodSlider.value = 5;
        const defaultMood = getMoodData(5);
        moodValue.textContent = defaultMood.text;
        moodEmoji.textContent = defaultMood.emoji;
        
        // Redirect to chat with mood context
        window.location.href = 'index.html#chat';
    });
}

function setupEmergencySupport() {
    // Update emergency contact number
    const emergencyNumber = document.getElementById('emergency-number');
    if (emergencyNumber) {
        emergencyNumber.href = 'tel:7795452556';
        emergencyNumber.textContent = '7795452556';
    }
    
    // Update chat link to point to the chat section
    const chatLink = document.getElementById('emergency-chat');
    if (chatLink) {
        chatLink.href = 'index.html#chat';
    }
}

// Helper functions
function getMoodData(value) {
    const moods = [
        { emoji: '😢', text: 'Very Sad' },
        { emoji: '😞', text: 'Sad' },
        { emoji: '😐', text: 'Neutral' },
        { emoji: '🙂', text: 'Good' },
        { emoji: '😊', text: 'Very Good' }
    ];
    
    if (value <= 2) return moods[0];
    if (value <= 4) return moods[1];
    if (value <= 6) return moods[2];
    if (value <= 8) return moods[3];
    return moods[4];
}

function saveJournalEntry(prompt, entry) {
    const entries = JSON.parse(localStorage.getItem('journalEntries') || '[]');
    entries.push({
        date: new Date().toISOString(),
        prompt,
        entry
    });
    localStorage.setItem('journalEntries', JSON.stringify(entries));
}

function saveMoodEntry(entry) {
    const entries = JSON.parse(localStorage.getItem('moodEntries') || '[]');
    entries.push(entry);
    localStorage.setItem('moodEntries', JSON.stringify(entries));
}

function showAlert(message, type = 'info') {
    const alertEl = document.createElement('div');
    alertEl.className = `alert alert-${type}`;
    alertEl.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
        ${message}
    `;
    
    document.body.appendChild(alertEl);
    
    // Remove alert after 3 seconds
    setTimeout(() => {
        alertEl.style.opacity = '0';
        setTimeout(() => alertEl.remove(), 300);
    }, 3000);
}

// Breathing exercise functionality
function startBreathingExercise(exercise) {
    // Implementation for the breathing exercise visualization
    // This would show an animated circle that expands and contracts
    // based on the exercise timings
    console.log('Starting breathing exercise:', exercise);
    // Add your breathing exercise visualization code here
}

// Mindfulness exercise functionality
function startMindfulnessExercise(exercise) {
    // Implementation for the mindfulness exercise
    // This would show step-by-step instructions with a timer
    console.log('Starting mindfulness exercise:', exercise);
    // Add your mindfulness exercise implementation here
}
