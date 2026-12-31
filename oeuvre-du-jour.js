// L'œuvre du jour, sur l'accueil : la même pour tous les visiteurs, et toutes les œuvres passent avant de recommencer.
(function () {
    const section = document.getElementById('jour');
    const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
    let pas = 89; // saut d'un jour à l'autre, pour ne pas suivre l'ordre du portfolio
    while (pgcd(pas, OEUVRES.length) !== 1) pas++;
    const d = new Date();
    const jour = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5;
    const o = OEUVRES[(jour * pas) % OEUVRES.length];

    const image = section.querySelector('img');
    image.width = o.l;
    image.height = o.h;
    image.style.setProperty('--ratio', o.l / o.h);
    image.style.setProperty('--largeur', o.l + 'px');
    image.src = `peintures/${o.fichier}.webp`;
    section.querySelectorAll('.jour-lien').forEach(a => { a.href = `oeuvres/${o.fichier}.html`; });
    section.hidden = false;

    document.addEventListener('langue', () => {
        const champ = nom => o[nom + { fr: '', en: 'En', es: 'Es' }[langueActuelle()]] || o[nom];
        image.alt = champ('titre');
        section.querySelector('.jour-titre').textContent = champ('titre');
        section.querySelector('.jour-details').textContent = [champ('support'), champ('dimensions'), o.annee].filter(Boolean).join(', ');
        section.querySelector('time').textContent = d.toLocaleDateString(langueActuelle(), { day: 'numeric', month: 'long' });
    });
})();
