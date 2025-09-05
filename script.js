
const moodEmojis = document.querySelectorAll('.mood-emoji');
const moodStatusWrapper = document.getElementById('mood-status-wrapper');
const moodStatusText = document.getElementById('mood-status');

const moodMessages = {
    sad: "It's okay to not be okay. Thank you for acknowledging it.",
    uneasy: "That's a valid feeling. Let's sit with it for a moment.",
    neutral: "Sometimes neutral is a good place to be. A moment of quiet.",
    okay: "Glad to hear things are okay. A moment of simple contentment.",
    happy: "That's wonderful! Hold onto this feeling."
};

moodEmojis.forEach(emoji => {
    emoji.addEventListener('click', () => {
        const selectedMood = emoji.dataset.mood;
        
        moodEmojis.forEach(e => {
            e.style.transform = 'scale(1)';
            e.style.opacity = '0.6';
        });
        
        emoji.style.transform = 'scale(1.2)';
        emoji.style.opacity = '1';
        
        moodStatusText.textContent = moodMessages[selectedMood];
        moodStatusWrapper.style.opacity = '1';
    });
});

// Breathing Circle Logic
const breatheText = document.getElementById('breathe-text');

// The CSS animation (`@keyframes breathe`) is 8 seconds long.
// 0s -> 4s: The circle expands.
// 4s -> 8s: The circle shrinks.
function updateBreatheText() {
    
    // At the start of the 8-second cycle (0s), when expansion begins:
    // Set text to "Breathe In..."
    breatheText.textContent = 'Breathe In...';
    
    // After 4 seconds, when the circle is at its largest and begins to shrink:
    // Set text to "Breathe Out..."
    setTimeout(() => {
        breatheText.textContent = 'Breathe Out...';
    }, 4000); // 4000ms = 4 seconds, perfectly halfway through the animation.
}

updateBreatheText(); 

setInterval(updateBreatheText, 8000);