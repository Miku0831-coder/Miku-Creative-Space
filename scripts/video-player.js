// MIKU CREATIVE SPACE
// UNIVERSAL VIDEO PLATFORM SWITCHER

function initializeVideoPlayers() {

  document.querySelectorAll('.multi-video-player').forEach(function (player) {

    if (player.dataset.initialized === 'true') return;

    const buttons = player.querySelectorAll('.video-platform-buttons button');
    const iframe = player.querySelector('.video-platform-frame iframe');

    if (!iframe || buttons.length === 0) return;

    player.dataset.initialized = 'true';

    function switchPlatform(platform) {
      const url = iframe.dataset[platform];

      if (!url) return;

      if (iframe.getAttribute('src') !== url) {
        iframe.src = url;
      }

      buttons.forEach(function (button) {
        const active = button.dataset.platform === platform;
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', String(active));
      });
    }

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        switchPlatform(button.dataset.platform);
      });
    });

    const initialButton =
      player.querySelector('.video-platform-buttons button.active') ||
      buttons[0];

    switchPlatform(initialButton.dataset.platform);
  });
}

// Initialize when the script loads
initializeVideoPlayers();

// Initialize again when the page content is inserted
document.addEventListener('mikuPageLoaded', initializeVideoPlayers);
