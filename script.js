// ===========================
// SECRET THOUGHTS FUNCTIONALITY
// ===========================
const secretThoughts = [
    "Maybe we're not meant to be together, but I still want to cherish every moment I have with you. Even if it's only five minutes. Even if there's nothing to say. Even if we just look at each other in silence.",
    "Every time I see you smile, my heart skips a beat. Your happiness is my favorite melody, and I would do anything to keep hearing it. ",
    "I think about you more often than I should. Even in the middle of my busiest days, you somehow find your way into my thoughts. ",
    "Sometimes I catch myself staring at you, mesmerized by the little things you do. The way you laugh, the way you speak, everything about you fascinates me. ",
    "I wish I could freeze time when we're together. Those moments feel like magic, and I never want them to end. ",
    "You make me want to be a better person. Your presence in my life inspires me to grow and become someone worthy of your love. ",
    "I love the way you make me feel safe, even when everything else feels uncertain. With you, I feel like I'm exactly where I'm meant to be. ",
    "When you look at me, I feel like you see parts of me that I didn't even know existed. You make me feel truly understood. ",
    "I find myself wanting to share every little thing with you - every song, every sunset, every random thought that crosses my mind. ",
    "Your voice is my favorite sound. It doesn't matter what you're saying; I could listen to you talk for hours. ",
    "I secretly replay our conversations in my head, smiling at the memories we've created together. Each one is precious to me. ",
    "Sometimes I wonder if you know how much you mean to me. Words feel inadequate to express the depth of what I feel. ",
    "I love how comfortable I feel around you. With you, I can be myself without any pretense or fear of judgment. ",
    "Every moment with you feels like a gift. Even the simple, quiet moments are filled with meaning and warmth. ",
    "You've changed my perspective on love. What I feel for you is deeper and more real than anything I've experienced before. ",
    "Each time I see you i wish I could kiss you, I wish we could come back to the first night."
];

let currentThoughtIndex = 0;
const secretTextElement = document.getElementById('secret-text');
const secretButton = document.getElementById('secret-button');

secretButton.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Move to next thought
    currentThoughtIndex = (currentThoughtIndex + 1) % secretThoughts.length;
    
    // Fade out animation
    secretTextElement.style.opacity = '0';
    secretTextElement.style.transform = 'translateY(10px)';
    
    // Change text and fade in
    setTimeout(() => {
        secretTextElement.textContent = secretThoughts[currentThoughtIndex];
        secretTextElement.style.opacity = '1';
        secretTextElement.style.transform = 'translateY(0)';
    }, 400);
    
    // Button pulse effect
    secretButton.style.transform = 'scale(0.95)';
    setTimeout(() => {
        secretButton.style.transform = 'scale(1)';
    }, 150);
});

// ===========================
// SMOOTH SCROLLING
// ===========================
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

// ===========================
// GALLERY FUNCTIONALITY
// ===========================
const photos = [
    'pictures/Nate.jpg',
    'pictures/nate1.jpg',
    'pictures/nate2.jpg'
];

let currentPhotoIndex = 0;
const photoElement = document.querySelector('.frame-wrapper img');

function showPreviousPhoto() {
    currentPhotoIndex = (currentPhotoIndex - 1 + photos.length) % photos.length;
    updatePhoto();
}

function showNextPhoto() {
    currentPhotoIndex = (currentPhotoIndex + 1) % photos.length;
    updatePhoto();
}

function updatePhoto() {
    photoElement.style.opacity = '0';
    photoElement.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        photoElement.src = photos[currentPhotoIndex];
        photoElement.style.opacity = '1';
        photoElement.style.transform = 'scale(1)';
    }, 300);
}

// ===========================
// ARROW NAVIGATION
// ===========================
const leftArrow = document.querySelector('.arrow-left');
const rightArrow = document.querySelector('.arrow-right');

leftArrow.addEventListener('click', () => {
    showPreviousPhoto();
});

rightArrow.addEventListener('click', () => {
    showNextPhoto();
});

// Keyboard navigation (optional)
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        showPreviousPhoto();
    } else if (e.key === 'ArrowRight') {
        showNextPhoto();
    }
});

// ===========================
// PARALLAX EFFECT ON SCROLL
// ===========================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hearts = document.querySelectorAll('.heart');
    
    hearts.forEach((heart, index) => {
        heart.style.transform = `translateY(${scrolled * (0.3 + index * 0.1)}px)`;
    });
});