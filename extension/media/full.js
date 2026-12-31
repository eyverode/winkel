// While Chrome hands a tab's sound to an extension it keeps full screen inside the tab. This tells Winkel to grow the window too.
if (!globalThis.winkelFull) {
  globalThis.winkelFull = true;
  document.addEventListener('fullscreenchange', () => chrome.runtime?.id && chrome.runtime.sendMessage({ do: 'full', on: Boolean(document.fullscreenElement) }).catch(() => {}));
}
