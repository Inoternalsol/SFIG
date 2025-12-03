// Form validation utilities

export const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
}

export const validatePhone = (phone) => {
    // Accepts formats: (123) 456-7890, 123-456-7890, 1234567890
    const phoneRegex = /^[\d\s\-\(\)]+$/
    return phone.length >= 10 && phoneRegex.test(phone)
}

export const validateRequired = (value) => {
    return value && value.trim().length > 0
}

export const validateMinLength = (value, minLength) => {
    return value && value.trim().length >= minLength
}

export const validateMaxLength = (value, maxLength) => {
    return value && value.trim().length <= maxLength
}

export const validateNumber = (value, min, max) => {
    const num = parseInt(value)
    if (isNaN(num)) return false
    if (min !== undefined && num < min) return false
    if (max !== undefined && num > max) return false
    return true
}

export const getErrorMessage = (field, value, rules = {}) => {
    if (rules.required && !validateRequired(value)) {
        return `${field} is required`
    }

    if (rules.email && value && !validateEmail(value)) {
        return 'Please enter a valid email address'
    }

    if (rules.phone && value && !validatePhone(value)) {
        return 'Please enter a valid phone number'
    }

    if (rules.minLength && value && !validateMinLength(value, rules.minLength)) {
        return `${field} must be at least ${rules.minLength} characters`
    }

    if (rules.maxLength && value && !validateMaxLength(value, rules.maxLength)) {
        return `${field} must be no more than ${rules.maxLength} characters`
    }

    if (rules.number && value && !validateNumber(value, rules.min, rules.max)) {
        if (rules.min !== undefined && rules.max !== undefined) {
            return `${field} must be between ${rules.min} and ${rules.max}`
        }
        return `${field} must be a valid number`
    }

    return ''
}
