// Floating Hearts Background
function createFloatingHearts() {
    const container = document.getElementById('heartsContainer');
    const heartEmojis = ['💕', '💖', '💗', '💓', '💝', '❤️', '💘'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 10 + 10) + 's';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        
        container.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 15000);
    }, 800);
}

// Music Toggle
const musicToggle = document.getElementById('musicToggle');
const bgMusic = document.getElementById('bgMusic');
let isPlaying = false;

musicToggle.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        musicToggle.classList.remove('playing');
    } else {
        bgMusic.play();
        musicToggle.classList.add('playing');
    }
    isPlaying = !isPlaying;
});

// Scroll Animations
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('animate');
            }, index * 100);
        }
    });
}, observerOptions);

// Observe day cards
document.querySelectorAll('.day-card').forEach(card => {
    observer.observe(card);
});

// Observe gallery items
document.querySelectorAll('.gallery-item').forEach(item => {
    observer.observe(item);
});

// Observe proposal section
const proposalContent = document.querySelector('.proposal-content');
if (proposalContent) {
    observer.observe(proposalContent);
}

// Proposal Buttons Logic
const btnYes = document.getElementById('btnYes');
const btnNo = document.getElementById('btnNo');
const celebrationModal = document.getElementById('celebrationModal');
const confettiCanvas = document.getElementById('confettiCanvas');

// Playful "No" button - runs away from cursor
let noButtonMoveCount = 0;

btnNo.addEventListener('mouseenter', () => {
    noButtonMoveCount++;
    
    const maxX = window.innerWidth - btnNo.offsetWidth - 100;
    const maxY = window.innerHeight - btnNo.offsetHeight - 100;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    btnNo.style.position = 'fixed';
    btnNo.style.left = randomX + 'px';
    btnNo.style.top = randomY + 'px';
    btnNo.style.transition = 'all 0.3s ease';
    
    // Make it smaller and change text after a few attempts
    if (noButtonMoveCount === 3) {
        btnNo.textContent = "Really? 🥺";
        btnNo.style.transform = 'scale(0.9)';
    } else if (noButtonMoveCount === 5) {
        btnNo.textContent = "Please? 🥹";
        btnNo.style.transform = 'scale(0.8)';
    } else if (noButtonMoveCount === 7) {
        btnNo.textContent = "Think again 💔";
        btnNo.style.transform = 'scale(0.7)';
    } else if (noButtonMoveCount > 9) {
        btnNo.style.opacity = '0.5';
        btnNo.style.transform = 'scale(0.5)';
    }
});

// Mobile touch support for "No" button
btnNo.addEventListener('touchstart', (e) => {
    e.preventDefault();
    noButtonMoveCount++;
    
    const maxX = window.innerWidth - btnNo.offsetWidth - 50;
    const maxY = window.innerHeight - btnNo.offsetHeight - 50;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    btnNo.style.position = 'fixed';
    btnNo.style.left = randomX + 'px';
    btnNo.style.top = randomY + 'px';
});

// "Yes" button - celebration
btnYes.addEventListener('click', () => {
    celebrationModal.classList.add('active');
    confettiCanvas.classList.add('active');
    
    // Start confetti
    startConfetti();
    
    // Play celebration sound if music is on
    if (isPlaying) {
        bgMusic.volume = 0.3;
    }
    
    // Create heart burst
    createHeartBurst();
    
    // Stop confetti after 5 seconds
    setTimeout(() => {
        stopConfetti();
    }, 5000);
});

// Confetti Animation
let confettiAnimationId;

function startConfetti() {
    const canvas = confettiCanvas;
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const confetti = [];
    const confettiCount = 150;
    const colors = ['#FF69B4', '#FFB6C1', '#FF1493', '#DC143C', '#FFC0CB', '#FF6B9D'];
    
    class Confetto {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height - canvas.height;
            this.size = Math.random() * 8 + 5;
            this.speedY = Math.random() * 3 + 2;
            this.speedX = Math.random() * 2 - 1;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 10 - 5;
        }
        
        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.rotation += this.rotationSpeed;
            
            if (this.y > canvas.height) {
                this.y = -10;
                this.x = Math.random() * canvas.width;
            }
        }
        
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation * Math.PI / 180);
            ctx.fillStyle = this.color;
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            ctx.restore();
        }
    }
    
    for (let i = 0; i < confettiCount; i++) {
        confetti.push(new Confetto());
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        confetti.forEach(confetto => {
            confetto.update();
            confetto.draw();
        });
        
        confettiAnimationId = requestAnimationFrame(animate);
    }
    
    animate();
}

function stopConfetti() {
    cancelAnimationFrame(confettiAnimationId);
    const ctx = confettiCanvas.getContext('2d');
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiCanvas.classList.remove('active');
}

// Heart Burst Effect
function createHeartBurst() {
    const burstContainer = document.querySelector('.celebration-hearts-burst');
    const heartCount = 30;
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.textContent = '💕';
        heart.style.position = 'absolute';
        heart.style.fontSize = Math.random() * 30 + 20 + 'px';
        heart.style.left = '50%';
        heart.style.top = '50%';
        heart.style.transform = 'translate(-50%, -50%)';
        heart.style.pointerEvents = 'none';
        
        const angle = (i / heartCount) * Math.PI * 2;
        const velocity = Math.random() * 200 + 150;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        burstContainer.appendChild(heart);
        
        let posX = 0;
        let posY = 0;
        let opacity = 1;
        let scale = 1;
        
        const animateHeart = () => {
            posX += vx / 60;
            posY += vy / 60;
            opacity -= 0.02;
            scale -= 0.015;
            
            heart.style.transform = `translate(calc(-50% + ${posX}px), calc(-50% + ${posY}px)) scale(${scale})`;
            heart.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animateHeart);
            } else {
                heart.remove();
            }
        };
        
        animateHeart();
    }
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Gallery Image Replacement Instructions
// To replace placeholder images with your actual photos:
// 1. Replace the inline gradient backgrounds with actual image URLs
// 2. Example: style="background-image: url('your-image-url.jpg'); background-size: cover; background-position: center;"
// 3. Or upload images to the same folder and use: style="background-image: url('photo1.jpg');"

// Window Resize Handler
window.addEventListener('resize', () => {
    if (confettiCanvas.classList.contains('active')) {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();
    
    // Add subtle parallax effect to hero
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero-content');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
            hero.style.opacity = 1 - (scrolled / 500);
        }
    });
});

// Easter Egg: Click on hearts in hero for extra animation
document.querySelector('.proposal-hearts')?.addEventListener('click', () => {
    const hearts = document.querySelectorAll('.proposal-heart');
    hearts.forEach((heart, index) => {
        setTimeout(() => {
            heart.style.transform = 'scale(1.5)';
            setTimeout(() => {
                heart.style.transform = 'scale(1)';
            }, 200);
        }, index * 100);
    });
});