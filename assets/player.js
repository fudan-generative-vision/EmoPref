const dialog = document.querySelector("#clip-player");
const player = dialog.querySelector("video");
const film = document.querySelector(".film");
const title = document.querySelector("#clip-title");
const prompt = document.querySelector("#clip-prompt");
const choice = document.querySelector("#clip-choice");

for (const link of document.querySelectorAll("[data-clip]")) {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
        typeof dialog.showModal !== "function") {
      return;
    }

    event.preventDefault();
    const card = link.closest(".clip");
    title.textContent = card.querySelector("h3").textContent;
    prompt.textContent = card.querySelector(".prompt").textContent;
    choice.textContent = card.querySelector(".choice")?.textContent || "";
    choice.hidden = !choice.textContent;
    player.poster = link.querySelector("img").src;
    player.src = link.href;
    film.pause();
    dialog.showModal();
    player.play().catch(() => {
      // The native play button remains available if autoplay is restricted.
    });
  });
}

document.querySelector("#close-player").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => {
  player.pause();
  player.removeAttribute("src");
  player.load();
});
