// ===================================
// Portal Authentication and Navigation
// ===================================

// Member Login
document.addEventListener('DOMContentLoaded', function() {
    const memberLoginForm = document.getElementById('memberLoginForm');
    
    if (memberLoginForm) {
        memberLoginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('memberEmail').value;
            const password = document.getElementById('memberPassword').value;
            
            // In a real application, this would authenticate with a backend
            console.log('Member login attempt:', { email, password });
            
            // Simulate successful login
            if (email && password) {
                showDashboard('member', email);
            } else {
                alert('Please enter both email and password');
            }
        });
    }
});

// Provider Login
document.addEventListener('DOMContentLoaded', function() {
    const providerLoginForm = document.getElementById('providerLoginForm');
    
    if (providerLoginForm) {
        providerLoginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('providerEmail').value;
            const password = document.getElementById('providerPassword').value;
            
            // In a real application, this would authenticate with a backend
            console.log('Provider login attempt:', { email, password });
            
            // Simulate successful login
            if (email && password) {
                showDashboard('provider', email);
            } else {
                alert('Please enter both email and password');
            }
        });
    }
});

// Manager Login
document.addEventListener('DOMContentLoaded', function() {
    const managerLoginForm = document.getElementById('managerLoginForm');
    
    if (managerLoginForm) {
        managerLoginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('managerEmail').value;
            const password = document.getElementById('managerPassword').value;
            
            // In a real application, this would authenticate with a backend
            console.log('Manager login attempt:', { email, password });
            
            // Simulate successful login
            if (email && password) {
                showDashboard('manager', email);
            } else {
                alert('Please enter both email and password');
            }
        });
    }
});

// ===================================
// Dashboard Display Functions
// ===================================

function showDashboard(type, email) {
    // Hide login section
    const loginSection = document.getElementById('loginSection');
    if (loginSection) {
        loginSection.classList.add('hidden');
    }
    
    // Show appropriate dashboard
    let dashboardId;
    let userName;
    
    switch(type) {
        case 'member':
            dashboardId = 'memberDashboard';
            userName = extractNameFromEmail(email);
            break;
        case 'provider':
            dashboardId = 'providerDashboard';
            userName = 'Provider';
            break;
        case 'manager':
            dashboardId = 'managerDashboard';
            userName = 'Manager';
            break;
    }
    
    const dashboard = document.getElementById(dashboardId);
    if (dashboard) {
        dashboard.classList.remove('hidden');
        
        // Update member name if applicable
        const memberNameElement = document.getElementById('memberName');
        if (memberNameElement && type === 'member') {
            memberNameElement.textContent = userName;
        }
        
        // Store user info in sessionStorage (for demo purposes)
        sessionStorage.setItem('userType', type);
        sessionStorage.setItem('userEmail', email);
        sessionStorage.setItem('userName', userName);
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function extractNameFromEmail(email) {
    // Simple extraction - in real app, this would come from database
    const localPart = email.split('@')[0];
    const nameParts = localPart.split(/[._-]/);
    return nameParts.map(part => 
        part.charAt(0).toUpperCase() + part.slice(1)
    ).join(' ');
}

// ===================================
// Logout Function
// ===================================

function logout() {
    // Clear session storage
    sessionStorage.removeItem('userType');
    sessionStorage.removeItem('userEmail');
    sessionStorage.removeItem('userName');
    
    // Hide all dashboards
    const dashboards = ['memberDashboard', 'providerDashboard', 'managerDashboard'];
    dashboards.forEach(id => {
        const dashboard = document.getElementById(id);
        if (dashboard) {
            dashboard.classList.add('hidden');
        }
    });
    
    // Show login section
    const loginSection = document.getElementById('loginSection');
    if (loginSection) {
        loginSection.classList.remove('hidden');
    }
    
    // Clear all form fields
    const forms = document.querySelectorAll('form');
    forms.forEach(form => form.reset());
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    console.log('User logged out');
}

// ===================================
// Tab Switching for Case Manager
// ===================================

function switchTab(tabName) {
    // Update active tab button
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.toLowerCase().includes(tabName)) {
            btn.classList.add('active');
        }
    });
    
    // In a real application, this would filter/load different data
    console.log('Switched to tab:', tabName);
}

