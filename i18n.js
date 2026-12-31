// Langues du site : français, anglais, espagnol.
// Le français est écrit normalement dans le HTML ; les traductions sont à côté, dans data-en="…" et data-es="…".
// Pour un attribut : data-en-alt, data-es-alt, data-en-placeholder, data-en-aria-label, data-en-href…
// Sans traduction, le français reste affiché.
// On peut partager un lien directement dans une langue avec ?lang=en ou ?lang=es
(function () {
    const LANGUES = ['fr', 'en', 'es'];
    const ATTRIBUTS = ['alt', 'placeholder', 'aria-label', 'title', 'href'];
    const demandee = new URLSearchParams(location.search).get('lang');
    const menu = document.getElementById('lang-btn');
    let langue = 'fr';

    function lireChoix() {
        try { return localStorage.getItem('langue'); } catch (e) { return null; }
    }
    function garderChoix() {
        try { localStorage.setItem('langue', langue); } catch (e) { /* navigation privée */ }
    }

    function appliquer(nouvelle) {
        langue = LANGUES.includes(nouvelle) ? nouvelle : 'fr';
        document.documentElement.lang = langue;

        document.querySelectorAll('[data-en], [data-es]').forEach(el => {
            if (el.dataset.fr === undefined) el.dataset.fr = el.innerHTML;
            el.innerHTML = el.dataset[langue] ?? el.dataset.fr;
        });
        ATTRIBUTS.forEach(attr => {
            document.querySelectorAll(`[data-en-${attr}], [data-es-${attr}]`).forEach(el => {
                if (!el.hasAttribute(`data-fr-${attr}`)) el.setAttribute(`data-fr-${attr}`, el.getAttribute(attr) || '');
                el.setAttribute(attr, el.getAttribute(`data-${langue}-${attr}`) ?? el.getAttribute(`data-fr-${attr}`));
            });
        });

        menu.value = langue;
        document.dispatchEvent(new CustomEvent('langue'));
    }

    window.langueActuelle = () => langue;
    menu.addEventListener('change', () => {
        appliquer(menu.value);
        garderChoix();
        const url = new URL(location);
        if (url.searchParams.has('lang')) {
            url.searchParams.delete('lang');
            try { history.replaceState(null, '', url); } catch (e) { /* page ouverte en local */ }
        }
    });

    appliquer(demandee || lireChoix());
    if (demandee) garderChoix();
    // Retour arrière : la page peut réapparaître dans l'ancienne langue
    window.addEventListener('pageshow', e => { if (e.persisted && lireChoix()) appliquer(lireChoix()); });
})();
