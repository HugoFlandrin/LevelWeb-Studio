// Last Wing's demo video comes in four versions: 9:16 for touch screens, 16:9
// for computers, each one in French and in English. This picks the one that
// fits the visitor (their device, and the site's language) and swaps it when
// either changes, keeping the playback position and play/pause state.
//
// The <video data-demo-video data-src="...{ratio}...{lang}..." data-poster="...">
// element holds the file name patterns: {ratio} becomes 9x16 or 16x9, {lang}
// becomes FR or EN (upper case, like the files: GitHub Pages is case-sensitive).
// Each version has its own thumbnail (poster), shown before the video is played.
(function () {
  const video = document.querySelector("video[data-demo-video]");
  if (!video) return;

  const pattern = video.getAttribute("data-src");
  const posterPattern = video.getAttribute("data-poster");
  // Same test the rest of the site uses for "a phone or a narrow screen".
  const touchQuery = window.matchMedia("(pointer: coarse), (max-width: 640px)");

  function currentLang() {
    return window.__i18n ? window.__i18n.getLang() : document.documentElement.lang === "en" ? "en" : "fr";
  }

  function update() {
    const portrait = touchQuery.matches;
    const fill = (p) =>
      p
        .replace("{ratio}", portrait ? "9x16" : "16x9")
        .replace("{lang}", currentLang() === "en" ? "EN" : "FR");
    const src = fill(pattern);

    video.classList.toggle("demo-video--landscape", !portrait);

    if (video.getAttribute("data-current") === src) return;
    const first = !video.getAttribute("data-current");
    const wasPlaying = !video.paused && !video.ended;
    const time = video.currentTime;
    video.setAttribute("data-current", src);
    if (posterPattern) video.poster = fill(posterPattern);
    video.src = src;
    if (first) return;

    // A swap keeps the visitor's place: same timeline in every version.
    video.addEventListener(
      "loadedmetadata",
      () => {
        if (time > 0) video.currentTime = time;
        if (wasPlaying) video.play().catch(() => {});
      },
      { once: true }
    );
    video.load();
  }

  update();
  document.addEventListener("langchange", update);
  if (touchQuery.addEventListener) touchQuery.addEventListener("change", update);
  else touchQuery.addListener(update);
})();
