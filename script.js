/* Name          : Kalyan Teja Rayapati

     starting date : 21/11/25

     Assignment    : Assignment 2

     Subject       : Web design and development*/

// 100SMILES Dental Care - Main JavaScript File

// Scroll Progress Indicator - Updates progress bar at top of page based on scroll position
function updateScrollProgress() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop; // Current scroll position
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight; // Total scrollable height
    const scrollProgress = (scrollTop / scrollHeight) * 100; // Calculate percentage
    document.documentElement.style.setProperty('--scroll-progress', scrollProgress + '%'); // Update CSS variable
}

// Listen for scroll events and update progress bar
window.addEventListener('scroll', updateScrollProgress);
updateScrollProgress(); // Initial call to set progress on page load

// Smooth scroll for anchor links - Enables smooth scrolling when clicking internal page links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault(); // Prevent default jump behavior
        const target = document.querySelector(this.getAttribute('href')); // Find target element
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth', // Smooth scroll animation
                block: 'start'
            });
        }
    });
});

// Mobile Navigation Toggle - Handles hamburger menu for mobile devices
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger'); // Hamburger menu icon
    const navMenu = document.querySelector('.nav-menu'); // Navigation menu

    // Toggle menu visibility when hamburger is clicked
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active'); // Add/remove 'active' class to show/hide menu
        });

        // Close menu when clicking on a link - Improves UX on mobile
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active'); // Hide menu after navigation
            });
        });
    }

    // Insurance details toggle - Shows/hides insurance provider field based on radio selection
    const insuranceRadios = document.querySelectorAll('input[name="insurance"]');
    const insuranceDetails = document.getElementById('insuranceDetails');

    if (insuranceRadios.length > 0 && insuranceDetails) {
        insuranceRadios.forEach(radio => {
            radio.addEventListener('change', function() {
                if (this.value === 'yes') {
                    insuranceDetails.style.display = 'block'; // Show insurance provider field
                } else {
                    insuranceDetails.style.display = 'none'; // Hide field
                    document.getElementById('insuranceProvider').value = ''; // Clear value
                }
            });
        });
    }

    // Set minimum date for preferred date field - Prevents selecting past dates
    const preferredDate = document.getElementById('preferredDate');
    if (preferredDate) {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0'); // Format month with leading zero
        const day = String(today.getDate()).padStart(2, '0'); // Format day with leading zero
        preferredDate.min = `${year}-${month}-${day}`; // Set minimum date to today
    }

    // Form Validation - Handles form submission and validation
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent default form submission
            
            // Validate all form fields before submission
            if (validateForm()) {
                // Show success message if validation passes
                const successMessage = document.getElementById('formSuccess');
                if (successMessage) {
                    successMessage.style.display = 'block';
                    bookingForm.reset(); // Clear all form fields
                    // Reset min date after form reset to ensure it's still set correctly
                    if (preferredDate) {
                        const today = new Date();
                        const year = today.getFullYear();
                        const month = String(today.getMonth() + 1).padStart(2, '0');
                        const day = String(today.getDate()).padStart(2, '0');
                        preferredDate.min = `${year}-${month}-${day}`;
                    }
                    bookingForm.scrollIntoView({ behavior: 'smooth', block: 'start' }); // Scroll to form
                    
                    // Hide success message after 10 seconds
                    setTimeout(function() {
                        successMessage.style.display = 'none';
                    }, 10000);
                }
            }
        });
    }
});

