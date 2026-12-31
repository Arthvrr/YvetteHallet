// Affiche, filtre et agrandit les œuvres décrites dans oeuvres.js

const TEXTES = {
    fr: { toutes: 'Toutes', une: 'œuvre', plusieurs: 'œuvres', sansDate: 'Date inconnue', aucune: 'Aucune œuvre ne correspond à cette recherche.', coeurs: 'Mes coups de cœur', vide: 'Touchez le cœur à côté d’un tableau pour le retrouver ici.', recue: 'Une sélection partagée avec vous' },
    en: { toutes: 'All', une: 'work', plusieurs: 'works', sansDate: 'Date unknown', aucune: 'No work matches this search.', coeurs: 'My favourites', vide: 'Tap the heart next to a painting to find it here.', recue: 'A selection shared with you' },
    es: { toutes: 'Todas', une: 'obra', plusieurs: 'obras', sansDate: 'Fecha desconocida', aucune: 'Ninguna obra coincide con esta búsqueda.', coeurs: 'Mis favoritos', vide: 'Toque el corazón junto a un cuadro para encontrarlo aquí.', recue: 'Una selección compartida con usted' }
};

const $ = id => document.getElementById(id);
const grille = $('grille');
const visionneuse = $('visionneuse');
let serie = 'all'; // une série de oeuvres.js, 'all', 'coeurs' ou 'recue' (sélection reçue par un lien)
let couleur = null;
let recue = [];
let visibles = [];
let position = 0;

// Renvoie un champ dans la langue choisie s'il est traduit, sinon en français
const SUFFIXES = { fr: '', en: 'En', es: 'Es' };
const champ = (o, nom) => o[nom + SUFFIXES[langueActuelle()]] || o[nom];
const format = o => {
    const ratio = o.l / o.h;
    return ratio > 1.08 ? 'paysage' : ratio < 0.92 ? 'portrait' : 'carre';
};
const sansAccents = t => t.toLowerCase().replace(/œ/g, 'oe').replace(/’/g, "'").normalize('NFD').replace(/[\u0300-\u036f]/g, '');

function creer(balise, classe, texte) {
    const el = document.createElement(balise);
    if (classe) el.className = classe;
    if (texte) el.textContent = texte;
    return el;
}

function dansPeriode(o, periode) {
    if (periode === 'all') return true;
    if (!o.annee) return false;
    const [debut, fin = debut] = periode.split('-').map(Number);
    return o.annee >= debut && o.annee <= fin;
}

function afficherSeries() {
    const rang = ['fr', 'en', 'es'].indexOf(langueActuelle());
    const boutons = [['all', TEXTES[langueActuelle()].toutes], ...Object.entries(SERIES).map(([id, noms]) => [id, noms[rang]])];
    const t = TEXTES[langueActuelle()];
    boutons.splice(1, 0, ['coeurs', `♥\uFE0E ${t.coeurs} (${Coeurs.liste().length})`]);
    if (recue.length) boutons.splice(1, 0, ['recue', t.recue]);
    $('series').replaceChildren(...boutons.map(([id, nom]) => {
        const b = creer('button', 'serie-btn', nom);
        b.type = 'button';
        b.setAttribute('aria-pressed', id === serie);
        b.addEventListener('click', () => {
            serie = id;
            $('series').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
            afficherGrille();
        });
        return b;
    }));
}

function dansSerie(o) {
    if (serie === 'all') return true;
    if (serie === 'coeurs') return Coeurs.liste().includes(o.fichier);
    if (serie === 'recue') return recue.includes(o.fichier);
    return o.series.includes(serie);
}

// Barre au-dessus de mes coups de cœur : les envoyer à Yvette ou les partager
function afficherSelection() {
    const choix = OEUVRES.filter(o => Coeurs.liste().includes(o.fichier));
    const miens = serie === 'coeurs' && choix.length > 0;
    $('selection').hidden = !miens;
    if (!miens) return;
    const lien = `https://yvettehallet.be/portfolio.html?oeuvres=${choix.map(o => o.fichier).join(',')}`;
    const [objet, debut] = {
        fr: ['Mes coups de cœur', 'Bonjour Yvette,\n\nVoici les œuvres que j’ai préférées :'],
        en: ['My favourite works', 'Hello Yvette,\n\nHere are the works I liked best:'],
        es: ['Mis obras favoritas', 'Hola, Yvette:\n\nEstas son las obras que más me han gustado:']
    }[langueActuelle()];
    const corps = `${debut}\n${choix.map(o => `- ${champ(o, 'titre')}`).join('\n')}\n\n${lien}\n\n`;
    $('selection-mail').href = mail(objet, corps);
    $('selection-partager').dataset.url = lien;
    $('selection-partager').dataset.titre = `${TEXTES[langueActuelle()].coeurs} - Yvette Hallet`;
}

