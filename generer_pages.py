"""Crée la page de chaque œuvre à partir de oeuvres.js.

À lancer après chaque modification de oeuvres.js :  python3 generer_pages.py
(il faut Pillow, pour comparer les couleurs et créer les images de partage : pip install pillow)

Produit : oeuvres/*.html, similaires.js, peintures/partage/*.jpg, sitemap.xml.
Ne pas modifier ces fichiers à la main, ils sont réécrits à chaque fois.
L'en-tête et le pied de page sont repris de portfolio.html.
"""
import json
import math
import re
from html import escape
from pathlib import Path
from urllib.parse import quote

RACINE = Path(__file__).parent
SITE = "https://yvettehallet.be"
MAIL = "yvette.hallet@gmail.com"


def lire(nom, texte):
    """Lit « const NOM = … ; » de oeuvres.js, en tolérant les commentaires et virgules finales."""
    brut = re.search(rf"^const {nom} = (.*?)^[\]}}];", texte, re.S | re.M)
    valeur = brut.group(0).split("=", 1)[1].strip().rstrip(";")
    chaine = r'"(?:\\.|[^"\\])*"'
    valeur = re.sub(rf"({chaine})|//[^\n]*", lambda m: m.group(1) or "", valeur)
    valeur = re.sub(rf"({chaine})|(\w+)\s*:", lambda m: m.group(1) or f'"{m.group(2)}":', valeur)
    valeur = re.sub(rf"({chaine})|,(\s*[\]}}])", lambda m: m.group(1) or m.group(2), valeur)
    return json.loads(valeur)


def demande(titre, details, url, langue="fr"):
    """E-mail prérempli (même texte que dans portfolio.js)."""
    objet, debut = {
        "fr": (f"Demande au sujet de « {titre} »", "Bonjour Yvette,\n\nJ’aimerais en savoir plus sur cette œuvre :"),
        "en": (f"Enquiry about “{titre}”", "Hello Yvette,\n\nI would like to know more about this work:"),
        "es": (f"Consulta sobre «{titre}»", "Hola, Yvette:\n\nMe gustaría saber más sobre esta obra:"),
    }[langue]
    corps = f"{debut}\n{titre} ({details})\n{url}\n\n"
    return f"mailto:{MAIL}?subject={quote(objet)}&body={quote(corps.replace(chr(10), chr(13) + chr(10)))}"


