
        // Set current time in milliseconds
        document.addEventListener('DOMContentLoaded', function() {
            const timeElement = document.querySelector('[data-testid="test-user-time"]');
            if (timeElement) {
                timeElement.textContent = `Current time: ${Date.now()} ms`;
            }
        });