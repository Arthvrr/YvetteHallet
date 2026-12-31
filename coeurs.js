// Mes coups de cœur : les œuvres choisies par le visiteur, gardées sur son appareil (pas de compte).
// Un bouton : <button class="coeur" data-oeuvre="nom-du-fichier"></button>
const Coeurs = (function () {
    const MOTS = {
        fr: { ajouter: 'Ajouter à mes coups de cœur', retirer: 'Retirer de mes coups de cœur', voir: 'Voir mes coups de cœur' },
        en: { ajouter: 'Add to my favourites', retirer: 'Remove from my favourites', voir: 'See my favourites' },
        es: { ajouter: 'Añadir a mis favoritos', retirer: 'Quitar de mis favoritos', voir: 'Ver mis favoritos' }
    };
    const DESSIN = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 17S2.5 12.6 2.5 7.4A3.9 3.9 0 0 1 10 5.8a3.9 3.9 0 0 1 7.5 1.6C17.5 12.6 10 17 10 17z"/></svg>';

    function lire() {
        try {
            const l = JSON.parse(localStorage.getItem('coeurs'));
            return Array.isArray(l) ? l : [];
        } catch (e) { return []; }
    }
    let liste = lire();

    function basculer(fichier) {
        liste = liste.includes(fichier) ? liste.filter(f => f !== fichier) : [...liste, fichier];
        try { localStorage.setItem('coeurs', JSON.stringify(liste)); } catch (e) { /* navigation privée : gardé jusqu'à la fermeture */ }
        actualiser();
        document.dispatchEvent(new CustomEvent('coeurs'));
    }
    function actualiser() {
        const t = MOTS[document.documentElement.lang] || MOTS.fr;
        document.querySelectorAll('.coeur').forEach(b => {
            if (!b.firstChild) b.innerHTML = DESSIN;
            const choisi = liste.includes(b.dataset.oeuvre);
            b.setAttribute('aria-pressed', choisi);
            b.title = choisi ? t.retirer : t.ajouter;
            b.setAttribute('aria-label', t.ajouter);
        });
        document.querySelectorAll('.voir-coeurs').forEach(a => {
            a.hidden = !liste.length;
            a.textContent = `${t.voir} (${liste.length})`;
        });
    }

    document.addEventListener('click', e => {
        const b = e.target.closest('.coeur');
        if (b) basculer(b.dataset.oeuvre);
    });
    document.addEventListener('langue', actualiser);
    // Choix faits dans un autre onglet, ou avant un retour en arrière
    const relire = () => { liste = lire(); actualiser(); document.dispatchEvent(new CustomEvent('coeurs')); };
    window.addEventListener('storage', e => { if (e.key === 'coeurs') relire(); });
    window.addEventListener('pageshow', e => { if (e.persisted) relire(); });

    return { liste: () => liste, actualiser };
})();
