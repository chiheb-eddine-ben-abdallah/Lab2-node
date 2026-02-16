// utils/validators.js
// REUSABLE VALIDATION FUNCTIONS
function validateEvent(event) {
    const errors = [];

    // Check title
    if (!event.title || event.title.trim() === '') {
        errors.push('Event title is required');
    } else if (event.title.length > 100) {
        errors.push('Title cannot exceed 100 characters');
    }

    // Check date
    if (!event.date) {
        errors.push('Event date is required');
    } else if (new Date(event.date) <= new Date()) {
        errors.push('Event date must be in the future');
    }

    // Check capacity
    if (!event.capacity || event.capacity < 1) {
        errors.push('Capacity must be at least 1');
    }

    return {
        isValid: errors.length === 0,
        errors: errors
    };
}
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}
function validatePassword(password) {
    if (password.length < 6) {
        return { isValid: false, message: 'Password must be at least 6 characters' };
    }
    return { isValid: true };
}
function validateUsername(username) {
    return /^[a-zA-Z0-9_]{3,20}$/.test(username);
}

function validatePhoneNumber(phone) {
    const cleaned = String(phone).replace(/\s|-/g, '');
    return /^(\+?\d{8,15})$/.test(cleaned);
}

function validateUrl(url) {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
}

// EXPORT these functions so other files can use them
module.exports = {
    validateEvent,
    validateEmail,
    validatePassword
};
module.exports = {
    validateEvent,
    validateEmail,
    validatePassword,
    validateUsername,
    validatePhoneNumber,
    validateUrl
};


function validateUsername(username) {
    // 3–20 chars, letters/numbers/underscore only
    const re = /^[a-zA-Z0-9_]{3,20}$/;
    return re.test(username);
}

function validatePhoneNumber(phone) {
    // Simple international or local formats (e.g. +21612345678, 12345678, +33 6 12 34 56 78)
    const cleaned = String(phone).replace(/\s|-/g, '');
    const re = /^(\+?\d{8,15})$/;
    return re.test(cleaned);
}

function validateUrl(url) {
    try {
        new URL(url); // built-in URL validation
        return true;
    } catch {
        return false;
    }
}
