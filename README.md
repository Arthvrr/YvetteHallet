# YvetteHallet

# 🎨 Yvette Hallet – Portfolio de Peintures

Bienvenue dans le portfolio en ligne de **Yvette Hallet**, peintre belge passionnée, qui crée des œuvres colorées sur des cartons de récupération, toiles, plexiglas et bois.  

---

## 🌟 À propos de l'artiste

Yvette HALLET dessine depuis sa plus tendre enfance et explore diverses techniques : encre, acrylique, huile, tempéra et même stylo à bille. Son support favori depuis 5 ans est le **carton**, qu’elle apprécie pour sa texture et son histoire intrinsèque.  

Elle aime peindre des natures mortes, mais aussi aborder des thèmes sociétaux comme le problème des migrants, en apportant une touche de douceur à sa créativité.  

**Biographie rapide :**
- Formation à l’IRAM (St-Luc) à Mons dans les années 90
- Académie des beaux-arts de Namur – sculpture
- Ateliers de peinture à Beauraing et transmission d’expérience depuis 2021
- Nombreux stages en France, Italie, Espagne et Grèce
- Prix et distinctions : 1987, 1998, 2003, 2011, 2013, 2018
- Depuis le Covid, exposition à sa Galerie CHEV'HALLET et à la Foire internationale d’Art Contemporain à Londres

---

## Contenu du site

- **Accueil** : une œuvre, les séries, un extrait de son histoire, des témoignages
- **Portfolio** : 203 œuvres classées par série, technique, période et format
- **À propos** : son histoire, ses expositions et ses prix
- **Contact**

Tout le site existe en français, en anglais et en espagnol (menu FR / EN / ES dans l'en-tête, ou lien direct avec `?lang=en` ou `?lang=es`), en clair et en sombre (il suit le réglage de l'appareil, sauf si le visiteur choisit).

Chaque œuvre a sa propre page dans `oeuvres/`, avec un aperçu quand on partage le lien et des œuvres similaires (même série, même sujet, couleurs proches, même technique, même époque).

---

Pour le visiteur :

- **Recherche par couleur** : les couleurs dominantes sont calculées à partir des photos par `generer_pages.py`
- **Mes coups de cœur** : gardés sur son appareil, à envoyer par e-mail ou à partager par un lien
- **Voir chez vous** : le tableau à l'échelle au-dessus d'un canapé, d'après le champ `dimensions`
- **Visite guidée** : diaporama en plein écran, `portfolio.html?visite=1` pour le lancer directement
- **Surprenez-moi** et **l'œuvre du jour** (sur l'accueil, elle change toute seule)

---

## Modifier le site

- **Corriger une œuvre** (titre, date, série, dimensions) : tout est dans `oeuvres.js`. Ensuite, lancer `python3 generer_pages.py`.
- **Ajouter une œuvre** : déposer la photo dans `originaux/`, lancer `python3 convertir_images.py`, coller la ligne affichée dans `oeuvres.js` et la compléter, puis lancer `python3 generer_pages.py`.
- **Changer l'en-tête ou le pied de page** : le modifier dans les 4 pages principales, puis relancer `python3 generer_pages.py` (il les reprend de `portfolio.html`).
- **Titres** : une majuscule à chaque mot, dans les trois langues.
- **Changer un texte** : le français est dans le HTML, l'anglais et l'espagnol juste à côté, dans `data-en="…"` et `data-es="…"`.

Ne pas modifier à la main `oeuvres/`, `peintures/partage/`, `similaires.js` ni `sitemap.xml` : le script les réécrit.

`originaux/` contient les photos en haute définition. Le dossier reste en local et n'est pas publié. `originaux/correspondance.csv` relie les anciens noms de fichiers aux nouveaux.

---

## Technologies

HTML, CSS et JavaScript sans framework. Python (Pillow) pour convertir les images en WebP. Police : Playfair Display.

---

## 📬 Contact

- Email : [yvettehallet@gmail.com](mailto:yvettehallet@gmail.com)  
- Facebook : [Profil Facebook](https://www.facebook.com/profile.php?id=100016873663558)  
- LinkedIn : [Profil LinkedIn](https://www.linkedin.com/in/yvette-hallet-213698125/)

---

## 🔗 Liens utiles

- [Version française](https://yvettehallet.be/?lang=fr)  
- [Version anglaise](https://yvettehallet.be/?lang=en)  

---

*Merci de visiter le portfolio de Yvette Hallet ! Chaque œuvre raconte une histoire et témoigne de sa créativité colorée et engagée.*  