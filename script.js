const loveMessage = "Thank you for coming into my life, baby. 🥺 I never expected someone to make me feel this way the kind where even your simplest smile brightens up my whole day. Thank you for being you, for being real, and for bringing color into days that used to be all gray. I'm not great at expressing my feelings, but I hope you know how much you've impacted me. You're my favorite person, my safe place, and my biggest blessing. Thank you for existing. Thank you for being mine. Iloveyouu 🌸💕";

// ===== DOM Elements =====
const envelope = document.getElementById('envelope');
const letter = document.getElementById('letter');
const messageEl = document.getElementById('message');
const btnReplay = document.getElementById('btnReplay');
const heartsBg = document.getElementById('heartsBg');
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const musicIcon = document.getElementById('musicIcon');

// ===== Floating Hearts Background =====
function createFloatingHearts() {
    if (!heartsBg) return;
    const hearts = ['❤️', '💕', '💖', '💗', '💓', '💝', '🌸', '✨'];
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 5 + 6) + 's';
        heartsBg.appendChild(heart);
        setTimeout(() => heart.remove(), 12000);
    }, 400);
}

// ===== Typing Effect =====
function typeWriter(text, element, speed = 50) {
    let i = 0;
    element.textContent = '';
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// ===== Music Controls =====
function playMusic() {
    if (!bgMusic) return;
    bgMusic.volume = 0.5;
    bgMusic.play().then(() => {
        musicToggle.classList.add('playing');
        musicIcon.textContent = '🔊';
    }).catch((err) => {
        console.warn('Music could not play:', err);
    });
}

function toggleMusic() {
    if (!bgMusic) return;
    if (bgMusic.paused) {
        bgMusic.play().then(() => {
            musicToggle.classList.add('playing');
            musicIcon.textContent = '🔊';
        }).catch((err) => console.warn('Play failed:', err));
    } else {
        bgMusic.pause();
        musicToggle.classList.remove('playing');
        musicIcon.textContent = '🔇';
    }
}

// ===== Open Letter =====
let isOpened = false;

function openLetter(event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }
    if (isOpened) return;
    isOpened = true;

    playMusic();

    envelope.style.opacity = '0';
    envelope.style.transform = 'scale(0.5) rotate(-10deg)';
    envelope.style.transition = 'all 0.5s ease';
    envelope.style.pointerEvents = 'none';

    setTimeout(() => {
        envelope.classList.add('hidden');
        letter.classList.remove('hidden');
        setTimeout(() => {
            letter.classList.add('show');
            typeWriter(loveMessage, messageEl, 40);
        }, 100);
    }, 500);
}

// ===== Replay =====
function replayLetter() {
    location.reload();
}

// ===== Event Listeners =====
document.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();

    if (envelope) {
        envelope.addEventListener('click', openLetter);
        envelope.addEventListener('touchend', (e) => {
            e.preventDefault();
            openLetter(e);
        });
        envelope.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLetter(e);
            }
        });
    }

    if (btnReplay) {
        btnReplay.addEventListener('click', replayLetter);
    }

    if (musicToggle) {
        musicToggle.addEventListener('click', toggleMusic);
        musicToggle.addEventListener('touchend', (e) => {
            e.preventDefault();
            toggleMusic();
        });
    }
});
