// Boutons « Partager » : menu de partage du téléphone, ou copie du lien sur ordinateur.
// L'adresse à partager est dans data-url, le titre dans data-titre.
const MOTS = {
    fr: { partager: 'Partager', copier: 'Copiez ce lien :', copie: 'Lien copié' },
    en: { partager: 'Share', copier: 'Copy this link:', copie: 'Link copied' },
    es: { partager: 'Compartir', copier: 'Copie este enlace:', copie: 'Enlace copiado' }
};

document.querySelectorAll('.partager').forEach(bouton => bouton.addEventListener('click', async () => {
    const { url, titre } = bouton.dataset;
    if (navigator.share && matchMedia('(pointer: coarse)').matches) {
        try { await navigator.share({ title: titre, url }); } catch (e) { /* partage annulé */ }
        return;
    }
    const t = MOTS[document.documentElement.lang];
    try {
        await navigator.clipboard.writeText(url);
    } catch (e) {
        prompt(t.copier, url);
        return;
    }
    bouton.textContent = t.copie;
    clearTimeout(bouton.retour);
    bouton.retour = setTimeout(() => {
        bouton.textContent = MOTS[document.documentElement.lang].partager;
    }, 2000);
}));
