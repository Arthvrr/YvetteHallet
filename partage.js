// Boutons « Partager » : menu de partage du téléphone, ou copie du lien sur ordinateur.
// L'adresse à partager est dans data-url, le titre dans data-titre.
document.querySelectorAll('.partager').forEach(bouton => bouton.addEventListener('click', async () => {
    const { url, titre } = bouton.dataset;
    if (navigator.share && matchMedia('(pointer: coarse)').matches) {
        try { await navigator.share({ title: titre, url }); } catch (e) { /* partage annulé */ }
        return;
    }
    const anglais = document.documentElement.lang === 'en';
    try {
        await navigator.clipboard.writeText(url);
    } catch (e) {
        prompt(anglais ? 'Copy this link:' : 'Copiez ce lien :', url);
        return;
    }
    bouton.textContent = anglais ? 'Link copied' : 'Lien copié';
    clearTimeout(bouton.retour);
    bouton.retour = setTimeout(() => {
        bouton.textContent = document.documentElement.lang === 'en' ? 'Share' : 'Partager';
    }, 2000);
}));
