let noClickCount = 0;

function showEnvelope() {
    const introScreen = document.getElementById('introScreen');
    const envelopeWrapper = document.getElementById('envelopeWrapper');
    
    // Fade out intro
    introScreen.style.opacity = '0';
    introScreen.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        introScreen.style.display = 'none';
        envelopeWrapper.style.display = 'flex';
        
        // Fade in envelope
        setTimeout(() => {
            envelopeWrapper.style.opacity = '1';
        }, 50);
    }, 500);
}

function openEnvelope() {
    const envelope = document.querySelector('.envelope');
    const envelopeWrapper = document.getElementById('envelopeWrapper');
    const cardContainer = document.getElementById('cardContainer');
    
    // Add opening animation
    envelope.classList.add('opening');
    
    // Wait for animation, then show card
    setTimeout(() => {
        envelopeWrapper.style.opacity = '0';
        envelopeWrapper.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            envelopeWrapper.style.display = 'none';
            cardContainer.style.display = 'flex';
        }, 500);
    }, 800);
}

const noMessages = [
    "are you sure? 🥺",
    "please? it'll be fun! 💝",
    "i promise it'll be special 🌸",
    "the yes button looks nice... 😊",
    "pretty please? 💕",
    "just one chance? 🌹",
    "i won't give up! 💖",
    "you know you want to... 😄",
    "please please please? 🙏",
    "okay fine, i'll take that as a yes! 💫"
];

// Array of meme/image URLs - you can replace these with your own images
const memeImages = [
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbG9pbnduZjBpNDI1NWN2djBtM3Q3YzhjdTVpdDlybnhsNm03aG0waSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/98MaHVwJOmWMz4cz1K/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcnpwcmlnM24yYnFxaDJ1Y20xaTNzMnc5eXhpODR5MnBlYzVmMXN3ZyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/aWMJvA76tNnBR9gkpT/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcnpwcmlnM24yYnFxaDJ1Y20xaTNzMnc5eXhpODR5MnBlYzVmMXN3ZyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/OBNZCbTy1s8u8i7Wre/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdHRqNGhibW5wM3dmbzczZHd6b2F6M2VkeHcxdHUzeXRmZG9lb29sdSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/901mxGLGQN2PyCQpoc/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExb2NqN2k4MTc0emV3dndoZ3V3ZnRmb2ZrdGN0cDV0dng0czFwYWdiaCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/edx4Z0hj7sqkaJOJSe/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExb2NqN2k4MTc0emV3dndoZ3V3ZnRmb2ZrdGN0cDV0dng0czFwYWdiaCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/7rBemb9RiAEtW/giphy.gif",
];

// Different text for each meme
const memeTexts = [
    "Please, Baby? 🥺",
    "Masaya to promiseee! �",
    "Please, Pretty? 🍒",
    "Come on... just say yes! 😊",
    "I'm getting angry already! 😤",
    "JUST SAY YES! NO MORE NO! 😠"
];

// Make No button run away on hover
function makeNoButtonRunAway() {
    const noBtn = document.querySelector('.no-btn');
    
    noBtn.addEventListener('mouseenter', () => {
        if (noClickCount > 0) {
            const card = document.querySelector('.card');
            const cardRect = card.getBoundingClientRect();
            const btnRect = noBtn.getBoundingClientRect();
            
            // Calculate random position within the card
            const maxX = cardRect.width - btnRect.width - 40;
            const maxY = cardRect.height - btnRect.height - 40;
            
            const randomX = Math.random() * maxX - (btnRect.left - cardRect.left);
            const randomY = Math.random() * maxY - (btnRect.top - cardRect.top);
            
            noBtn.style.position = 'relative';
            noBtn.style.left = randomX + 'px';
            noBtn.style.top = randomY + 'px';
            noBtn.style.transition = 'all 0.3s ease';
        }
    });
}

