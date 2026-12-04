(() => {
  try {
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const dark = stored ? stored === 'dark' : prefersDark || true;
    document.documentElement.classList.toggle('dark', dark);
  } catch {
    document.documentElement.classList.add('dark');
  }
})();
