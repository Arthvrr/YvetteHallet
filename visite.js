// Visite guidée : les tableaux affichés dans le portfolio défilent en fondu, en plein écran, dans un ordre surprise.
const Visite = (function () {
    const DUREE = 8000;
    const MOTS = {
        fr: { titre: 'Visite guidée', fermer: 'Fermer', pause: 'Pause', reprendre: 'Reprendre', precedent: 'Œuvre précédente', suivant: 'Œuvre suivante' },
        en: { titre: 'Guided tour', fermer: 'Close', pause: 'Pause', reprendre: 'Resume', precedent: 'Previous work', suivant: 'Next work' },
        es: { titre: 'Visita guiada', fermer: 'Cerrar', pause: 'Pausa', reprendre: 'Reanudar', precedent: 'Obra anterior', suivant: 'Obra siguiente' }
    };
    const icone = d => `<svg viewBox="0 0 18 18" aria-hidden="true"><path d="${d}"/></svg>`;
    const salle = document.createElement('dialog');
    salle.className = 'visite';
    salle.innerHTML = `<div class="vi-fond">
        <img alt=""><img alt="">
        <p class="vi-cartel"><em></em> <span></span></p>
        <button type="button" class="g-bouton g-fermer">${icone('M2 2l14 14M16 2L2 16')}</button>
        <div class="vi-nav">
            <button type="button" class="g-bouton vi-precedent">${icone('M12 2L5 9l7 7')}</button>
            <button type="button" class="g-bouton vi-pause"></button>
            <button type="button" class="g-bouton vi-suivant">${icone('M6 2l7 7-7 7')}</button>
        </div>
    </div>`;
    document.body.append(salle);
    const trouver = c => salle.querySelector(c);
    const fond = trouver('.vi-fond'), pause = trouver('.vi-pause'), images = [...salle.querySelectorAll('img')];
    const ecranActuel = () => document.fullscreenElement || document.webkitFullscreenElement;
    const mots = () => MOTS[document.documentElement.lang] || MOTS.fr;
    let ordre = [], rang = 0, minuteur, repos, enPause = false, veille;

    function programmer() {
        clearTimeout(minuteur);
        if (!enPause && salle.open) minuteur = setTimeout(() => aller(1), DUREE);
    }
    function aller(pas) {
        clearTimeout(minuteur);
        rang = (rang + pas + ordre.length) % ordre.length;
        const o = ordre[rang];
        const chargee = new Image();
        chargee.onload = () => {
            if (ordre[rang] !== o || !salle.open) return;
            const [avant, apres] = images[0].classList.contains('actif') ? images : [images[1], images[0]];
            apres.src = chargee.src;
            apres.alt = champ(o, 'titre');
            apres.style.setProperty('--largeur', o.l + 'px');
            apres.classList.add('actif');
            avant.classList.remove('actif');
            avant.alt = '';
            trouver('em').textContent = champ(o, 'titre');
            trouver('.vi-cartel span').textContent = [champ(o, 'support'), champ(o, 'dimensions'), o.annee].filter(Boolean).join(', ');
            programmer();
            new Image().src = `peintures/${ordre[(rang + 1) % ordre.length].fichier}.webp`; // la suivante, d'avance
        };
        chargee.onerror = () => { if (ordre[rang] === o && salle.open) minuteur = setTimeout(() => aller(pas || 1), 1500); };
        chargee.src = `peintures/${o.fichier}.webp`;
    }
    function basculerPause(oui) {
        enPause = oui;
        pause.innerHTML = icone(oui ? 'M5 2.5v13L15 9z' : 'M6 3v12M12 3v12');
        pause.setAttribute('aria-label', oui ? mots().reprendre : mots().pause);
        programmer();
    }
    // Les boutons s'effacent quand on ne touche à rien
    function reveiller() {
        salle.classList.remove('calme');
        clearTimeout(repos);
        repos = setTimeout(() => salle.classList.add('calme'), 3000);
    }
    // Empêche l'écran de s'éteindre, si le navigateur le permet
    async function garderAllume() {
        try {
            const v = await navigator.wakeLock?.request('screen');
            if (salle.open) veille = v; else v?.release();
        } catch (e) { /* tant pis */ }
    }

    function lancer(oeuvres) {
        if (!oeuvres.length) return;
        ordre = [...oeuvres];
        for (let i = ordre.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [ordre[i], ordre[j]] = [ordre[j], ordre[i]];
        }
        rang = 0;
        images.forEach(i => { i.classList.remove('actif'); i.removeAttribute('src'); });
        const t = mots();
        salle.setAttribute('aria-label', t.titre);
        trouver('.g-fermer').setAttribute('aria-label', t.fermer);
        trouver('.vi-precedent').setAttribute('aria-label', t.precedent);
        trouver('.vi-suivant').setAttribute('aria-label', t.suivant);
        salle.showModal();
        const demander = fond.requestFullscreen || fond.webkitRequestFullscreen;
        if (demander) try { demander.call(fond)?.catch?.(() => {}); } catch (e) { /* la visite occupe alors la page */ }
        basculerPause(false);
        aller(0);
        reveiller();
        garderAllume();
    }

    trouver('.g-fermer').addEventListener('click', () => salle.close());
    trouver('.vi-precedent').addEventListener('click', () => aller(-1));
    trouver('.vi-suivant').addEventListener('click', () => aller(1));
    pause.addEventListener('click', () => basculerPause(!enPause));
    ['mousemove', 'touchstart', 'keydown'].forEach(n => salle.addEventListener(n, reveiller, { passive: true }));
    salle.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') aller(1);
        if (e.key === 'ArrowLeft') aller(-1);
    });
    document.addEventListener('visibilitychange', () => { if (!document.hidden && salle.open) garderAllume(); });
    ['fullscreenchange', 'webkitfullscreenchange'].forEach(nom => document.addEventListener(nom, () => {
        if (!ecranActuel() && salle.open) salle.close();
        if (ecranActuel() === fond && !salle.open) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    }));
    salle.addEventListener('close', () => {
        clearTimeout(minuteur);
        clearTimeout(repos);
        veille?.release();
        veille = null;
        if (ecranActuel()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    });
    return { lancer };
})();
