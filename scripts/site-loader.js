// Load header
fetch('/header.html')
  .then(r => r.text())
  .then(html => {
    document.getElementById('site-header').innerHTML = html;
  });

// Load footer
fetch('/footer.html')
  .then(r => r.text())
  .then(html => {
    document.getElementById('site-footer').innerHTML = html;
  });

// Load page content based on URL
const page = window.location.pathname === '/'
  ? '/pages/index.html'
  : '/pages' + window.location.pathname;

fetch(page)
  .then(r => r.text())
  .then(html => {
    document.getElementById('page-content').innerHTML = html;

    // Initialize video players
    if (typeof initializeVideoPlayers === 'function') {
      initializeVideoPlayers();
    }

    // Notify shared scripts that page content is ready
    document.dispatchEvent(new Event('mikuPageLoaded'));
  });

// Load shared scripts (ONE place)
const welcomeScript = document.createElement('script');
welcomeScript.src = '/scripts/miku-welcome.js';
document.body.appendChild(welcomeScript);

const birthdayScript = document.createElement('script');
birthdayScript.src = '/scripts/miku-birthday.js';
document.body.appendChild(birthdayScript);

const mikuweenScript = document.createElement('script');
mikuweenScript.src = '/scripts/mikuween.js';
document.body.appendChild(mikuweenScript);

const mikuDayModeScript = document.createElement('script');
mikuDayModeScript.src = '/scripts/miku-day-mode.js';
document.body.appendChild(mikuDayModeScript);

const mikuNightModeScript = document.createElement('script');
mikuNightModeScript.src = '/scripts/miku-night-mode.js';
document.body.appendChild(mikuNightModeScript);

const mikuChristmasScript = document.createElement('script');
mikuChristmasScript.src = '/scripts/miku-christmas.js';
document.body.appendChild(mikuChristmasScript);

const mikuWinterScript = document.createElement('script');
mikuWinterScript.src = '/scripts/miku-winter.js';
document.body.appendChild(mikuWinterScript);

// Load shared video player script
const videoPlayerScript = document.createElement('script');
videoPlayerScript.src = '/scripts/video-player.js';
document.body.appendChild(videoPlayerScript);

// Load shared video player CSS
const videoPlayerStyle = document.createElement('link');
videoPlayerStyle.rel = 'stylesheet';
videoPlayerStyle.href = '/css/video-player.css';
document.head.appendChild(videoPlayerStyle);

// Site layout CSS
const siteLayoutStyle = document.createElement('link');
siteLayoutStyle.rel = 'stylesheet';
siteLayoutStyle.href = '/css/site-layout.css';
document.head.appendChild(siteLayoutStyle);

// QR Code Preview

document.addEventListener('click', function (event) {
    const modal = document.getElementById('qr-modal');

    if (!modal) return;

    if (event.target.closest('#qr-preview')) {
        modal.hidden = false;
    }

    if (
        event.target.closest('.qr-close') ||
        event.target === modal
    ) {
        modal.hidden = true;
    }
});

// Keyboard support
document.addEventListener('keydown', function (event) {
    const modal = document.getElementById('qr-modal');
    if (!modal) return;

    if (event.key === 'Escape') {
        modal.hidden = true;
    }

    if (
        event.target.id === 'qr-preview' &&
        (event.key === 'Enter' || event.key === ' ')
    ) {
        event.preventDefault();
        modal.hidden = false;
    }
});