function afficherGrille() {
    const t = TEXTES[langueActuelle()];
    const technique = $('style-select').value;
    const periode = $('year-select').value;
    const forme = $('shape-select').value;
    const recherche = sansAccents($('search-input').value.trim());

    visibles = OEUVRES.filter(o =>
        dansSerie(o) &&
        (!couleur || COULEURS[o.fichier].includes(couleur)) &&
        (technique === 'all' || o.technique === technique) &&
        (forme === 'all' || format(o) === forme) &&
        dansPeriode(o, periode) &&
        sansAccents([o.titre, o.titreEn, o.titreEs].join(' ')).includes(recherche)
    );

    // Les tableaux où la couleur domine le plus d'abord
    if (couleur) visibles.sort((a, b) => COULEURS[a.fichier].indexOf(couleur) - COULEURS[b.fichier].indexOf(couleur));

    grille.replaceChildren(...visibles.map((o, i) => {
        const carte = creer('a', 'oeuvre');
        carte.href = `oeuvres/${o.fichier}.html`;
        const cadre = creer('span', 'oeuvre-image');
        const img = creer('img');
        img.loading = 'lazy';
        img.decoding = 'async';
        img.width = o.l;
        img.height = o.h;
        img.alt = '';
        img.src = `peintures/mini/${o.fichier}.webp`;
        cadre.append(img);
        const dimensions = (champ(o, 'dimensions') || '').replace(/ ([×c])/g, '\u00a0$1').replace(/× /g, '×\u00a0'); // insécables
        const details = [champ(o, 'support'), dimensions, o.annee].filter(Boolean).join(', ');
        carte.append(cadre, creer('span', 'oeuvre-titre', champ(o, 'titre')), creer('span', 'oeuvre-details', details));
        carte.addEventListener('click', e => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // ouvrir dans un nouvel onglet
            e.preventDefault();
            montrer(i);
            visionneuse.showModal();
        });
        const coeur = creer('button', 'coeur');
        coeur.type = 'button';
        coeur.dataset.oeuvre = o.fichier;
        const bloc = creer('div', 'carte');
        bloc.append(carte, coeur);
        return bloc;
    }));
    Coeurs.actualiser();
    afficherSelection();

    $('compteur').textContent = visibles.length
        ? `${visibles.length} ${visibles.length > 1 ? t.plusieurs : t.une}`
        : serie === 'coeurs' && !Coeurs.liste().length ? t.vide : t.aucune;

    // L'adresse garde la série, pour pouvoir partager un lien vers elle
    const url = new URL(location);
    if (serie !== 'recue') url.searchParams.delete('oeuvres');
    if (serie === 'all' || serie === 'recue') url.searchParams.delete('serie'); else url.searchParams.set('serie', serie);
    ['style', 'visite', 'surprise'].forEach(p => url.searchParams.delete(p));
    try { history.replaceState(null, '', url); } catch (e) { /* page ouverte en local */ }
}

const mail = (objet, corps) =>
    `mailto:yvette.hallet@gmail.com?subject=${encodeURIComponent(objet)}&body=${encodeURIComponent(corps.replace(/\n/g, '\r\n'))}`;

// E-mail prérempli (même texte que dans generer_pages.py)
function lienDemande(o, page) {
    const details = [champ(o, 'support'), champ(o, 'dimensions'), o.annee].filter(Boolean).join(', ');
    const titre = champ(o, 'titre');
    const [objet, debut] = {
        fr: [`Demande au sujet de « ${titre} »`, 'Bonjour Yvette,\n\nJ’aimerais en savoir plus sur cette œuvre :'],
        en: [`Enquiry about “${titre}”`, 'Hello Yvette,\n\nI would like to know more about this work:'],
        es: [`Consulta sobre «${titre}»`, 'Hola, Yvette:\n\nMe gustaría saber más sobre esta obra:']
    }[langueActuelle()];
    const corps = `${debut}\n${titre} (${details})\n${page}\n\n`;
    return mail(objet, corps);
}

// Œuvre proposée sous le tableau : elle s'ouvre sur sa page
function vignette(o) {
    const lien = creer('a', 'oeuvre');
    lien.href = `oeuvres/${o.fichier}.html`;
    const cadre = creer('span', 'oeuvre-image');
    const img = creer('img');
    img.loading = 'lazy';
    img.alt = '';
    img.width = o.l;
    img.height = o.h;
    img.src = `peintures/mini/${o.fichier}.webp`;
    cadre.append(img);
    lien.append(cadre, creer('span', 'oeuvre-titre', champ(o, 'titre')));
    return lien;
}