function handleYes() {
    // Hide the title, message, buttons, and dare text
    const titleWrapper = document.querySelector('.title-wrapper');
    const message = document.querySelector('.message');
    const buttons = document.querySelector('.buttons');
    const emojiHeart = document.querySelector('.emoji-heart');
    const dareText = document.querySelector('.dare-text');
    
    if (titleWrapper) titleWrapper.style.opacity = '0';
    if (message) message.style.opacity = '0';
    if (buttons) buttons.style.opacity = '0';
    if (emojiHeart) emojiHeart.style.opacity = '0';
    if (dareText) dareText.style.opacity = '0';
    
    setTimeout(() => {
        if (titleWrapper) titleWrapper.style.display = 'none';
        if (message) message.style.display = 'none';
        if (buttons) buttons.style.display = 'none';
        if (emojiHeart) emojiHeart.style.display = 'none';
        if (dareText) dareText.style.display = 'none';
        
        // Show the bouquet first
        showSunflowerBouquet();
    }, 500);
    
    // Start continuous confetti
    startContinuousConfetti();
}

function showSunflowerBouquet() {
    // Create bouquet popup
    const bouquet = document.createElement('div');
    bouquet.className = 'bouquet-popup';
    bouquet.innerHTML = `
        <div class="bouquet-content">
            <img src="https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3cXhsdTZnZmE0c2VzdHlzbjJrYmV5Z3FmZDF3ZjFramR3NjV0emxobSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/QsomqbDcRm9xMFxJMu/giphy.gif" alt="For you!" class="bouquet-gif">
            <p class="bouquet-text">This is for you, Lk! 💕</p>
            <button class="btn close-bouquet-btn" onclick="closeBouquetAndShowMessage()">Thank you</button>
        </div
    `;
    document.body.appendChild(bouquet);
    
    // Fade in
    setTimeout(() => {
        bouquet.style.opacity = '1';
    }, 10);
}

function closeBouquetAndShowMessage() {
    const bouquet = document.querySelector('.bouquet-popup');
    if (bouquet) {
        bouquet.style.opacity = '0';
        setTimeout(() => {
            bouquet.remove();
            
            // Show "You're welcome" popup first
            showWelcomePopup();
            
            // Wait for welcome popup to disappear, then show celebration message
            setTimeout(() => {
                // Confetti is already continuously falling
                
                // Now show the celebration message
                const response = document.getElementById('response');
                response.className = 'response success celebration';
                response.style.display = 'block';
                response.innerHTML = `
                    <h2 class="celebration-title">Thank You for saying Yes, Babyy!<br>Happy Valentine's Day!!</h2>
                    
                    <p class="photos-intro">Here are some of our favorite moments together</p>
                    
                    <div class="photo-carousel">
                        <div class="carousel-container">
                            <img src="pic1.jpg" alt="Us Together" class="photo-frame active">
                            <img src="pic2.jpg" alt="Us Together" class="photo-frame">
                            <img src="pics.jpg" alt="Us Together" class="photo-frame">
                            <video class="photo-frame" controls>
                                <source src="vid1.mp4" type="video/mp4">
                            </video>
                            <video class="photo-frame" controls>
                                <source src="vid2.mp4" type="video/mp4">
                            </video>
                            <video class="photo-frame" controls>
                                <source src="vid3.mp4" type="video/mp4">
                            </video>
                        </div>
                        <div class="carousel-dots">
                            <span class="dot active" onclick="showPhoto(0)"></span>
                            <span class="dot" onclick="showPhoto(1)"></span>
                            <span class="dot" onclick="showPhoto(2)"></span>
                            <span class="dot" onclick="showPhoto(3)"></span>
                            <span class="dot" onclick="showPhoto(4)"></span>
                            <span class="dot" onclick="showPhoto(5)"></span>
                        </div>
                        <p class="swipe-text">← Swipe to see more →</p>
                    </div>
                    
                    <div class="special-message">
                        <p class="message-text">
                            Happy Valentine's Day, Babyy! I just want to say thank you for saying yes to my invitation (kahit planado na talaga). It really makes me happy lang to make a invitation like this for my Wonderful Girl hehehe. I'm excited that we get to spend our first Valentine's together. I'm looking forward to getting to know you more, sharing laughs, and just enjoying the day with you. No matter what we do, I'm just glad I'll be with you. See youuuuu!!
                        </p>
                    </div>
                `;
                
                // Initialize carousel
                initCarousel();
                
                // Fade in the new message
                setTimeout(() => {
                    response.style.opacity = '1';
                }, 50);
            }, 3800); // Show after welcome popup disappears (3500ms + 300ms fade)
        }, 300);
    }
}

