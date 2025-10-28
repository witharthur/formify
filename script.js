const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const successMessage = document.getElementById('successMessage');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showError(input, errorId, message) {
    const errorElement = document.getElementById(errorId);
    errorElement.textContent = message;
    errorElement.classList.add('show');
    input.classList.add('error');
}

function clearError(input, errorId) {
    const errorElement = document.getElementById(errorId);
    errorElement.classList.remove('show');
    input.classList.remove('error');
}

function validateName() {
    const value = nameInput.value.trim();
    
    if (value === '') {
        showError(nameInput, 'nameError', 'Name is required');
        return false;
    }
    
    if (value.length < 2) {
        showError(nameInput, 'nameError', 'Name must be at least 2 characters long');
        return false;
    }

    clearError(nameInput, 'nameError');
    return true;
}

function validateEmail() {
    const value = emailInput.value.trim();
    
    if (value === '') {
        showError(emailInput, 'emailError', 'Email is required');
        return false;
    }
    
    if (!emailRegex.test(value)) {
        showError(emailInput, 'emailError', 'Please enter a valid email address');
        return false;
    }

    clearError(emailInput, 'emailError');
    return true;
}

function validateMessage() {
    const value = messageInput.value.trim();
    
    if (value === '') {
        showError(messageInput, 'messageError', 'Message is required');
        return false;
    }
    
    if (value.length < 10) {
        showError(messageInput, 'messageError', 'Message must be at least 10 characters long');
        return false;
    }

    clearError(messageInput, 'messageError');
    return true;
}

nameInput.addEventListener('blur', validateName);
emailInput.addEventListener('blur', validateEmail);
messageInput.addEventListener('blur', validateMessage);

nameInput.addEventListener('input', () => {
    if (nameInput.classList.contains('error')) {
        validateName();
    }
});

emailInput.addEventListener('input', () => {
    if (emailInput.classList.contains('error')) {
        validateEmail();
    }
});

messageInput.addEventListener('input', () => {
    if (messageInput.classList.contains('error')) {
        validateMessage();
    }
});

form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    successMessage.classList.remove('show');

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    if (isNameValid && isEmailValid && isMessageValid) {
        successMessage.classList.add('show');
        form.reset();
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 5000);
    }
});