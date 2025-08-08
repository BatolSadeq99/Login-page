// DOM element references
const registerPage = document.getElementById('register-page');
const loginPage = document.getElementById('login-page');
const profilePage = document.getElementById('profile-page');
const messageBox = document.getElementById('message-box');
const messageText = document.getElementById('message-text');

// Form and button references
const registerForm = document.getElementById('register-form');
const loginForm = document.getElementById('login-form');
const logoutBtn = document.getElementById('logout-btn');

// Input references
const registerNameInput = document.getElementById('register-name');
const registerEmailInput = document.getElementById('register-email');
const registerPasswordInput = document.getElementById('register-password');
const loginEmailInput = document.getElementById('login-email');
const loginPasswordInput = document.getElementById('login-password');

// Profile display references
const profileName = document.getElementById('profile-name');
const profileEmail = document.getElementById('profile-email');

/**
 * A function to show a specific page and hide all others.
 * @param {string} pageId - The ID of the page to show.
 */
const showPage = (pageId) => {
    // Hide all pages first
    registerPage.classList.add('hidden');
    loginPage.classList.add('hidden');
    profilePage.classList.add('hidden');

    // Then show the requested page
    document.getElementById(pageId).classList.remove('hidden');
};

/**
 * Displays a message in the message box.
 * @param {string} message - The message text.
 * @param {string} type - 'success' or 'error'.
 */
const showMessage = (message, type) => {
    messageText.textContent = message;
    messageBox.classList.remove('hidden', 'bg-red-100', 'text-red-700', 'bg-green-100', 'text-green-700');
    if (type === 'error') {
        messageBox.classList.add('bg-red-100', 'text-red-700');
    } else if (type === 'success') {
        messageBox.classList.add('bg-green-100', 'text-green-700');
    }
    setTimeout(() => {
        messageBox.classList.add('hidden');
    }, 5000); // Hide after 5 seconds
};

/**
 * Handles the user registration process.
 * @param {Event} event - The form submission event.
 */
const handleRegister = (event) => {
    event.preventDefault(); // Prevent page reload

    const name = registerNameInput.value.trim();
    const email = registerEmailInput.value.trim();
    const password = registerPasswordInput.value.trim();

    if (!name || !email || !password) {
        showMessage('Please fill in all fields.', 'error');
        return;
    }

    // Get existing users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];

    // Check if email already exists
    const emailExists = users.some(user => user.email === email);
    if (emailExists) {
        showMessage('This email is already registered. Please log in or use a different email.', 'error');
        return;
    }

    // Create new user object
    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    // Reset form and show success message
    registerForm.reset();
    showMessage('Registration successful! You can now log in.', 'success');
    showPage('login-page');
};

/**
 * Handles the user login process.
 * @param {Event} event - The form submission event.
 */
const handleLogin = (event) => {
    event.preventDefault(); // Prevent page reload

    const email = loginEmailInput.value.trim();
    const password = loginPasswordInput.value.trim();

    if (!email || !password) {
        showMessage('Please enter both email and password.', 'error');
        return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];

    // Find the user with matching email and password
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        // Store logged-in user in sessionStorage (clears on browser close)
        sessionStorage.setItem('loggedInUser', JSON.stringify(user));

        // Clear login form
        loginForm.reset();

        // Display profile page
        displayUserProfile(user);
        showPage('profile-page');
    } else {
        showMessage('Invalid email or password.', 'error');
    }
};

/**
 * Handles the user logout process.
 */
const handleLogout = () => {
    sessionStorage.removeItem('loggedInUser'); // Clear the session
    showMessage('You have been logged out.', 'success');
    showPage('login-page');
};

/**
 * Displays the user's information on the profile page.
 * @param {object} user - The user object to display.
 */
const displayUserProfile = (user) => {
    profileName.textContent = user.name;
    profileEmail.textContent = user.email;
};

// Event listeners
registerForm.addEventListener('submit', handleRegister);
loginForm.addEventListener('submit', handleLogin);
logoutBtn.addEventListener('click', handleLogout);

// Navigation links
document.getElementById('show-login').addEventListener('click', (e) => {
    e.preventDefault();
    showPage('login-page');
});
document.getElementById('show-register').addEventListener('click', (e) => {
    e.preventDefault();
    showPage('register-page');
});

// Initial check on page load to see if a user is already logged in
document.addEventListener('DOMContentLoaded', () => {
    const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
    if (loggedInUser) {
        displayUserProfile(loggedInUser);
        showPage('profile-page');
    } else {
        showPage('register-page');
    }
});