function showWelcomePopup() {
    const welcome = document.createElement('div');
    welcome.className = 'welcome-popup';
    welcome.innerHTML = `
        <div class="welcome-content">
            <img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbW56N2hjNms2MG5mMHpoM21hb3g0eDRsODcwZ2c2YXgxdGRxbTFxciZlcD12MV9naWZzX3NlYXJjaCZjdD1n/KI5JqBqOKCPjG/giphy.gif" alt="welcome" class="welcome-gif">
            <h2 class="welcome-text">You're welcome!!</h2>
        </div>
    `;
    document.body.appendChild(welcome);
    
    // Fade in
    setTimeout(() => {
        welcome.style.opacity = '1';
    }, 10);
    
    // Auto close after 3.5 seconds
    setTimeout(() => {
        welcome.style.opacity = '0';
        setTimeout(() => {
            welcome.remove();
        }, 300);
    }, 3500);
}

function showMemePopup() {
    const memeIndex = (noClickCount - 1) % memeImages.length;
    
    // Create popup overlay
    const popup = document.createElement('div');
    popup.className = 'meme-popup';
    popup.innerHTML = `
        <div class="meme-content">
            <img src="${memeImages[memeIndex]}" alt="Please say yes!" class="meme-image">
            <p class="meme-text">${memeTexts[memeIndex]}</p>
        </div>
    `;
    document.body.appendChild(popup);
    
    // Fade in
    setTimeout(() => {
        popup.style.opacity = '1';
    }, 10);
    
    // Auto close after 2 seconds
    setTimeout(() => {
        closeMemePopup();
    }, 2000);
}

function closeMemePopup() {
    const popup = document.querySelector('.meme-popup');
    if (popup) {
        popup.style.opacity = '0';
        setTimeout(() => {
            popup.remove();
        }, 300);
    }
}

function handleNo() {
    const response = document.getElementById('response');
    const noBtn = document.querySelector('.no-btn');
    const yesBtn = document.querySelector('.yes-btn');
    
    noClickCount++;
    
    // After 6th click, hide No button permanently
    if (noClickCount >= 6) {
        showMemePopup();
        noBtn.style.display = 'none';
        
        // Make Yes button much bigger
        yesBtn.style.transform = 'scale(2)';
        yesBtn.style.transition = 'transform 0.5s ease';
        
        response.className = 'response info';
        response.innerHTML = `<p>no more "no"! only yes now! 😤</p>`;
        return;
    }
    
    // Show meme popup every click
    showMemePopup();
    
    // Show message
    response.className = 'response info';
    response.innerHTML = `<p>${noMessages[Math.min(noClickCount - 1, noMessages.length - 1)]}</p>`;
    
    // Move No button to random position (keep same size)
    const maxX = 200;
    const maxY = 150;
    
    const randomX = (Math.random() - 0.5) * maxX;
    const randomY = (Math.random() - 0.5) * maxY;
    
    noBtn.style.position = 'relative';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.transition = 'all 0.3s ease';
    
    // Grow Yes button slightly
    const currentYesSize = 1 + (noClickCount * 0.05);
    yesBtn.style.transform = `scale(${currentYesSize})`;
    yesBtn.style.transition = 'transform 0.3s ease';
    
    // Make Yes button pulse after a few clicks
    if (noClickCount > 3) {
        yesBtn.style.animation = 'pulse 0.5s infinite';
    }
}

// Initialize the no button run away effect when card loads
setTimeout(() => {
    makeNoButtonRunAway();
}, 1000);

