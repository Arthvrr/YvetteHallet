// « Voir chez vous » : le tableau à sa vraie taille au-dessus d'un canapé, sur un mur de la couleur choisie.
// Bouton : <button class="chez-vous" data-dimensions="80 × 120 cm">. Le dessin est à l'échelle : 1 unité = 1 cm.
(function () {
    const MOTS = {
        fr: { titre: 'Voir chez vous', fermer: 'Fermer', mur: 'Couleur du mur', autre: 'Autre couleur', canape: 'canapé de 220 cm de large', noms: ['Blanc cassé', 'Gris', 'Vert sauge', 'Terracotta', 'Bleu nuit', 'Anthracite'] },
        en: { titre: 'See it in your home', fermer: 'Close', mur: 'Wall colour', autre: 'Another colour', canape: 'sofa 220 cm wide', noms: ['Off-white', 'Grey', 'Sage green', 'Terracotta', 'Midnight blue', 'Charcoal'] },
        es: { titre: 'Ver en su casa', fermer: 'Cerrar', mur: 'Color de la pared', autre: 'Otro color', canape: 'sofá de 220 cm de ancho', noms: ['Blanco roto', 'Gris', 'Verde salvia', 'Terracota', 'Azul noche', 'Antracita'] }
    };
    const MURS = ['#ece7de', '#bdb8b0', '#a3ad98', '#b9775f', '#2f3f52', '#3b3936'];
    const SOL = 228; // hauteur du sol dans le dessin
    const tableau = document.querySelector('#v-image, .fiche-image img');

    // Le canapé, au centre du dessin (x = 0)
    const CANAPE = `<g class="cv-canape">
        <ellipse cx="0" cy="${SOL + 7}" rx="118" ry="5" fill="#000" opacity=".22"/>
        <path d="M-92 ${SOL + 6}v-14M92 ${SOL + 6}v-14" stroke="#4b3524" stroke-width="4"/>
        <rect x="-102" y="${SOL - 78}" width="204" height="62" rx="9" fill="#7b756c"/>
        <path d="M0 ${SOL - 76}v36" stroke="#655f57" stroke-width="1"/>
        <rect x="-96" y="${SOL - 42}" width="95" height="20" rx="6" fill="#918a80"/>
        <rect x="1" y="${SOL - 42}" width="95" height="20" rx="6" fill="#918a80"/>
        <rect x="-100" y="${SOL - 25}" width="200" height="20" rx="4" fill="#6d675f"/>
        <rect x="-110" y="${SOL - 58}" width="18" height="54" rx="7" fill="#857e74"/>
        <rect x="92" y="${SOL - 58}" width="18" height="54" rx="7" fill="#857e74"/>
        <rect x="-86" y="${SOL - 70}" width="36" height="32" rx="6" fill="#d9d2c6" transform="rotate(-7 -68 ${SOL - 54})"/>
    </g>`;

    const piece = document.createElement('dialog');
    piece.className = 'piece';
    piece.innerHTML = `
        <svg class="cv-dessin" role="img">
            <rect x="-3000" y="${SOL - 9}" width="6000" height="9" fill="#fff" opacity=".55"/>
            <rect x="-3000" y="${SOL}" width="6000" height="4000" fill="#a98766"/>
            <rect x="-3000" y="${SOL}" width="6000" height="3" fill="#000" opacity=".15"/>
            <image class="cv-tableau" preserveAspectRatio="none"/>
            ${CANAPE}
        </svg>
        <button type="button" class="g-bouton g-fermer"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2 2l14 14M16 2L2 16"/></svg></button>
        <div class="cv-barre">
            <p><em></em> <span></span></p>
            <div class="cv-murs" role="group">${MURS.map(c => `<button type="button" data-mur="${c}" style="--c: ${c}"></button>`).join('')}<input type="color" value="#9c4f5b"></div>
        </div>`;
    document.body.append(piece);
    const trouver = c => piece.querySelector(c);
    const dessin = trouver('.cv-dessin'), image = trouver('.cv-tableau'), autre = trouver('input');

    // « 80 × 120 cm » -> hauteur 80, largeur 120 ; rien pour les ensembles de plusieurs panneaux
    function lireTaille(texte) {
        const m = /^(\d+(?:[.,]\d+)?) × (\d+(?:[.,]\d+)?)/.exec(texte || '');
        return m && m.slice(1).map(x => Number(x.replace(',', '.')));
    }
    function peindre(couleur) {
        piece.style.setProperty('--mur', couleur);
        piece.querySelectorAll('[data-mur]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mur === couleur));
    }
    function cadrer() {
        // Sur un téléphone tenu droit, on se rapproche pour garder un tableau bien visible
        const large = innerWidth > innerHeight ? 340 : 244;
        const haut = Math.min(0, Number(image.getAttribute('y')) - 25);
        dessin.setAttribute('viewBox', `${-large / 2} ${haut} ${large} ${285 - haut}`);
    }

    function ouvrir(e) {
        const texte = e.currentTarget.dataset.dimensions;
        const [hauteur, largeur] = lireTaille(texte);
        const t = MOTS[document.documentElement.lang] || MOTS.fr;
        // On garde la surface réelle et la forme de la photo, pour ne jamais déformer le tableau
        const ratio = tableau.getAttribute('width') / tableau.getAttribute('height');
        const h = Math.sqrt(hauteur * largeur / ratio), l = h * ratio;
        // Centre à hauteur des yeux (150 cm), sans toucher le canapé
        const bas = Math.max(98, 150 - h / 2);
        image.setAttribute('width', l);
        image.setAttribute('height', h);
        image.setAttribute('x', -l / 2);
        image.setAttribute('y', SOL - bas - h);
        image.setAttribute('href', tableau.dataset.grande || tableau.src);
        dessin.setAttribute('aria-label', `${tableau.alt}, ${texte}, ${t.canape}`);
        piece.setAttribute('aria-label', t.titre);
        trouver('em').textContent = tableau.alt;
        trouver('.cv-barre span').textContent = `${texte} (${t.canape})`;
        trouver('.g-fermer').setAttribute('aria-label', t.fermer);
        trouver('.cv-murs').setAttribute('aria-label', t.mur);
        piece.querySelectorAll('[data-mur]').forEach((b, i) => { b.title = t.noms[i]; b.setAttribute('aria-label', t.noms[i]); });
        autre.title = t.autre;
        autre.setAttribute('aria-label', t.autre);
        cadrer();
        piece.showModal();
    }

    peindre(MURS[0]);
    document.querySelectorAll('.chez-vous').forEach(b => b.addEventListener('click', ouvrir));
    piece.querySelectorAll('[data-mur]').forEach(b => b.addEventListener('click', () => peindre(b.dataset.mur)));
    autre.addEventListener('input', () => peindre(autre.value));
    trouver('.g-fermer').addEventListener('click', () => piece.close());
    window.addEventListener('resize', cadrer);

    // Le portfolio change de tableau : le bouton n'apparaît que si les dimensions sont connues
    window.preparerChezVous = (bouton, o) => {
        bouton.dataset.dimensions = o.dimensions || '';
        bouton.hidden = o.technique === 'sculpture' || !lireTaille(o.dimensions);
    };
})();
