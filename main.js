document.addEventListener('DOMContentLoaded', () => {
    const numbersContainer = document.getElementById('numbers-container');
    const generateButton = document.getElementById('generate-button');
    const themeToggleButton = document.getElementById('theme-toggle');
    const body = document.body;

    // --- Theme Switching Logic ---
    const applyTheme = (theme) => {
        body.classList.remove('light-mode', 'dark-mode');
        body.classList.add(theme);
        localStorage.setItem('theme', theme);
    };

    themeToggleButton.addEventListener('click', () => {
        const currentTheme = body.classList.contains('dark-mode') ? 'light-mode' : 'dark-mode';
        applyTheme(currentTheme);
    });

    // Apply saved theme on load
    const savedTheme = localStorage.getItem('theme') || 'light-mode';
    applyTheme(savedTheme);


    // --- Lotto Number Generator Logic ---
    const generateNumbers = () => {
        const numbers = new Set();
        while (numbers.size < 6) {
            const randomNumber = Math.floor(Math.random() * 45) + 1;
            numbers.add(randomNumber);
        }
        return Array.from(numbers).sort((a, b) => a - b);
    };

    const displayNumbers = (numbers) => {
        numbersContainer.innerHTML = '';
        for (const number of numbers) {
            const numberElement = document.createElement('div');
            numberElement.className = 'number';
            numberElement.textContent = number;
            numbersContainer.appendChild(numberElement);
        }
    };

    generateButton.addEventListener('click', () => {
        const numbers = generateNumbers();
        displayNumbers(numbers);
    });

    // Initial generation of numbers on page load
    displayNumbers(generateNumbers());
});