function montrer(i) {
    position = (i + visibles.length) % visibles.length;
    const o = visibles[position];
    const img = $('v-image');

    // La miniature s'affiche tout de suite, la grande image la remplace dès qu'elle est prête
    img.width = o.l;
    img.height = o.h;
    img.style.setProperty('--ratio', o.l / o.h);
    img.style.setProperty('--largeur', o.l + 'px');
    img.alt = champ(o, 'titre');
    img.src = `peintures/mini/${o.fichier}.webp`;
    img.dataset.grande = `peintures/${o.fichier}.webp`; // pour plein-ecran.js
    const grande = new Image();
    grande.onload = () => { if (visibles[position] === o) img.src = grande.src; };
    grande.src = `peintures/${o.fichier}.webp`;

    $('v-titre').textContent = champ(o, 'titre');
    $('v-coeur').dataset.oeuvre = o.fichier;
    preparerChezVous($('v-chez-vous'), o);
    $('v-support').textContent = champ(o, 'support');
    $('v-dimensions').textContent = champ(o, 'dimensions') || '';
    $('v-annee').textContent = o.annee || TEXTES[langueActuelle()].sansDate;
    $('v-note').textContent = champ(o, 'note') || '';
    const page = `https://yvettehallet.be/oeuvres/${o.fichier}.html`;
    $('v-demande').href = lienDemande(o, page);
    $('v-page').href = `oeuvres/${o.fichier}.html`;
    $('v-partager').dataset.url = page;
    $('v-partager').dataset.titre = `${champ(o, 'titre')} - Yvette Hallet`;
    $('v-position').textContent = `${position + 1} / ${visibles.length}`;
    $('v-similaires').replaceChildren(...(SIMILAIRES[o.fichier] || []).map(fichier => vignette(OEUVRES.find(x => x.fichier === fichier))));
    Coeurs.actualiser();
    visionneuse.scrollTop = 0;
}

$('v-precedent').addEventListener('click', () => montrer(position - 1));
$('v-suivant').addEventListener('click', () => montrer(position + 1));
$('v-fermer').addEventListener('click', () => visionneuse.close());
visionneuse.addEventListener('click', e => { if (e.target === visionneuse) visionneuse.close(); });
visionneuse.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') montrer(position + 1);
    if (e.key === 'ArrowLeft') montrer(position - 1);
});

// Un cœur ajouté ou retiré : le compte change tout de suite, la grille à la fermeture du tableau
let aRefaire = false;
document.addEventListener('coeurs', () => {
    afficherSeries();
    if (serie !== 'coeurs') return;
    if (visionneuse.open) aRefaire = true; else afficherGrille();
});
visionneuse.addEventListener('close', () => {
    if (aRefaire) afficherGrille();
    aRefaire = false;
});

function choisirCouleur(c) {
    couleur = c;
    document.querySelectorAll('[data-couleur]').forEach(b => b.setAttribute('aria-pressed', b.dataset.couleur === couleur));
}
document.querySelectorAll('[data-couleur]').forEach(b => b.addEventListener('click', () => {
    choisirCouleur(b.dataset.couleur === couleur ? null : b.dataset.couleur);
    afficherGrille();
}));

function surprendre() {
    if (!visibles.length) return;
    montrer(Math.floor(Math.random() * visibles.length));
    visionneuse.showModal();
}
$('surprise').addEventListener('click', surprendre);
$('visite-btn').addEventListener('click', () => Visite.lancer(visibles));

$('filtres-btn').addEventListener('click', () => {
    const ouvert = $('filtres').classList.toggle('ouvert');
    $('filtres-btn').setAttribute('aria-expanded', ouvert);
});
['style-select', 'year-select', 'shape-select'].forEach(id => $(id).addEventListener('change', afficherGrille));
$('search-input').addEventListener('input', afficherGrille);
$('reset-btn').addEventListener('click', () => {
    serie = 'all';
    choisirCouleur(null);
    $('search-input').value = '';
    ['style-select', 'year-select', 'shape-select'].forEach(id => { $(id).value = 'all'; });
    afficherSeries();
    afficherGrille();
});

document.addEventListener('langue', () => { afficherSeries(); afficherGrille(); });

// Liens directs : portfolio.html?serie=fruits ou ?style=huile-toile
const parametres = new URLSearchParams(location.search);
if (parametres.get('serie') === 'coeurs' || Object.hasOwn(SERIES, parametres.get('serie') || '')) serie = parametres.get('serie');
// Sélection reçue : portfolio.html?oeuvres=poire-ii-2025,les-oies-2017
recue = (parametres.get('oeuvres') || '').split(',').filter(f => OEUVRES.some(o => o.fichier === f));
if (recue.length) serie = 'recue';
// Depuis l'accueil : ?surprise=1 ou ?visite=1, une fois la langue choisie et la grille affichée
window.addEventListener('DOMContentLoaded', () => {
    if (parametres.has('surprise')) surprendre();
    if (parametres.has('visite')) Visite.lancer(visibles);
});
if ([...$('style-select').options].some(o => o.value === parametres.get('style'))) $('style-select').value = parametres.get('style');
