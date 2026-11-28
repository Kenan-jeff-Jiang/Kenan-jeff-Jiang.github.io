(() => {
    const storageKey = 'theme';
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
    let preference;

    try {
        const saved = localStorage.getItem(storageKey);
        if (saved === 'light' || saved === 'dark') preference = saved;
    } catch {
        // The switch still works when browser storage is unavailable.
    }

    const applyTheme = () => {
        const theme = preference || (systemTheme.matches ? 'dark' : 'light');
        document.documentElement.dataset.theme = theme;
        document.querySelectorAll('.theme-toggle').forEach(button => {
            button.setAttribute('aria-checked', String(theme === 'dark'));
            button.title = `Switch to ${theme === 'dark' ? 'day' : 'night'} mode`;
        });
    };

    // Run in the head so the saved theme is applied before the page is painted.
    applyTheme();

    document.addEventListener('DOMContentLoaded', () => {
        applyTheme();
        document.querySelectorAll('.theme-toggle').forEach(button => {
            button.hidden = false;
            button.addEventListener('click', () => {
                preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
                try {
                    localStorage.setItem(storageKey, preference);
                } catch {
                    // Keep the current page usable without persistent storage.
                }
                applyTheme();
            });
        });
    });

    systemTheme.addEventListener('change', applyTheme);
    window.addEventListener('storage', event => {
        if (event.key !== storageKey && event.key !== null) return;
        preference = event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : undefined;
        applyTheme();
    });
})();
