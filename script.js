

    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const messageElement = document.querySelector('.message');

    messageElement.textContent = ''; // Clear previous messages
    messageElement.classList.remove('error');

    // Basic validation
    if (password !== confirmPassword) {
        messageElement.textContent = 'Passwords do not match.';
        messageElement.classList.add('error');
        return;
    }

    if (password.length < 6) {
        messageElement.textContent = 'Password must be at least 6 characters long.';
        messageElement.classList.add('error');
        return;
    }

    // Simulate form submission (in a real application, you'd send this to a server)
    console.log('Form submitted:', { username, email, password });
    messageElement.textContent = 'Sign up successful!';
    this.reset(); // Clear the form
    // Redirect to home page after successful signup
    window.location.href = 'home.html';



// Function to validate email format
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Function to validate password (at least 6 characters)
function validatePassword(password) {
    return password.length >= 6;
}

// Add event listeners for real-time validation
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form'); // Works for both forms
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    
    // Real-time email validation
    emailInput.addEventListener('blur', function() {
        if (!validateEmail(emailInput.value)) {
            alert('Please enter a valid email address.');
            emailInput.focus();
        }
    });
    
    // Real-time password validation (only for registration)
    if (passwordInput && document.title === 'Registration') {
        passwordInput.addEventListener('blur', function() {
            if (!validatePassword(passwordInput.value)) {
                alert('Password must be at least 6 characters long.');
                passwordInput.focus();
            }
        });
    }
    
    // Form submission validation
    form.addEventListener('submit', function(event) {
        let isValid = true;
        
        if (!emailInput.value || !validateEmail(emailInput.value)) {
            alert('Valid email is required.');
            isValid = false;
        }
        
        if (!passwordInput.value) {
            alert('Password is required.');
            isValid = false;
        } else if (document.title === 'Registration' && !validatePassword(passwordInput.value)) {
            alert('Password must be at least 6 characters long.');
            isValid = false;
        }
        
        if (document.title === 'Registration') {
            const nameInput = document.getElementById('name');
            if (!nameInput.value) {
                alert('Name is required.');
                isValid = false;
            }
        }
        
        if (!isValid) {
            event.preventDefault(); // Prevent submission
        }
    });
});
