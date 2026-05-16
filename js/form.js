/**
 * Form.js - Wellness Check-in Form Handling
 * Demonstrates POST request using fetch().then().catch()
 */

document.addEventListener('DOMContentLoaded', () => {
    const wellnessForm = document.getElementById('wellness-form');
    const loadingOverlay = document.getElementById('loading-overlay');
    const successMessage = document.getElementById('success-message');
    const submitBtn = document.getElementById('submit-btn');

    if (wellnessForm) {
        wellnessForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Client-side validation
            if (!validateForm(wellnessForm)) {
                return;
            }

            // Show loading state
            loadingOverlay.style.display = 'flex';
            submitBtn.disabled = true;

            // Collect form data
            const formData = new FormData(wellnessForm);
            const data = Object.fromEntries(formData.entries());

            // Add metadata
            data.timestamp = new Date().toISOString();
            data.userId = 1; // Mock user ID

            // Perform POST request
            fetch('https://jsonplaceholder.typicode.com/posts', {
                method: 'POST',
                body: JSON.stringify(data),
                headers: {
                    'Content-type': 'application/json; charset=UTF-8',
                },
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(json => {
                console.log('Success:', json);
                // Artificial delay to show the nice loading state
                setTimeout(() => {
                    loadingOverlay.style.display = 'none';
                    successMessage.style.display = 'block';
                    wellnessForm.reset();
                }, 1500);
            })
            .catch(error => {
                console.error('Error:', error);
                loadingOverlay.style.display = 'none';
                submitBtn.disabled = false;
                alert('Oops! We couldn\'t save your data. Please check your connection and try again.');
            });
        });
    }
});

/**
 * Basic Form Validation
 * @param {HTMLFormElement} form 
 */
function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('[required]');

    inputs.forEach(input => {
        const errorSpan = input.nextElementSibling;
        if (!input.value.trim()) {
            if (errorSpan && errorSpan.classList.contains('error-message')) {
                errorSpan.style.display = 'block';
            }
            input.style.borderColor = 'var(--error)';
            isValid = false;
        } else {
            if (errorSpan && errorSpan.classList.contains('error-message')) {
                errorSpan.style.display = 'none';
            }
            input.style.borderColor = '#ddd';
        }

        // Email specific validation
        if (input.type === 'email' && input.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                if (errorSpan) errorSpan.style.display = 'block';
                input.style.borderColor = 'var(--error)';
                isValid = false;
            }
        }
    });

    return isValid;
}
