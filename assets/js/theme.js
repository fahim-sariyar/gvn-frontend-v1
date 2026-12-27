/* Runs before first paint so the saved theme never flashes. */
(function () {
  let theme = null;
  try { theme = localStorage.getItem('gvn-theme'); } catch (e) { /* storage unavailable: use the device setting */ }
  document.documentElement.dataset.theme = theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
})();
