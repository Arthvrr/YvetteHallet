// Mode clair / sombre. Chargé dans <head> pour appliquer le bon thème avant l'affichage.
// Sans choix du visiteur, le site suit le réglage de son appareil (et ses changements).
(function () {
    const racine = document.documentElement;
    const systeme = matchMedia('(prefers-color-scheme: dark)');

    function choix() {
        try { return localStorage.getItem('theme'); } catch (e) { return null; }
    }
    function appliquer() {
        const sombre = (choix() || window.themeChoisi || (systeme.matches ? 'dark' : 'light')) === 'dark';
        racine.dataset.theme = sombre ? 'dark' : 'light';
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', sombre ? '#161513' : '#ffffff');
        document.querySelectorAll('.theme-btn').forEach(b => b.setAttribute('aria-pressed', sombre));
    }

    appliquer();
    systeme.addEventListener('change', appliquer);
    window.addEventListener('storage', appliquer);

    document.addEventListener('DOMContentLoaded', () => {
        appliquer();
        document.querySelectorAll('.theme-btn').forEach(b => b.addEventListener('click', () => {
            const nouveau = racine.dataset.theme === 'dark' ? 'light' : 'dark';
            window.themeChoisi = nouveau; // si le stockage est bloqué (navigation privée)
            try { localStorage.setItem('theme', nouveau); } catch (e) { /* rien */ }
            const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
            if (document.startViewTransition && !calme) document.startViewTransition(appliquer); else appliquer();
        }));
    });
})();
