document.addEventListener('DOMContentLoaded', () => {
    // --- 1. SCROLL ANIMATIONS ---
    const observerOptions = {
        threshold: 0.3 // Trigger when 30% of element is visible
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Special trigger for envelope in Section 4
                if (entry.target.id === 'envelope-anim') {
                    setTimeout(() => {
                        entry.target.classList.add('open');
                    }, 500); // Small delay before opening
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-element').forEach(el => observer.observe(el));

    // --- 2. AUDIO HANDLING ---
    const audio = document.getElementById('bg-music');
    const muteBtn = document.getElementById('mute-btn');
    let isPlaying = false;

    // Try to play immediately (often blocked by browser)
    function tryPlayAudio() {
        audio.volume = 0.4; // Soft volume
        audio.play().then(() => {
            isPlaying = true;
            muteBtn.textContent = "🔊";
        }).catch(() => {
            muteBtn.textContent = "🔇";
            // Add a one-time listener to start audio on first tap
            document.body.addEventListener('click', startAudio, { once: true });
        });
    }

    // Attempt play on load
    tryPlayAudio();

    function startAudio() {
        audio.play();
        isPlaying = true;
        muteBtn.textContent = "🔊";
    }

    muteBtn.addEventListener('click', () => {
        if (isPlaying) {
            audio.pause();
            muteBtn.textContent = "🔇";
            isPlaying = false;
        } else {
            audio.play();
            muteBtn.textContent = "🔊";
            isPlaying = true;
        }
    });

    // --- 3. PROPOSAL INTERACTION ---
    // --- 3. PROPOSAL INTERACTION ---
    window.sayYes = function () {
        // Trigger Love Bomb
        for (let i = 0; i < 50; i++) {
            setTimeout(createHeart, i * 30);
        }

        // Wait for heart explosion then scroll
        setTimeout(() => {
            const section3 = document.getElementById('section3');
            if (section3) section3.scrollIntoView({ behavior: 'smooth' });
        }, 1500);
    }

    function createHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.classList.add('floating-heart');

        // Random Position & Animation
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 2 + 3 + 's'; // 3-5s
        heart.style.fontSize = Math.random() * 20 + 20 + 'px'; // 20-40px

        document.body.appendChild(heart);

        // Remove after animation
        setTimeout(() => {
            heart.remove();
        }, 5000);
    }
});
