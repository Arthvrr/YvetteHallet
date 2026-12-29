"""Ajoute de nouvelles peintures au site.

1. Déposer la photo dans originaux/ avec un nom simple, ex : poires-xiv-2027.jpg
2. Lancer : python3 convertir_images.py      (il faut Pillow : pip install pillow)
3. Copier la ligne affichée dans oeuvres.js et compléter le titre, la série, etc.
4. Lancer : python3 generer_pages.py         (crée la page de l'œuvre)

Seules les photos absentes de oeuvres.js et de correspondance.csv sont converties.
"""
import csv
from pathlib import Path
from PIL import Image, ImageOps

RACINE = Path(__file__).parent
SOURCE, GRAND, MINI = RACINE / "originaux", RACINE / "peintures", RACINE / "peintures" / "mini"

deja = {"pp.jpeg"}
correspondance = SOURCE / "correspondance.csv"
if correspondance.exists():
    with open(correspondance, encoding="utf-8") as f:
        deja |= {ligne["ancien fichier"] for ligne in csv.DictReader(f)}

for photo in sorted(SOURCE.iterdir()):
    if photo.suffix.lower() not in (".jpg", ".jpeg", ".png") or photo.name in deja:
        continue
    if (GRAND / f"{photo.stem}.webp").exists():
        continue
    image = ImageOps.exif_transpose(Image.open(photo)).convert("RGB")
    grande, mini = image.copy(), image.copy()
    grande.thumbnail((1800, 1800))
    grande.save(GRAND / f"{photo.stem}.webp", quality=84, method=6)
    mini.thumbnail((640, 640))
    mini.save(MINI / f"{photo.stem}.webp", quality=78, method=6)
    print(f'  {{ fichier: "{photo.stem}", titre: "", titreEn: "", titreEs: "", annee: null, series: [""], technique: "", '
          f'support: "", supportEn: "", supportEs: "", dimensions: null, l: {grande.width}, h: {grande.height} }},')
