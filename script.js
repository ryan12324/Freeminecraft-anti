// Dark Patterns & UX Anti-Patterns - What NOT to do!

// Fake countdown timer
let countdown = 300; // 5 minutes
function updateCountdown() {
  const minutes = Math.floor(countdown / 60);
  const seconds = countdown % 60;
  document.getElementById('countdown').textContent =
    `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  if (countdown > 0) {
    countdown--;
  } else {
    // Reset to create fake urgency
    countdown = 300;
  }
}

setInterval(updateCountdown, 1000);

// Close initial popup
function closePopup() {
  document.getElementById('popup-overlay').style.display = 'none';
  // Show newsletter popup 3 seconds later - reading interference
  setTimeout(() => {
    document.getElementById('newsletter-popup').style.display = 'flex';
  }, 3000);
}

// Show mandatory registration wall
function showForm() {
  document.getElementById('registration-wall').style.display = 'flex';
}

// Auto-rotating carousel - carousel blindness
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');

function rotateCarousel() {
  slides.forEach(slide => slide.classList.remove('active'));
  slides[currentSlide].classList.add('active');
  currentSlide = (currentSlide + 1) % slides.length;
}

// Start carousel immediately
if (slides.length > 0) {
  rotateCarousel();
  setInterval(rotateCarousel, 2000); // Auto-rotate every 2 seconds
}

// Exit intent popup
let exitShown = false;
document.addEventListener('mouseleave', (e) => {
  if (e.clientY < 10 && !exitShown) {
    document.getElementById('exit-popup').style.display = 'flex';
    exitShown = true;
  }
});

function closeExitPopup() {
  document.getElementById('exit-popup').style.display = 'none';
}

function closeNewsletterPopup() {
  document.getElementById('newsletter-popup').style.display = 'none';
}

// Forced continuity - start "free" trial that requires credit card
function startFreeTrial() {
  alert('Please enter your credit card for verification. You will not be charged... yet.');
  // Bait and switch - would redirect to payment page
}

// Premature validation - show errors while typing
const formInputs = document.querySelectorAll('#signup-form input[type="text"], #signup-form input[type="email"], #signup-form input[type="password"], #signup-form input[type="tel"]');

formInputs.forEach(input => {
  input.addEventListener('input', (e) => {
    // Show error immediately
    if (e.target.value.length > 0 && e.target.value.length < 3) {
      e.target.style.borderColor = 'red';
      e.target.style.backgroundColor = '#ffe6e6';
    } else {
      e.target.style.borderColor = '#ccc';
      e.target.style.backgroundColor = 'white';
    }

    // Check if all fields filled to enable submit
    checkFormCompletion();
  });
});

function checkFormCompletion() {
  const allFilled = Array.from(formInputs).every(input => input.value.trim().length > 0);
  const submitBtn = document.querySelector('.btn-submit');

  if (allFilled) {
    submitBtn.disabled = false;
  } else {
    submitBtn.disabled = true;
  }
}

// Reset button accidentally clears everything
document.querySelector('.btn-reset')?.addEventListener('click', (e) => {
  if (!confirm('This will delete ALL your information. Are you sure?')) {
    e.preventDefault();
  }
});

// Form submission with no clear feedback
document.getElementById('signup-form')?.addEventListener('submit', (e) => {
  e.preventDefault();

  // No loading state, just hangs
  setTimeout(() => {
    // Unclear error message
    alert('Error: Invalid input');
  }, 2000);
});

// Fake progress bar
function showFakeProgress() {
  const progress = document.createElement('div');
  progress.style.cssText = `
    position: fixed;
    top: 80px;
    left: 0;
    width: 0%;
    height: 4px;
    background: #00ff00;
    transition: width 0.5s;
    z-index: 10001;
  `;
  document.body.appendChild(progress);

  // Jump to 90% quickly, then stall
  setTimeout(() => progress.style.width = '90%', 100);
  // Never reaches 100%
}

// Rage click inducing - slow response to clicks
const allButtons = document.querySelectorAll('button');
allButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    // Delay showing any feedback
    button.style.opacity = '1';
    setTimeout(() => {
      button.style.opacity = '0.8';
    }, 1000);
  });
});

// Broken back button simulation
history.pushState({}, '', window.location.href);
window.addEventListener('popstate', () => {
  // Push state again to break back button
  history.pushState({}, '', window.location.href);
  alert('Please use our navigation menu instead of the back button!');
});

// Disable right-click
document.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  alert('Right-click is disabled!');
});

// Disable copy-paste
document.addEventListener('copy', (e) => {
  e.preventDefault();
  alert('Copying is not allowed on this site!');
});

// Random popup every 30 seconds
setInterval(() => {
  if (Math.random() > 0.5) {
    alert('🎉 Special offer! Click OK to claim your bonus! 🎉');
  }
}, 30000);

// Invisible click targets - links too close together
const navIcons = document.querySelectorAll('.nav-icons a');
navIcons.forEach((icon, index) => {
  icon.addEventListener('click', (e) => {
    e.preventDefault();
    // User probably clicked the wrong icon
    alert(`You clicked icon ${index + 1}. Did you mean to click a different one?`);
  });
});

// No empty states - if content doesn't load, just blank screen
function loadContent() {
  // Simulating failed content load with no feedback
  return null;
}

// Accidental activation - double-click protection missing
let clickCount = 0;
document.querySelectorAll('.cta-primary, .cta-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    clickCount++;
    if (clickCount > 1) {
      alert(`You've submitted this ${clickCount} times! Each click counts as a separate order.`);
    }
  });
});

// Hijack scroll behavior
let scrollAttempts = 0;
window.addEventListener('scroll', () => {
  scrollAttempts++;
  if (scrollAttempts % 5 === 0) {
    // Randomly jump scroll position
    window.scrollTo(0, Math.random() * document.body.scrollHeight);
  }
});

// Console spam
console.log('🔥 FREE MINECRAFT SERVERS 🔥');
console.log('WARNING: This site demonstrates UX ANTI-PATTERNS!');
console.log('Everything here is an example of what NOT to do in web design:');
console.log('- Mystery meat navigation (icons without labels)');
console.log('- Fake urgency (countdown timer that resets)');
console.log('- Confirmshaming ("No thanks, I hate free stuff")');
console.log('- Hidden costs (*credit card required, *auto-renews at higher price)');
console.log('- Mandatory registration walls');
console.log('- Labels inside inputs (placeholders as labels)');
console.log('- Trick questions (double negatives, pre-checked boxes)');
console.log('- Reset button next to submit');
console.log('- Auto-rotating carousel (carousel blindness)');
console.log('- Reading interference (popups while reading)');
console.log('- Exit intent popups');
console.log('- Wall of text with low contrast');
console.log('- Disabled zoom on mobile');
console.log('- Broken back button');
console.log('- No proper loading/error states');
console.log('- Premature validation');
console.log('');
console.log('FOR EDUCATIONAL PURPOSES ONLY - DO NOT USE THESE PATTERNS!');
