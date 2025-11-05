// DOM Elements
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const togglePasswordBtn = document.getElementById('togglePassword');
const rememberMeCheckbox = document.getElementById('rememberMe');

// Password visibility toggle
togglePasswordBtn.addEventListener('click', function() {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);

    // Toggle eye icon (simple approach - you could also swap icons)
    this.style.opacity = type === 'password' ? '1' : '0.7';
});

// Email validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Password validation
function validatePassword(password) {
    return password.length >= 6;
}

// Real-time validation
emailInput.addEventListener('blur', function() {
    if (this.value.trim() === '') {
        emailError.textContent = 'Email is required';
        this.classList.add('error');
    } else if (!validateEmail(this.value)) {
        emailError.textContent = 'Please enter a valid email address';
        this.classList.add('error');
    } else {
        emailError.textContent = '';
        this.classList.remove('error');
    }
});

emailInput.addEventListener('input', function() {
    if (this.classList.contains('error') && validateEmail(this.value)) {
        emailError.textContent = '';
        this.classList.remove('error');
    }
});

passwordInput.addEventListener('blur', function() {
    if (this.value.trim() === '') {
        passwordError.textContent = 'Password is required';
        this.classList.add('error');
    } else if (!validatePassword(this.value)) {
        passwordError.textContent = 'Password must be at least 6 characters';
        this.classList.add('error');
    } else {
        passwordError.textContent = '';
        this.classList.remove('error');
    }
});

passwordInput.addEventListener('input', function() {
    if (this.classList.contains('error') && validatePassword(this.value)) {
        passwordError.textContent = '';
        this.classList.remove('error');
    }
});

// Form submission
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Clear previous errors
    emailError.textContent = '';
    passwordError.textContent = '';
    emailInput.classList.remove('error');
    passwordInput.classList.remove('error');

    let isValid = true;

    // Validate email
    if (emailInput.value.trim() === '') {
        emailError.textContent = 'Email is required';
        emailInput.classList.add('error');
        isValid = false;
    } else if (!validateEmail(emailInput.value)) {
        emailError.textContent = 'Please enter a valid email address';
        emailInput.classList.add('error');
        isValid = false;
    }

    // Validate password
    if (passwordInput.value.trim() === '') {
        passwordError.textContent = 'Password is required';
        passwordInput.classList.add('error');
        isValid = false;
    } else if (!validatePassword(passwordInput.value)) {
        passwordError.textContent = 'Password must be at least 6 characters';
        passwordInput.classList.add('error');
        isValid = false;
    }

    // If form is valid, submit
    if (isValid) {
        const submitBtn = loginForm.querySelector('.btn-login');
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            // Get form data
            const formData = {
                email: emailInput.value,
                password: passwordInput.value,
                rememberMe: rememberMeCheckbox.checked
            };

            console.log('Login form submitted:', formData);

            // Show success message
            showSuccessMessage('Login successful! Redirecting...');

            // In a real application, you would:
            // 1. Send data to your backend API
            // 2. Handle authentication
            // 3. Store auth token
            // 4. Redirect to dashboard

            // Simulate redirect after 1.5 seconds
            setTimeout(() => {
                // window.location.href = '/dashboard';
                console.log('Would redirect to dashboard');
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
            }, 1500);
        }, 1000);
    }
});

// Show success message
function showSuccessMessage(message) {
    // Remove any existing success message
    const existingMessage = document.querySelector('.success-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    // Create and show new message
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = message;

    loginForm.insertBefore(successDiv, loginForm.firstChild);
}

// Social login handlers (for demonstration)
const socialButtons = document.querySelectorAll('.btn-social');
socialButtons.forEach(button => {
    button.addEventListener('click', function() {
        const provider = this.classList.contains('btn-google') ? 'Google' : 'GitHub';
        console.log(`Login with ${provider} clicked`);

        // In a real application, you would:
        // 1. Redirect to OAuth provider
        // 2. Handle OAuth callback
        // 3. Authenticate user

        alert(`${provider} login would be initiated here.\n\nIn a production app, this would redirect to ${provider}'s OAuth flow.`);
    });
});

// Forgot password handler
const forgotPasswordLink = document.querySelector('.forgot-password');
forgotPasswordLink.addEventListener('click', function(e) {
    e.preventDefault();
    console.log('Forgot password clicked');

    // In a real application, you would:
    // 1. Show a modal or redirect to password reset page
    // 2. Collect user's email
    // 3. Send password reset link

    alert('Password reset functionality would be implemented here.\n\nIn a production app, this would open a password reset form or modal.');
});

// Sign up link handler
const signupLink = document.querySelector('.signup-link a');
signupLink.addEventListener('click', function(e) {
    e.preventDefault();
    console.log('Sign up clicked');

    // In a real application, you would redirect to signup page
    alert('Sign up functionality would be implemented here.\n\nIn a production app, this would redirect to the registration page.');
});

// Check for saved email (Remember Me feature)
window.addEventListener('load', function() {
    const savedEmail = localStorage.getItem('rememberedEmail');
    if (savedEmail) {
        emailInput.value = savedEmail;
        rememberMeCheckbox.checked = true;
    }
});

// Save email if Remember Me is checked
rememberMeCheckbox.addEventListener('change', function() {
    if (this.checked && emailInput.value) {
        localStorage.setItem('rememberedEmail', emailInput.value);
    } else {
        localStorage.removeItem('rememberedEmail');
    }
});
