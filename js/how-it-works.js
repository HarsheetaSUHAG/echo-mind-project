document.addEventListener('DOMContentLoaded', () => {

    // --- Step 1: Typing Animation ---
    const typingTextElement = document.getElementById('typing-text');
    const textToType = "Today was a tough day. I felt completely overwhelmed at work and couldn't focus. But then I got a call from an old friend, and it really lifted my spirits. It's funny how a small moment can change everything.";
    let charIndex = 0;

    function typeWriter() {
        if (charIndex < textToType.length) {
            typingTextElement.innerHTML += textToType.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, Math.random() * 50 + 20); // Natural typing speed
        }
    }

    // --- Scrollytelling Logic using Intersection Observer ---
    const steps = document.querySelectorAll('.step');
    const visualContents = document.querySelectorAll('.visual-content');
    let hasTyped = false; // To ensure typing animation only runs once

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const stepNumber = entry.target.dataset.step;

                // Make the corresponding visual active
                visualContents.forEach(visual => {
                    visual.classList.remove('active');
                });
                const activeVisual = document.getElementById(`visual-${stepNumber}`);
                if (activeVisual) {
                    activeVisual.classList.add('active');
                }

                // Trigger typing animation for step 1 only when it becomes visible
                if (stepNumber === '1' && !hasTyped) {
                    typeWriter();
                    hasTyped = true;
                }
            }
        });
    }, { threshold: 0.5 }); // Trigger when 50% of the step is visible

    steps.forEach(step => {
        observer.observe(step);
    });
});


// --- Scrollytelling Logic using Intersection Observer ---
const steps = document.querySelectorAll('.step');
const visualContents = document.querySelectorAll('.visual-content');
let hasTyped = false;

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        const stepNumber = entry.target.dataset.step;

        if (entry.isIntersecting) {
            // Highlight the active text step
            entry.target.classList.add('active-step');

            // Make the corresponding visual active
            const activeVisual = document.getElementById(`visual-${stepNumber}`);
            if (activeVisual) {
                activeVisual.classList.add('active');
            }

            // Trigger typing animation for step 1 only when it becomes visible
            if (stepNumber === '1' && !hasTyped) {
                typeWriter();
                hasTyped = true;
            }
        } else {
            // Un-highlight and hide elements when they are not in view
            entry.target.classList.remove('active-step');
            const activeVisual = document.getElementById(`visual-${stepNumber}`);
            if (activeVisual) {
                activeVisual.classList.remove('active');
            }
        }
    });
}, { threshold: 0.5 }); // Trigger when 50% of the step is visible

steps.forEach(step => {
    observer.observe(step);
});