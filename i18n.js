// Bascule français / anglais.
// Le français est écrit normalement dans le HTML ; l'anglais est à côté, dans data-en="…".
// Pour un attribut : data-en-alt, data-en-placeholder, data-en-aria-label, data-en-href.
// On peut partager un lien directement en anglais avec ?lang=en
(function () {
    const ATTRIBUTS = ['alt', 'placeholder', 'aria-label', 'href'];
    const demandee = new URLSearchParams(location.search).get('lang');
    let langue = 'fr';

    function lireChoix() {
        try { return localStorage.getItem('langue'); } catch (e) { return null; }
    }
    function garderChoix() {
        try { localStorage.setItem('langue', langue); } catch (e) { /* navigation privée */ }
    }

    function appliquer(nouvelle) {
        langue = nouvelle === 'en' ? 'en' : 'fr';
        document.documentElement.lang = langue;

        document.querySelectorAll('[data-en]').forEach(el => {
            if (el.dataset.fr === undefined) el.dataset.fr = el.innerHTML;
            el.innerHTML = el.dataset[langue];
        });
        ATTRIBUTS.forEach(attr => {
            document.querySelectorAll(`[data-en-${attr}]`).forEach(el => {
                if (!el.hasAttribute(`data-fr-${attr}`)) el.setAttribute(`data-fr-${attr}`, el.getAttribute(attr) || '');
                el.setAttribute(attr, el.getAttribute(`data-${langue}-${attr}`));
            });
        });

        const bouton = document.getElementById('lang-btn');
        bouton.textContent = langue === 'fr' ? 'EN' : 'FR';
        bouton.lang = langue === 'fr' ? 'en' : 'fr';
        bouton.setAttribute('aria-label', langue === 'fr' ? 'Switch to English' : 'Passer en français');
        document.dispatchEvent(new CustomEvent('langue'));
    }

    window.langueActuelle = () => langue;
    document.getElementById('lang-btn').addEventListener('click', () => {
        appliquer(langue === 'fr' ? 'en' : 'fr');
        garderChoix();
        const url = new URL(location);
        if (url.searchParams.has('lang')) {
            url.searchParams.delete('lang');
            try { history.replaceState(null, '', url); } catch (e) { /* page ouverte en local */ }
        }
    });

    appliquer(demandee || lireChoix());
    if (demandee) garderChoix();
})();