// ===================================
// Check for Existing Session on Load
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    const userType = sessionStorage.getItem('userType');
    const userEmail = sessionStorage.getItem('userEmail');
    
    if (userType && userEmail) {
        // User has an active session, show their dashboard
        showDashboard(userType, userEmail);
    }
});

// ===================================
// Action Button Handlers
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    // Add click handlers to action buttons
    const actionButtons = document.querySelectorAll('.action-btn');
    
    actionButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const actionText = this.querySelector('span').textContent;
            handleAction(actionText);
        });
    });
});

function handleAction(actionName) {
    // In a real application, these would open modals or navigate to specific pages
    console.log('Action triggered:', actionName);
    alert(`Action: ${actionName}\n\nThis would open a dialog or navigate to the appropriate page in a full application.`);
}

// ===================================
// Icon Button Handlers
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    const iconButtons = document.querySelectorAll('.btn-icon');
    
    iconButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const title = this.getAttribute('title');
            if (title) {
                handleIconAction(title);
            }
        });
    });
});

function handleIconAction(actionTitle) {
    // In a real application, these would perform specific actions
    console.log('Icon action triggered:', actionTitle);
    
    // Provide feedback for demo purposes
    const messages = {
        'View Details': 'Opening detailed view...',
        'View Case': 'Opening case file...',
        'Edit': 'Opening edit form...',
        'Add Note': 'Opening note editor...',
        'Schedule': 'Opening calendar...',
        'Join Virtual Meeting': 'Launching video conference...',
        'Reschedule': 'Opening rescheduling options...',
        'Get Directions': 'Opening map...'
    };
    
    const message = messages[actionTitle] || `Action: ${actionTitle}`;
    
    // For demonstration, show a simple notification
    showNotification(message);
}

// ===================================
// Notification System
// ===================================

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--primary-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===================================
// Data Table Sorting (Demo)
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    const tableHeaders = document.querySelectorAll('.data-table th');
    
    tableHeaders.forEach(header => {
        header.style.cursor = 'pointer';
        header.addEventListener('click', function() {
            const columnName = this.textContent;
            console.log('Sorting by:', columnName);
            showNotification(`Sorting by ${columnName}`);
        });
    });
});

// ===================================
// Form Validation for Portal Forms
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    const portalInputs = document.querySelectorAll('.login-form input[type="text"], .login-form input[type="email"], .login-form input[type="password"]');
    
    portalInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateInput(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateInput(this);
            }
        });
    });
});

function validateInput(input) {
    const value = input.value.trim();
    const type = input.type;
    
    let isValid = true;
    
    if (type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        isValid = emailRegex.test(value);
    } else if (type === 'password') {
        isValid = value.length >= 6;
    } else {
        isValid = value.length > 0;
    }
    
    if (isValid) {
        input.classList.remove('error');
        input.style.borderColor = '';
    } else {
        input.classList.add('error');
        input.style.borderColor = '#e74c3c';
    }
}

// ===================================
// Progress Bar Animation
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.style.width;
                entry.target.style.width = '0';
                setTimeout(() => {
                    entry.target.style.width = width;
                }, 100);
                observer.unobserve(entry.target);
            }
        });
    });
    
    progressBars.forEach(bar => observer.observe(bar));
});

// ===================================
// Real-time Clock (for demonstration)
// ===================================

function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    
    // This could be displayed in the dashboard header
    console.log('Current time:', timeString);
}

// Update clock every minute
setInterval(updateClock, 60000);

// ===================================
// Auto-save functionality (demo)
// ===================================

let autoSaveTimer;

function initAutoSave() {
    const formInputs = document.querySelectorAll('.panel-card input, .panel-card textarea');
    
    formInputs.forEach(input => {
        input.addEventListener('input', function() {
            clearTimeout(autoSaveTimer);
            autoSaveTimer = setTimeout(() => {
                console.log('Auto-saving...');
                showNotification('Changes saved automatically');
            }, 2000);
        });
    });
}

document.addEventListener('DOMContentLoaded', initAutoSave);
