// validation.js - Validation Module
// All validation business logic - reusable across the app

const ValidationModule = (() => {

    // Validate country name input
    function validateCountryName(name) {
        if (!name || typeof name !== 'string') {
            return { valid: false, message: "❌ Invalid input. Country name must be a non-empty string." };
        }

        const trimmed = name.trim();

        if (trimmed.length === 0) {
            return { valid: false, message: "❌ Country name cannot be empty or whitespace only." };
        }

        if (trimmed.length < 2) {
            return { valid: false, message: "❌ Country name must be at least 2 characters long." };
        }

        if (trimmed.length > 60) {
            return { valid: false, message: "❌ Country name is too long (max 60 characters)." };
        }

        // Only letters, spaces, hyphens, apostrophes allowed
        const nameRegex = /^[a-zA-Z\s\-'\.]+$/;
        if (!nameRegex.test(trimmed)) {
            return { valid: false, message: "❌ Country name can only contain letters, spaces, hyphens, or apostrophes." };
        }

        return { valid: true, message: "✅ Valid country name.", value: toTitleCase(trimmed) };
    }

    // Validate menu option
    function validateMenuOption(input, min, max) {
        if (!input || input.trim() === '') {
            return { valid: false, message: `❌ Please enter a valid option (${min}-${max}).` };
        }

        const num = parseInt(input.trim(), 10);

        if (isNaN(num)) {
            return { valid: false, message: `❌ "${input.trim()}" is not a valid number. Please enter a number between ${min} and ${max}.` };
        }

        if (num < min || num > max) {
            return { valid: false, message: `❌ Option ${num} is out of range. Please enter a number between ${min} and ${max}.` };
        }

        return { valid: true, value: num };
    }

    // Validate dropdown selection
    function validateSelection(value, countries) {
        if (!value || value === '' || value === 'select') {
            return { valid: false, message: "❌ Please select a country from the dropdown." };
        }

        if (!countries.includes(value)) {
            return { valid: false, message: `❌ "${value}" is not a valid country in the list.` };
        }

        return { valid: true, message: "✅ Valid selection." };
    }

    // Helper: Convert string to Title Case using string methods
    function toTitleCase(str) {
        return str
            .toLowerCase()
            .split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    }

    // Check for duplicate
    function isDuplicate(name, countries) {
        return countries.map(c => c.toLowerCase()).includes(name.toLowerCase());
    }

    return { validateCountryName, validateMenuOption, validateSelection, toTitleCase, isDuplicate };
})();