def image_partage(source, cible):
    """Aperçu 1200 x 630 pour WhatsApp, Facebook… avec le tableau entier, jamais coupé."""
    from PIL import Image
    fond = Image.new("RGB", (1200, 630), "#f3f1ed")
    tableau = Image.open(source).convert("RGB")
    echelle = min(1100 / tableau.width, 570 / tableau.height)
    tableau = tableau.resize((round(tableau.width * echelle), round(tableau.height * echelle)), Image.LANCZOS)
    fond.paste(tableau, ((1200 - tableau.width) // 2, (630 - tableau.height) // 2))
    fond.save(cible, quality=80, optimize=True, progressive=True)


def couleurs(fichier):
    """Part de chaque couleur dans le tableau (espace Lab, proche de ce que l'œil perçoit)."""
    from PIL import Image
    image = Image.open(RACINE / "peintures" / "mini" / f"{fichier}.webp").convert("RGB").resize((40, 40))
    lab = image.convert("LAB")
    parts = {}
    for l, a, b in zip(*(canal.tobytes() for canal in lab.split())):
        case = (l // 52, a // 14, b // 14)
        parts[case] = parts.get(case, 0) + 1 / 1600
    return parts


def teinte(l, a, b):
    """Nom de la couleur d'un point (l de 0 à 100, a et b de -128 à 127)."""
    force, angle = math.hypot(a, b), math.degrees(math.atan2(b, a)) % 360
    if l < 20 and force < 14:
        return "noir"
    if force < 11:
        return "blanc" if l > 80 else "gris"
    if angle < 12 or angle >= 335:
        return "rose" if l > 42 else "rouge"
    if angle < 47:
        return "rouge" if force > 38 else "brun"
    if angle < 76:
        return "orange" if force > 42 else "brun"
    if angle < 100:
        return "jaune" if force > 32 else "brun" if l < 60 else "blanc" if l > 80 and force < 16 else "beige"
    if angle < 190:
        return "vert"
    return "bleu" if angle < 300 else "violet"


# Part du tableau à partir de laquelle on le retrouve en cherchant cette couleur
SEUILS = {"rouge": 0.2, "orange": 0.2, "vert": 0.07, "bleu": 0.17, "brun": 0.4, "gris": 0.55, "noir": 0.17}


def couleurs_dominantes(fichier):
    from PIL import Image
    image = Image.open(RACINE / "peintures" / "mini" / f"{fichier}.webp").convert("RGB").resize((60, 60))
    parts = dict.fromkeys(SEUILS, 0)
    for l, a, b in zip(*(canal.tobytes() for canal in image.convert("LAB").split())):
        nom = teinte(l / 2.55, a - 128, b - 128)  # 128 = gris neutre
        nom = {"rose": "rouge", "violet": "bleu", "beige": "brun", "jaune": "orange", "blanc": "gris"}.get(nom, nom)
        parts[nom] += 1 / 3600
    # La couleur la plus présente compte toujours ; les plus marquées d'abord
    principale = max(parts, key=parts.get)
    return sorted((c for c, v in parts.items() if v >= SEUILS[c] or c == principale), key=lambda c: -parts[c])


def similaires(oeuvres, nombre=4):
    """Pour chaque œuvre, les plus proches : même série et même sujet d'abord, puis couleurs, technique et époque."""
    palettes = {o["fichier"]: couleurs(o["fichier"]) for o in oeuvres}
    # « Poires XII » et « Poire I » ont le même sujet : poire
    sujet = {o["fichier"]: re.sub(r" [IVX]+$", "", o["titre"]).lower().rstrip("s") for o in oeuvres}

    def proximite(o, x):
        p, q = palettes[o["fichier"]], palettes[x["fichier"]]
        note = 3 * sum(min(v, q.get(case, 0)) for case, v in p.items())
        note += 1.5 * bool(set(o["series"]) & set(x["series"]))
        note += 0.8 * (sujet[o["fichier"]] == sujet[x["fichier"]])
        note += 0.4 * (o["technique"] == x["technique"])
        if o["annee"] and x["annee"]:
            note += 0.4 * max(0, 1 - abs(o["annee"] - x["annee"]) / 10)
        return note

    return {o["fichier"]: sorted((x for x in oeuvres if x is not o), key=lambda x: -proximite(o, x))[:nombre] for o in oeuvres}


def page(o, series, oeuvres, proches, entete, pied):
    t, ten, tes = (escape(o[c]) for c in ("titre", "titreEn", "titreEs"))
    url = f"{SITE}/oeuvres/{o['fichier']}.html"
    annee = str(o["annee"]) if o["annee"] else ""
    dim = o["dimensions"] or ""
    dim_en, dim_es = o.get("dimensionsEn") or dim, o.get("dimensionsEs") or dim
    details = ", ".join(x for x in (o["support"], dim, annee) if x)
    details_en = ", ".join(x for x in (o["supportEn"], dim_en, annee) if x)
    details_es = ", ".join(x for x in (o["supportEs"], dim_es, annee) if x)
    description = f"{t}, {escape(details[0].lower() + details[1:])}. Une œuvre d’Yvette Hallet, artiste peintre belge."

    serie = o["series"][0]
    freres = [x for x in oeuvres if serie in x["series"]]
    i = freres.index(o)
    avant, apres = freres[i - 1], freres[(i + 1) % len(freres)]

    donnees = {
        "@context": "https://schema.org", "@type": "VisualArtwork", "name": o["titre"], "url": url,
        "image": f"{SITE}/peintures/{o['fichier']}.webp", "artMedium": o["support"],
        "creator": {"@type": "Person", "name": "Yvette Hallet", "url": f"{SITE}/about.html"},
    }
    if annee:
        donnees["dateCreated"] = annee
    donnees = json.dumps(donnees, ensure_ascii=False).replace("</", "<\\/")

    def ligne(fr, en, es):
        return f'<p data-en="{escape(en)}" data-es="{escape(es)}">{escape(fr)}</p>\n                ' if fr else ""

    # « Voir chez vous » demande une vraie taille (pas une sculpture ni un ensemble de panneaux)
    chez_vous = ""
    if o["technique"] != "sculpture" and re.match(r"\d+([.,]\d+)? × \d", dim):
        chez_vous = f'<button type="button" class="lien chez-vous" data-dimensions="{dim}" data-en="See it in your home" data-es="Ver en su casa">Voir chez vous</button>\n                    '

    vignettes = "\n".join(f'''                <a class="oeuvre" href="oeuvres/{x['fichier']}.html">
                    <span class="oeuvre-image"><img src="peintures/mini/{x['fichier']}.webp" alt="" width="{x['l']}" height="{x['h']}" loading="lazy"></span>
                    <span class="oeuvre-titre" data-en="{escape(x['titreEn'])}" data-es="{escape(x['titreEs'])}">{escape(x['titre'])}</span>
                </a>''' for x in proches)

    return f'''<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <base href="../">
    <title data-en="{ten} - Yvette Hallet" data-es="{tes} - Yvette Hallet">{t} - Yvette Hallet</title>
    <meta name="description" content="{description}">
    <link rel="canonical" href="{url}">
    <meta property="og:type" content="article">
    <meta property="og:site_name" content="Yvette Hallet">
    <meta property="og:locale" content="fr_BE">
    <meta property="og:title" content="{t} - Yvette Hallet">
    <meta property="og:description" content="{escape(details)}">
    <meta property="og:url" content="{url}">
    <meta property="og:image" content="{SITE}/peintures/partage/{o['fichier']}.jpg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="{t}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="theme-color" content="#ffffff">
    <script src="theme.js"></script>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">

    <link rel="stylesheet" href="style.css">
    <link rel="icon" type="image/x-icon" href="logo/logo_black.ico">
    <script type="application/ld+json">{donnees}</script>
</head>
<body>
    {entete}

    <main>
        <article class="fiche">
            <div class="fiche-image">
                <img src="peintures/{o['fichier']}.webp" alt="{t}" data-en-alt="{ten}" data-es-alt="{tes}" width="{o['l']}" height="{o['h']}" style="--ratio: {o['l'] / o['h']:.4f}; --largeur: {o['l']}px" fetchpriority="high">
            </div>
            <div>
                <div class="titre-coeur"><h1 data-en="{ten}" data-es="{tes}">{t}</h1><button type="button" class="coeur" data-oeuvre="{o['fichier']}"></button></div>
                {ligne(o["support"], o["supportEn"], o["supportEs"])}{ligne(dim, dim_en, dim_es)}{ligne(annee or "Date inconnue", annee or "Date unknown", annee or "Fecha desconocida")}{ligne(o.get("note"), o.get("noteEn") or "", o.get("noteEs") or "")}<p class="fiche-serie"><a href="portfolio.html?serie={serie}" data-en="{escape(series[serie][1])}" data-es="{escape(series[serie][2])}">{escape(series[serie][0])}</a></p>
                <div class="actions">
                    <button type="button" class="lien agrandir" data-en="View full screen" data-es="Ver en pantalla completa">Voir en plein écran</button>
                    {chez_vous}<a class="lien" href="{escape(demande(o['titre'], details, url))}" data-en-href="{escape(demande(o['titreEn'], details_en, url, 'en'))}" data-es-href="{escape(demande(o['titreEs'], details_es, url, 'es'))}" data-en="Enquire about this work" data-es="Consultar sobre esta obra">Se renseigner sur cette œuvre</a>
                    <button type="button" class="lien partager" data-url="{url}" data-titre="{t} - Yvette Hallet" data-en="Share" data-es="Compartir">Partager</button>
                    <a class="lien voir-coeurs" href="portfolio.html?serie=coeurs" hidden></a>
                </div>
                <p class="fiche-mail">{MAIL}</p>
            </div>
        </article>

        <nav class="voisines" aria-label="Œuvres de la même série" data-en-aria-label="Works in the same series" data-es-aria-label="Obras de la misma serie">
            <a href="oeuvres/{avant['fichier']}.html" rel="prev">&larr; <span data-en="{escape(avant['titreEn'])}" data-es="{escape(avant['titreEs'])}">{escape(avant['titre'])}</span></a>
            <a href="oeuvres/{apres['fichier']}.html" rel="next"><span data-en="{escape(apres['titreEn'])}" data-es="{escape(apres['titreEs'])}">{escape(apres['titre'])}</span> &rarr;</a>
        </nav>

        <section class="similaires">
            <h2 data-en="Similar works" data-es="Obras similares">Œuvres similaires</h2>
            <div class="grille">
{vignettes}
            </div>
        </section>
    </main>

    {pied}

    <script src="coeurs.js"></script>
    <script src="chez-vous.js"></script>
    <script src="partage.js"></script>
    <script src="plein-ecran.js"></script>
    <script src="i18n.js"></script>
</body>
</html>
'''


def main():
    texte = (RACINE / "oeuvres.js").read_text(encoding="utf-8")
    series, oeuvres = lire("SERIES", texte), lire("OEUVRES", texte)
    for o in oeuvres:
        inconnues = [s for s in o["series"] if s not in series]
        if inconnues or not (RACINE / "peintures" / f"{o['fichier']}.webp").exists():
            raise SystemExit(f"{o['titre']} : série inconnue {inconnues} ou image {o['fichier']}.webp introuvable")
    if len({o["fichier"] for o in oeuvres}) != len(oeuvres):
        raise SystemExit("Deux œuvres ont le même « fichier » dans oeuvres.js")

    modele = (RACINE / "portfolio.html").read_text(encoding="utf-8")
    entete = re.search(r"<header.*?</header>", modele, re.S).group(0).replace('aria-current="page"', 'aria-current="true"')
    pied = re.search(r"<footer.*?</footer>", modele, re.S).group(0)

    dossier, partage = RACINE / "oeuvres", RACINE / "peintures" / "partage"
    dossier.mkdir(exist_ok=True)
    partage.mkdir(exist_ok=True)
    noms = {o["fichier"] for o in oeuvres}
    for ancienne in dossier.glob("*.html"):
        if ancienne.stem not in noms:
            ancienne.unlink()

    images = {o["fichier"]: o["fichier"] for o in oeuvres} | {"accueil": "dialogue-2025", "portfolio": "argumentation-2025"}
    for cible, source in images.items():
        if not (partage / f"{cible}.jpg").exists():
            image_partage(RACINE / "peintures" / f"{source}.webp", partage / f"{cible}.jpg")

    proches = similaires(oeuvres)
    (RACINE / "similaires.js").write_text(
        "// Créé par generer_pages.py, ne pas modifier : les œuvres proches et les couleurs dominantes de chaque œuvre\nconst SIMILAIRES = "
        + json.dumps({f: [x["fichier"] for x in liste] for f, liste in proches.items()}, indent=0) + ";\nconst COULEURS = "
        + json.dumps({o["fichier"]: couleurs_dominantes(o["fichier"]) for o in oeuvres}).replace("], ", "],\n") + ";\n", encoding="utf-8")

    for o in oeuvres:
        (dossier / f"{o['fichier']}.html").write_text(page(o, series, oeuvres, proches[o["fichier"]], entete, pied), encoding="utf-8")

    adresses = ["", "portfolio.html", "about.html", "contact.html"] + [f"oeuvres/{o['fichier']}.html" for o in oeuvres]
    lignes = "\n".join(f"  <url><loc>{SITE}/{a}</loc></url>" for a in adresses)
    (RACINE / "sitemap.xml").write_text(
        f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{lignes}\n</urlset>\n', encoding="utf-8")
    print(f"{len(oeuvres)} pages créées.")


if __name__ == "__main__":
    main()
