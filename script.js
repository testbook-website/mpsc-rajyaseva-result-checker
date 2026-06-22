document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('result-form');
    const checkBtn = document.getElementById('check-btn');
    const resultDisplay = document.getElementById('result-display');
    const statusIcon = document.getElementById('status-icon');
    const statusTitle = document.getElementById('status-title');
    const statusMessage = document.getElementById('status-message');
    const resetBtn = document.getElementById('reset-btn');

    // Use the loaded data.js variable
    let qualifiedRolls = typeof qualifiedRollsData !== 'undefined' ? qualifiedRollsData : [];

    // Replace this with your Google Apps Script Web App URL
    const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzb3Z6mnULmDIcXzorTRjduWK4T65VyfuAZgGvN4j1ef886d1OxKmirzziHyYDZr-VIhQ/exec";

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const mobile = document.getElementById('mobile').value;
        const rollNumber = document.getElementById('roll-number').value.trim();

        // UI Loading State
        checkBtn.classList.add('loading');
        checkBtn.disabled = true;

        // Simulate network delay for a realistic feel
        await new Promise(r => setTimeout(r, 1500));

        const isQualified = qualifiedRolls.includes(rollNumber);
        const statusText = isQualified ? "Qualified" : "Not Qualified";

        // Try sending data to Google Sheet
        try {
            // Note: In a real scenario without CORS issues, use fetch(). 
            // no-cors mode is often used for simple form tracking to avoid preflight issues if we don't need to read the response.
            fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: name,
                    mobile: mobile,
                    rollNumber: rollNumber,
                    status: statusText
                })
            });
        } catch (error) {
            console.error("Failed to save to Google Sheets", error);
        }

        // Show result UI
        form.classList.add('hidden');
        resultDisplay.classList.remove('hidden');

        if (isQualified) {
            statusIcon.innerHTML = '✓';
            statusIcon.className = 'status-icon success';
            statusTitle.textContent = 'Congratulations!';
            statusTitle.style.color = 'var(--success)';
            statusMessage.innerHTML = `Hi <strong>${name}</strong>,<br>Your roll number <strong>${rollNumber}</strong> has been found in the qualified list. You have successfully cleared the examination!`;
        } else {
            statusIcon.innerHTML = '✕';
            statusIcon.className = 'status-icon error';
            statusTitle.textContent = 'Better Luck Next Time';
            statusTitle.style.color = 'var(--error)';
            statusMessage.innerHTML = `Hi <strong>${name}</strong>,<br>We could not find your roll number <strong>${rollNumber}</strong> in the qualified list. Don't give up!`;
        }

        checkBtn.classList.remove('loading');
        checkBtn.disabled = false;
    });

    resetBtn.addEventListener('click', () => {
        form.reset();
        resultDisplay.classList.add('hidden');
        form.classList.remove('hidden');
    });
});
