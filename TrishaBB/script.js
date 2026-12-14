// ===== Love Message (PALITAN MO ITO) =====
const loveMessage = "Salamat kasi dumating ka sa buhay ko. 🥺 Hindi ko inexpect na may taong magpaparamdam sa akin ng ganito  yung tipong kahit simpleng ngiti mo lang, gumagaan na agad ang araw ko. Salamat sa pagiging ikaw, sa pagiging totoo, at sa pagbibigay ng kulay sa mga araw ko na dati ay puro gray lang. Hindi man ako magaling magsabi ng nararamdaman, pero sana malaman mo na sobrang laki ng naging epekto mo sa akin. Thank you for existing. Thank you for being you. Iloveyou Baby 🌸💕";

// ===== Floating Hearts Background =====
function createFloatingHearts() {
    const container = document.getElementById('heartsBg');
    if (!container) return;
    
    const hearts = ['❤️', '💕', '💖', '💗', '💓', '💝', '🌸', '✨'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 5 + 6) + 's';
        container.appendChild(heart);
        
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

// ===== Open Envelope =====
let isOpened = false;

function openLetter(event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }
    
    if (isOpened) return;
    isOpened = true;
    
    const envelope = document.getElementById('envelope');
    const letter = document.getElementById('letter');
    const messageEl = document.getElementById('message');
    
    if (!envelope || !letter) return;
    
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
    
    const envelope = document.getElementById('envelope');
    const btnReplay = document.getElementById('btnReplay');
    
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
});