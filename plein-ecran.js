// Affiche un tableau en plein écran, avec un zoom au clic pour regarder la matière de près.
// S'ouvre avec les boutons .agrandir ou en cliquant sur le tableau (portfolio et pages des œuvres).
// Safari sur iPhone n'autorise pas le vrai plein écran : le tableau y occupe toute la page.
(function () {
    const tableau = document.querySelector('#v-image, .fiche-image img');
    const suivant = document.getElementById('v-suivant');
    const precedent = document.getElementById('v-precedent');
    const souris = matchMedia('(hover: hover) and (pointer: fine)');
    const calme = matchMedia('(prefers-reduced-motion: reduce)');
    const MOTS = {
        fr: { zoomer: 'Zoomer', fermer: 'Fermer', precedent: 'Œuvre précédente', suivant: 'Œuvre suivante', souris: 'Cliquez sur le tableau pour voir les détails', doigt: 'Touchez le tableau pour voir les détails' },
        en: { zoomer: 'Zoom', fermer: 'Close', precedent: 'Previous work', suivant: 'Next work', souris: 'Click on the painting to see the details', doigt: 'Tap the painting to see the details' },
        es: { zoomer: 'Ampliar', fermer: 'Cerrar', precedent: 'Obra anterior', suivant: 'Obra siguiente', souris: 'Haga clic en el cuadro para ver los detalles', doigt: 'Toque el cuadro para ver los detalles' }
    };

    const fleche = d => `<svg viewBox="0 0 18 18" aria-hidden="true"><path d="${d}"/></svg>`;
    const grand = document.createElement('dialog');
    grand.className = 'grand';
    grand.innerHTML = `<div class="g-fond">
        <div class="g-scene"><button type="button" class="g-toile"><img alt=""></button></div>
        <p class="g-aide" aria-hidden="true"></p>
        <button type="button" class="g-bouton g-fermer">${fleche('M2 2l14 14M16 2L2 16')}</button>
        <button type="button" class="g-bouton g-precedent">${fleche('M12 2L5 9l7 7')}</button>
        <button type="button" class="g-bouton g-suivant">${fleche('M6 2l7 7-7 7')}</button>
    </div>`;
    document.body.append(grand);
    const trouver = c => grand.querySelector(c);
    const fond = trouver('.g-fond'), scene = trouver('.g-scene'), toile = trouver('.g-toile');
    const image = trouver('img'), aide = trouver('.g-aide');

    function charger() {
        const l = Number(tableau.getAttribute('width')), h = Number(tableau.getAttribute('height'));
        zoomer(false);
        image.width = l;
        image.height = h;
        image.style.setProperty('--ratio', l / h);
        image.style.setProperty('--largeur', l + 'px');
        image.alt = tableau.alt;
        image.src = tableau.src; // ce qui est déjà chargé, puis la grande image
        const adresse = tableau.dataset.grande || tableau.src;
        const grande = new Image();
        grande.onload = () => { if ((tableau.dataset.grande || tableau.src) === adresse) image.src = grande.src; };
        grande.src = adresse;
    }

    // fx, fy : endroit du tableau à regarder, de 0 à 1
    function viser(fx, fy) {
        scene.scrollLeft = fx * (scene.scrollWidth - scene.clientWidth);
        scene.scrollTop = fy * (scene.scrollHeight - scene.clientHeight);
    }
    function suivre(e) {
        const r = scene.getBoundingClientRect();
        viser((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
    }
    function zoomer(oui, fx = 0.5, fy = 0.5) {
        const avant = image.getBoundingClientRect().width;
        grand.classList.toggle('zoome', oui);
        toile.setAttribute('aria-pressed', oui);
        image.style.width = '';
        if (!oui) return;
        // Jusqu'à la taille réelle de la photo, sans trop l'étirer ni zoomer pour rien
        const reelle = Number(image.getAttribute('width'));
        const largeur = Math.min(Math.max(reelle, avant * 1.6), avant * 2.5);
        image.style.width = largeur + 'px';
        viser(fx, fy);
        if (!calme.matches) {
            image.style.transformOrigin = `${fx * 100}% ${fy * 100}%`;
            image.animate([{ transform: `scale(${avant / largeur})` }, { transform: 'none' }], { duration: 260, easing: 'ease-out' });
        }
    }

    const ecranActuel = () => document.fullscreenElement || document.webkitFullscreenElement;
    function ouvrir() {
        const t = MOTS[document.documentElement.lang];
        toile.setAttribute('aria-label', t.zoomer);
        trouver('.g-fermer').setAttribute('aria-label', t.fermer);
        trouver('.g-precedent').setAttribute('aria-label', t.precedent);
        trouver('.g-suivant').setAttribute('aria-label', t.suivant);
        trouver('.g-precedent').hidden = trouver('.g-suivant').hidden = !suivant;
        aide.textContent = souris.matches ? t.souris : t.doigt;
        grand.showModal();
        charger();
        const demander = fond.requestFullscreen || fond.webkitRequestFullscreen;
        // En cas de refus, le tableau reste affiché sur toute la page
        if (demander) try { demander.call(fond)?.catch?.(() => {}); } catch (e) { /* idem */ }
    }
    function aller(bouton) {
        if (!bouton) return;
        bouton.click();
        charger();
    }

    document.querySelectorAll('.agrandir').forEach(b => b.addEventListener('click', ouvrir));
    tableau.addEventListener('click', ouvrir);
    trouver('.g-fermer').addEventListener('click', () => grand.close());
    trouver('.g-suivant').addEventListener('click', () => aller(suivant));
    trouver('.g-precedent').addEventListener('click', () => aller(precedent));
    scene.addEventListener('click', e => { if (e.target === scene) grand.close(); });
    toile.addEventListener('click', e => {
        if (grand.classList.contains('zoome')) { zoomer(false); return; }
        const r = image.getBoundingClientRect();
        // e.detail vaut 0 quand on zoome au clavier : on vise alors le centre
        if (e.detail) zoomer(true, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); else zoomer(true);
    });
    scene.addEventListener('mousemove', e => {
        if (souris.matches && grand.classList.contains('zoome')) suivre(e);
    });
    grand.addEventListener('keydown', e => {
        if (grand.classList.contains('zoome')) return; // les flèches déplacent alors la vue
        if (e.key === 'ArrowRight') aller(suivant);
        if (e.key === 'ArrowLeft') aller(precedent);
    });
    window.addEventListener('resize', () => zoomer(false));

    // Échap quitte le plein écran du navigateur : on referme aussi le tableau
    ['fullscreenchange', 'webkitfullscreenchange'].forEach(nom => document.addEventListener(nom, () => {
        if (!ecranActuel() && grand.open) grand.close();
        if (ecranActuel() === fond && !grand.open) (document.exitFullscreen || document.webkitExitFullscreen).call(document); // refermé avant la bascule
    }));
    grand.addEventListener('close', () => {
        zoomer(false);
        if (ecranActuel()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    });
})();
