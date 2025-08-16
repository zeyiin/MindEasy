// DOM Elements
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

// In a real app, this would be an API call to your backend
const mockUsers = JSON.parse(localStorage.getItem('mockUsers') || '[]');

// Handle user signup
if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = document.getElementById('signup-name').value.trim();
        const email = document.getElementById('signup-email').value.trim();
        const password = document.getElementById('signup-password').value;
        const confirmPassword = document.getElementById('signup-confirm-password').value;
        
        // Basic validation
        if (!name || !email || !password || !confirmPassword) {
            showAlert('Please fill in all fields', 'error');
            return;
        }
        
        if (password !== confirmPassword) {
            showAlert('Passwords do not match', 'error');
            return;
        }
        
        if (password.length < 6) {
            showAlert('Password must be at least 6 characters long', 'error');
            return;
        }
        
        // Check if user already exists
        if (mockUsers.some(user => user.email === email)) {
            showAlert('A user with this email already exists', 'error');
            return;
        }
        
        // In a real app, you would hash the password before saving
        const newUser = {
            id: Date.now().toString(),
            name,
            email,
            password, // In production, never store plain text passwords!
            createdAt: new Date().toISOString()
        };
        
        // Save user to mock database
        mockUsers.push(newUser);
        localStorage.setItem('mockUsers', JSON.stringify(mockUsers));
        
        // Log the user in
        loginUser(newUser);
        
        // Close the signup modal
        const signupModal = document.getElementById('signupModal');
        if (signupModal) {
            signupModal.style.display = 'none';
        }
        
        showAlert('Account created successfully!', 'success');
        signupForm.reset();
    });
}

// Handle user login
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value;
        
        // Basic validation
        if (!email || !password) {
            showAlert('Please enter both email and password', 'error');
            return;
        }
        
        // Find user in mock database
        const user = mockUsers.find(u => u.email === email && u.password === password);
        
        if (user) {
            // Login successful
            loginUser(user);
            
            // Close the login modal
            const loginModal = document.getElementById('loginModal');
            if (loginModal) {
                loginModal.style.display = 'none';
            }
            
            loginForm.reset();
        } else {
            showAlert('Invalid email or password', 'error');
        }
    });
}

// Login user and update UI
function loginUser(user) {
    // In a real app, you would get a JWT token from your backend
    const userData = {
        id: user.id,
        name: user.name,
        email: user.email
    };
    
    // Save user data to localStorage (in a real app, use HttpOnly cookies for tokens)
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('user', JSON.stringify(userData));
    
    // Update UI
    if (typeof updateAuthUI === 'function') {
        updateAuthUI(true);
    }
    
    // Show welcome message
    showAlert(`Welcome back, ${user.name}!`, 'success');
}

// Show alert message
function showAlert(message, type = 'info') {
    // Check if alert container exists, if not create it
    let alertContainer = document.querySelector('.alert-container');
    
    if (!alertContainer) {
        alertContainer = document.createElement('div');
        alertContainer.className = 'alert-container';
        document.body.appendChild(alertContainer);
    }
    
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    
    alertContainer.appendChild(alert);
    
    // Auto-remove alert after 5 seconds
    setTimeout(() => {
        alert.classList.add('fade-out');
        setTimeout(() => {
            alert.remove();
            // Remove container if no more alerts
            if (alertContainer.children.length === 0) {
                alertContainer.remove();
            }
        }, 300);
    }, 5000);
}

// Add styles for alerts if they don't exist
function addAlertStyles() {
    if (!document.getElementById('alert-styles')) {
        const style = document.createElement('style');
        style.id = 'alert-styles';
        style.textContent = `
            .alert-container {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 9999;
                max-width: 350px;
                width: 100%;
            }
            
            .alert {
                padding: 12px 20px;
                border-radius: 6px;
                margin-bottom: 10px;
                color: white;
                font-weight: 500;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                opacity: 1;
                transform: translateX(0);
                transition: opacity 0.3s, transform 0.3s;
            }
            
            .alert-success {
                background-color: #2dce89;
                border-left: 4px solid #1aae6f;
            }
            
            .alert-error {
                background-color: #f5365c;
                border-left: 4px solid #c51f41;
            }
            
            .alert-info {
                background-color: #5e72e4;
                border-left: 4px solid #324cdd;
            }
            
            .fade-out {
                opacity: 0 !important;
                transform: translateX(20px) !important;
            }
            
            @keyframes slideIn {
                from {
                    opacity: 0;
                    transform: translateX(20px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize auth module
document.addEventListener('DOMContentLoaded', () => {
    addAlertStyles();
    
    // Check if user is logged in on page load
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (isLoggedIn && typeof updateAuthUI === 'function') {
        updateAuthUI(true);
    }
});