function createConfetti() {
    const colors = ['#FFD700', '#FF69B4', '#87CEEB', '#98FB98', '#FFA500', '#FF6347', '#DDA0DD'];
    const shapes = ['circle', 'square', 'triangle', 'star'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        const shape = shapes[Math.floor(Math.random() * shapes.length)];
        
        confetti.style.position = 'fixed';
        confetti.style.width = '12px';
        confetti.style.height = '12px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.opacity = '1';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '5';
        
        // Apply different shapes
        if (shape === 'circle') {
            confetti.style.borderRadius = '50%';
        } else if (shape === 'square') {
            confetti.style.borderRadius = '0';
        } else if (shape === 'triangle') {
            confetti.style.width = '0';
            confetti.style.height = '0';
            confetti.style.backgroundColor = 'transparent';
            confetti.style.borderLeft = '6px solid transparent';
            confetti.style.borderRight = '6px solid transparent';
            confetti.style.borderBottom = `12px solid ${colors[Math.floor(Math.random() * colors.length)]}`;
        } else if (shape === 'heart') {
            confetti.innerHTML = '⭐';
            confetti.style.fontSize = '12px';
            confetti.style.backgroundColor = 'transparent';
        }
        
        document.body.appendChild(confetti);
        
        const duration = Math.random() * 3 + 2;
        const xMovement = (Math.random() - 0.5) * 200;
        
        confetti.animate([
            { transform: 'translateY(0) translateX(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${window.innerHeight}px) translateX(${xMovement}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: duration * 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        setTimeout(() => {
            confetti.remove();
        }, duration * 1000);
    }
}

// Continuous confetti loop
let confettiInterval = null;

function startContinuousConfetti() {
    // Clear any existing interval
    if (confettiInterval) {
        clearInterval(confettiInterval);
    }
    
    // Create confetti immediately
    createConfetti();
    
    // Then create more confetti every 2 seconds
    confettiInterval = setInterval(() => {
        createConfetti();
    }, 2000);
}

function stopContinuousConfetti() {
    if (confettiInterval) {
        clearInterval(confettiInterval);
        confettiInterval = null;
    }
}


// Photo Carousel Functions
let currentPhotoIndex = 0;

function initCarousel() {
    const container = document.querySelector('.carousel-container');
    if (!container) return;
    
    let startX = 0;
    let currentX = 0;
    let isDragging = false;
    
    // Touch events for mobile
    container.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
    });
    
    container.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        currentX = e.touches[0].clientX;
    });
    
    container.addEventListener('touchend', () => {
        if (!isDragging) return;
        isDragging = false;
        
        const diff = startX - currentX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                nextPhoto();
            } else {
                prevPhoto();
            }
        }
    });
    
    // Mouse events for desktop
    container.addEventListener('mousedown', (e) => {
        startX = e.clientX;
        isDragging = true;
        container.style.cursor = 'grabbing';
    });
    
    container.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        currentX = e.clientX;
    });
    
    container.addEventListener('mouseup', () => {
        if (!isDragging) return;
        isDragging = false;
        container.style.cursor = 'grab';
        
        const diff = startX - currentX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                nextPhoto();
            } else {
                prevPhoto();
            }
        }
    });
    
    container.addEventListener('mouseleave', () => {
        if (isDragging) {
            isDragging = false;
            container.style.cursor = 'grab';
        }
    });
}

function showPhoto(index) {
    const photos = document.querySelectorAll('.photo-frame');
    const dots = document.querySelectorAll('.dot');
    
    if (index >= photos.length) index = 0;
    if (index < 0) index = photos.length - 1;
    
    currentPhotoIndex = index;
    
    photos.forEach((photo, i) => {
        photo.classList.remove('active');
        // Pause videos when not active
        if (photo.tagName === 'VIDEO') {
            photo.pause();
            photo.currentTime = 0;
        }
        if (i === index) {
            photo.classList.add('active');
        }
    });
    
    dots.forEach((dot, i) => {
        dot.classList.remove('active');
        if (i === index) {
            dot.classList.add('active');
        }
    });
}

function nextPhoto() {
    showPhoto(currentPhotoIndex + 1);
}

function prevPhoto() {
    showPhoto(currentPhotoIndex - 1);
}