// Form Validation Functions - Validates all form fields before submission
function validateForm() {
    let isValid = true; // Track overall form validity
    
    // Clear previous errors before re-validating
    clearErrors();
    
    // Validate First Name - Must not be empty and at least 2 characters
    const firstName = document.getElementById('firstName');
    if (!firstName.value.trim()) {
        showError('firstName', 'First name is required');
        isValid = false;
    } else if (firstName.value.trim().length < 2) {
        showError('firstName', 'First name must be at least 2 characters');
        isValid = false;
    }
    
    // Validate Last Name - Must not be empty and at least 2 characters
    const lastName = document.getElementById('lastName');
    if (!lastName.value.trim()) {
        showError('lastName', 'Last name is required');
        isValid = false;
    } else if (lastName.value.trim().length < 2) {
        showError('lastName', 'Last name must be at least 2 characters');
        isValid = false;
    }
    
    // Validate Email - Must match email format pattern
    const email = document.getElementById('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Email validation regex pattern
    if (!email.value.trim()) {
        showError('email', 'Email address is required');
        isValid = false;
    } else if (!emailRegex.test(email.value)) {
        showError('email', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate Phone - Must contain only digits, spaces, dashes, plus, and parentheses, minimum 8 digits
    const phone = document.getElementById('phone');
    const phoneRegex = /^[\d\s\-\+\(\)]+$/; // Phone validation regex pattern
    if (!phone.value.trim()) {
        showError('phone', 'Phone number is required');
        isValid = false;
    } else if (!phoneRegex.test(phone.value) || phone.value.replace(/\D/g, '').length < 8) {
        showError('phone', 'Please enter a valid phone number');
        isValid = false;
    }
    
    // Validate Date of Birth
    const dateOfBirth = document.getElementById('dateOfBirth');
    if (!dateOfBirth.value) {
        showError('dateOfBirth', 'Date of birth is required');
        isValid = false;
    } else {
        const birthDate = new Date(dateOfBirth.value);
        const today = new Date();
        const age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        
        if (age < 0 || age > 120) {
            showError('dateOfBirth', 'Please enter a valid date of birth');
            isValid = false;
        }
    }
    
    // Validate Appointment Type
    const appointmentType = document.getElementById('appointmentType');
    if (!appointmentType.value) {
        showError('appointmentType', 'Please select an appointment type');
        isValid = false;
    }
    
    // Validate Preferred Date
    const preferredDate = document.getElementById('preferredDate');
    if (!preferredDate.value) {
        showError('preferredDate', 'Preferred date is required');
        isValid = false;
    } else {
        const selectedDate = new Date(preferredDate.value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            showError('preferredDate', 'Preferred date cannot be in the past');
            isValid = false;
        }
    }
    
    // Validate Preferred Time
    const preferredTime = document.getElementById('preferredTime');
    if (!preferredTime.value) {
        showError('preferredTime', 'Please select a preferred time');
        isValid = false;
    }
    
    // Validate Terms Agreement
    const agreeTerms = document.getElementById('agreeTerms');
    if (!agreeTerms.checked) {
        showError('agreeTerms', 'You must agree to the terms and conditions');
        isValid = false;
    }
    
    return isValid;
}

// Show Error Function - Displays error message and adds error styling to field
function showError(fieldId, message) {
    const field = document.getElementById(fieldId); // Get the input field
    const errorElement = document.getElementById(fieldId + 'Error'); // Get error message element
    
    if (field) {
        field.classList.add('error'); // Add error class for red border styling
    }
    
    if (errorElement) {
        errorElement.textContent = message; // Display error message
    }
}

// Clear Errors Function - Removes all error styling and messages from form
function clearErrors() {
    const errorFields = document.querySelectorAll('.error'); // Find all fields with error class
    errorFields.forEach(field => {
        field.classList.remove('error'); // Remove error styling
    });
    
    const errorMessages = document.querySelectorAll('.error-message'); // Find all error message elements
    errorMessages.forEach(message => {
        message.textContent = ''; // Clear error messages
    });
}

// Add visual feedback for form fields
function addFieldFeedback() {
    const formFields = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');
    formFields.forEach(field => {
        field.addEventListener('blur', function() {
            if (this.value.trim() !== '') {
                this.classList.add('filled');
            } else {
                this.classList.remove('filled');
            }
        });
        
        field.addEventListener('input', function() {
            if (this.classList.contains('error') && this.value.trim() !== '') {
                // Clear error on input
                this.classList.remove('error');
                const errorElement = document.getElementById(this.id + 'Error');
                if (errorElement) {
                    errorElement.textContent = '';
                }
            }
        });
    });
}

// Real-time validation for some fields
document.addEventListener('DOMContentLoaded', function() {
    addFieldFeedback();
    
    const firstName = document.getElementById('firstName');
    const lastName = document.getElementById('lastName');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    
    if (firstName) {
        firstName.addEventListener('blur', function() {
            if (this.value.trim() && this.value.trim().length < 2) {
                showError('firstName', 'First name must be at least 2 characters');
            } else if (this.value.trim()) {
                clearFieldError('firstName');
            }
        });
    }
    
    if (lastName) {
        lastName.addEventListener('blur', function() {
            if (this.value.trim() && this.value.trim().length < 2) {
                showError('lastName', 'Last name must be at least 2 characters');
            } else if (this.value.trim()) {
                clearFieldError('lastName');
            }
        });
    }
    
    if (email) {
        email.addEventListener('blur', function() {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (this.value.trim() && !emailRegex.test(this.value)) {
                showError('email', 'Please enter a valid email address');
            } else if (this.value.trim() && emailRegex.test(this.value)) {
                clearFieldError('email');
            }
        });
    }
    
    if (phone) {
        phone.addEventListener('blur', function() {
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            if (this.value.trim() && (!phoneRegex.test(this.value) || this.value.replace(/\D/g, '').length < 8)) {
                showError('phone', 'Please enter a valid phone number');
            } else if (this.value.trim() && phoneRegex.test(this.value) && this.value.replace(/\D/g, '').length >= 8) {
                clearFieldError('phone');
            }
        });
    }
});

function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + 'Error');
    
    if (field) {
        field.classList.remove('error');
    }
    
    if (errorElement) {
        errorElement.textContent = '';
    }
}

