document.addEventListener("DOMContentLoaded", function () {

  document.querySelectorAll(".multi-video-player").forEach(function (player) {

    const buttons = player.querySelectorAll(".video-platform-buttons button");
    const iframe = player.querySelector("iframe");

    if (!iframe || buttons.length === 0) return;

    function switchPlatform(platform) {

      const url = iframe.dataset[platform];

      if (!url) return;

      iframe.src = url;

      buttons.forEach(function (button) {
        button.classList.toggle(
          "active",
          button.dataset.platform === platform
        );
      });
    }

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        switchPlatform(button.dataset.platform);
      });
    });

    const initialButton =
      player.querySelector(".video-platform-buttons button.active") ||
      buttons[0];

    switchPlatform(initialButton.dataset.platform);

  });

});
