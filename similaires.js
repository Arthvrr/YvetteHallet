// Créé par generer_pages.py, ne pas modifier : les œuvres proches et les couleurs dominantes de chaque œuvre
const SIMILAIRES = {
"ou-est-ma-place-2026": [
"abstraction-xxi-2026",
"women-compromise-2026",
"acheminement-2026",
"computer-2026"
],
"abstraction-xxi-2026": [
"acheminement-2026",
"women-compromise-2026",
"ou-est-ma-place-2026",
"abstraction-xix-2025"
],
"vitrail-2026": [
"women-compromise-2026",
"acheminement-2026",
"abstraction-xxi-2026",
"ou-est-ma-place-2026"
],
"acheminement-2026": [
"abstraction-xxi-2026",
"women-compromise-2026",
"computer-2026",
"ou-est-ma-place-2026"
],
"solidarity-2026": [
"recreation-2026",
"entraide-2026",
"ensemble-2013",
"les-femmes-solidaires-2012"
],
"women-compromise-2026": [
"abstraction-xxi-2026",
"ou-est-ma-place-2026",
"acheminement-2026",
"computer-2026"
],
"computer-2026": [
"acheminement-2026",
"abstraction-xxi-2026",
"women-compromise-2026",
"ou-est-ma-place-2026"
],
"recreation-2026": [
"solidarity-2026",
"entraide-2026",
"ensemble-2013",
"solidarite-plexiglas"
],
"entraide-2026": [
"solidarite-plexiglas",
"solidarity-2026",
"sans-titre-la-foule-i-2021",
"recreation-2026"
],
"abstraction-xviii-2025": [
"abstraction-xvi-2021",
"abstraction-xvii-2023",
"abstraction-xiv-2018",
"abstraction-xv-2018"
],
"poires-xii-2025": [
"poires-xiii-2025",
"poires-ix-2020",
"poires-v-2016",
"poires-xi-2024"
],
"poires-xiii-2025": [
"poires-xii-2025",
"poires-ix-2020",
"poires-vi-2017",
"poire-i-2025"
],
"portraits-i-2025": [
"portraits-ii-2025",
"portrait-de-leon-2015",
"portrait-de-papilou-2025",
"portraits-a-la-maniere-des-primitifs-flamands-2015"
],
"pommes-v-2025": [
"poires-viii-2020",
"poires-xi-2024",
"poires-vii-2018",
"poire-ii-2025"
],
"chaleur-intense-en-ete-2025": [
"vache-et-veau-2022",
"la-vache-huguette-2022",
"le-troupeau-iii-2023",
"les-poules-2009"
],
"portrait-de-papilou-2025": [
"portraits-i-2025",
"portrait-de-camille-2014",
"nu-descendant-l-escalier-d-apres-marcel-duchamp-2018",
"l-epouse-de-vermeer-prefere-le-papier-a-l-e-mail-2017"
],
"abstraction-xix-2025": [
"abstraction-xxi-2026",
"acheminement-2026",
"abstraction-xx-2025",
"abstraction-x-2015"
],
"nature-silencieuse-xix-2025": [
"nature-silencieuse-xx-2025",
"nature-silencieuse-xxii-2025",
"nature-silencieuse-xxi-2025",
"nature-silencieuse-xiii-2021"
],
"dialogue-2025": [
"lenteur-2025",
"murmure-2025",
"argumentation-2025",
"joie-silencieuse-2025"
],
"patience-2025": [
"argumentation-2025",
"partage-2025",
"joie-silencieuse-2025",
"nature-silencieuse-xxii-2025"
],
"nature-silencieuse-xx-2025": [
"nature-silencieuse-xix-2025",
"nature-silencieuse-xxii-2025",
"nature-silencieuse-xxi-2025",
"nature-silencieuse-xiii-2021"
],
"lenteur-2025": [
"dialogue-2025",
"argumentation-2025",
"joie-silencieuse-2025",
"murmure-2025"
],
"murmure-2025": [
"dialogue-2025",
"lenteur-2025",
"nature-silencieuse-xxii-2025",
"argumentation-2025"
],
"portraits-ii-2025": [
"portraits-i-2025",
"soins-palliatifs",
"a-la-maniere-des-primitifs-flamands-2015",
"portrait-de-camille-2014"
],
"argumentation-2025": [
"joie-silencieuse-2025",
"partage-2025",
"lenteur-2025",
"dialogue-2025"
],
"abstraction-xx-2025": [
"abstraction-xxi-2026",
"abstraction-xix-2025",
"ou-est-ma-place-2026",
"abstraction-x-2015"
],
"poire-i-2025": [
"poire-ii-2025",
"poires-vi-2017",
"poires-i-2014",
"poires-ix-2020"
],
"poire-ii-2025": [
"poire-i-2025",
"poires-i-2014",
"poires-viii-2020",
"poires-xi-2024"
],
"joie-silencieuse-2025": [
"argumentation-2025",
"lenteur-2025",
"dialogue-2025",
"murmure-2025"
],
"partage-2025": [
"nature-silencieuse-xiii-2021",
"argumentation-2025",
"nature-silencieuse-xvii-2024",
"joie-silencieuse-2025"
],
"nature-silencieuse-xxi-2025": [
"nature-silencieuse-xviii-2024",
"nature-silencieuse-vi-2017",
"nature-silencieuse-vii-2017",
"nature-silencieuse-xii-2021"
],
"nature-silencieuse-xxii-2025": [
"nature-silencieuse-xiv-2023",
"murmure-2025",
"nature-silencieuse-xii-2021",
"argumentation-2025"
],
"sans-titre-strates-2024": [
"abstraction-xvii-2023",
"abstraction-xxii",
"abstraction-xviii-2025",
"sans-titre-l-oeuf-1987"
],
"poires-xi-2024": [
"poires-viii-2020",
"poires-vii-2018",
"poires-x-2023",
"poires-iii-2016"
],
"ma-ferme-2024": [
"baie-de-somme-vi-2024",
"baie-de-somme-vii-2024",
"baie-de-somme-iv-2021",
"chaleur-intense-en-ete-2025"
],
"confitures-vi-2024": [
"confitures-v-2021",
"confitures-iii-2015",
"confitures-i-2013",
"confitures-iv-2016"
],
"baie-de-somme-vi-2024": [
"baie-de-somme-vii-2024",
"baie-de-somme-v-2023",
"baie-de-somme-iv-2021",
"baie-de-somme-i-2017"
],
"baie-de-somme-vii-2024": [
"baie-de-somme-vi-2024",
"baie-de-somme-v-2023",
"baie-de-somme-iv-2021",
"baie-de-somme-i-2017"
],
"nature-silencieuse-xvii-2024": [
"nature-silencieuse-xiii-2021",
"nature-silencieuse-xiv-2023",
"nature-silencieuse-xv-2023",
"partage-2025"
],
"nature-silencieuse-xviii-2024": [
"nature-silencieuse-xxi-2025",
"nature-silencieuse-vii-2017",
"nature-silencieuse-vi-2017",
"nature-silencieuse-xi-2020"
],
"chaise-iii-2024": [
"chaise-i-2018",
"chaise-ii-2021",
"chaises-ii-2021",
"chaises-i-2018"
],
"sans-titre-oeuf-et-perles-2023": [
"nature-silencieuse-xxii-2025",
"nature-silencieuse-covid-2021",
"murmure-2025",
"nature-silencieuse-v-2017"
],
"poires-x-2023": [
"poires-xi-2024",
"poires-vii-2018",
"poires-viii-2020",
"poires-ii-2016"
],
"solidarite-2023": [
"attente-des-meres-2023",
"migrants-iii-2019",
"sans-titre-femmes-de-dos-2023",
"entraide-2026"
],
"crise-politique-2023": [
"portraits-2021",
"giro-gare-au-dopage-2006",
"travail-a-la-chaine-2009",
"chaise-ii-2021"
],
"le-troupeau-iii-2023": [
"le-troupeau-ii-2014",
"le-troupeau-iv-2023",
"le-troupeau-i-2009",
"vache-et-veau-2022"
],
"le-troupeau-iv-2023": [
"le-troupeau-iii-2023",
"le-troupeau-ii-2014",
"le-troupeau-i-2009",
"vache-et-veau-2022"
],
"nature-silencieuse-xiv-2023": [
"nature-silencieuse-xv-2023",
"nature-silencieuse-xii-2021",
"laboratoire-ii-2019",
"nature-silencieuse-xi-2020"
],
"nature-silencieuse-xv-2023": [
"nature-silencieuse-xiv-2023",
"nature-silencieuse-xii-2021",
"nature-silencieuse-xvii-2024",
"nature-silencieuse-xvi-2023"
],
"abstraction-xvii-2023": [
"abstraction-xvi-2021",
"abstraction-xiii-2017",
"abstraction-xxii",
"abstraction-vi-2009"
],
"attente-des-meres-2023": [
"migrants-iii-2019",
"sans-titre-femmes-de-dos-2023",
"migrants-i-2018",
"sans-titre-la-foule-i-2021"
],
"sans-titre-femmes-de-dos-2023": [
"sans-titre-la-foule-i-2021",
"attente-des-meres-2023",
"migrants-iii-2019",
"sans-titre-la-foule-ii-2021"
],
"nature-silencieuse-xvi-2023": [
"nature-silencieuse-xiv-2023",
"nature-silencieuse-xv-2023",
"nature-silencieuse-v-2017",
"nature-silencieuse-xvii-2024"
],
"baie-de-somme-v-2023": [
"baie-de-somme-vii-2024",
"baie-de-somme-vi-2024",
"baie-de-somme-i-2017",
"baie-de-somme-iv-2021"
],
"sans-titre-la-ronde-2022": [
"sans-titre-la-foule-i-2021",
"entraide-2026",
"sans-titre-femmes-de-dos-2023",
"sans-titre-la-foule-ii-2021"
],
"quelle-planete-2022": [
"terre-en-danger-2022",
"rechauffement-climatique-vii-2012",
"protection-de-la-nature-quatre-tableaux-2010",
"rechauffement-climatique-vi-2009"
],
"terre-en-danger-2022": [
"quelle-planete-2022",
"rechauffement-climatique-i-2009",
"protection-de-la-nature-quatre-tableaux-2010",
"rechauffement-climatique-ii-2009"
],
"vache-et-veau-2022": [
"le-troupeau-iii-2023",
"chaleur-intense-en-ete-2025",
"le-troupeau-ii-2014",
"le-troupeau-iv-2023"
],
"la-vache-huguette-2022": [
"chaleur-intense-en-ete-2025",
"vache-et-veau-2022",
"le-troupeau-iii-2023",
"les-oies-2017"
],
"nature-silencieuse-xii-2021": [
"nature-silencieuse-xiv-2023",
"nature-silencieuse-xv-2023",
"nature-silencieuse-ix-2019",
"nature-silencieuse-xi-2020"
],
"portraits-2021": [
"crise-politique-2023",
"sans-titre-fenetre-et-velo-1987",
"nature-silencieuse-xvii-2024",
"nature-silencieuse-xiii-2021"
],
"confitures-v-2021": [
"confitures-vi-2024",
"confitures-iii-2015",
"confitures-iv-2016",
"confitures-i-2013"
],
"baie-de-somme-iv-2021": [
"baie-de-somme-i-2017",
"baie-de-somme-iii-2019",
"baie-de-somme-vii-2024",
"baie-de-somme-vi-2024"
],
"chaise-ii-2021": [
"chaises-i-2018",
"chaises-ii-2021",
"chaise-i-2018",
"chaises-durant-le-covid-2021"
],
"chaises-durant-le-covid-2021": [
"covid-ii-2021",
"chaises-ii-2021",
"covid-iii-2021",
"nature-silencieuse-covid-2021"
],
"nature-silencieuse-covid-2021": [
"nature-silencieuse-vii-2017",
"nature-silencieuse-ix-2019",
"distanciation-2021",
"nature-silencieuse-xi-2020"
],
"abstraction-xvi-2021": [
"abstraction-xvii-2023",
"abstraction-xiii-2017",
"abstraction-xv-2018",
"abstraction-xiv-2018"
],
"sans-titre-la-foule-i-2021": [
"migrants-ii-2019",
"sans-titre-femmes-de-dos-2023",
"sans-titre-la-foule-ii-2021",
"attente-des-meres-2023"
],
"sans-titre-la-foule-ii-2021": [
"migrants-iii-2019",
"sans-titre-femmes-de-dos-2023",
"migrants-i-2018",
"sans-titre-la-foule-i-2021"
],
"covid-i-2021": [
"covid-iii-2021",
"covid-ii-2021",
"distanciation-2021",
"chaises-durant-le-covid-2021"
],
"covid-ii-2021": [
"covid-iii-2021",
"covid-i-2021",
"chaises-durant-le-covid-2021",
"distanciation-2021"
],
"covid-iii-2021": [
"covid-i-2021",
"covid-ii-2021",
"distanciation-2021",
"chaises-durant-le-covid-2021"
],
"distanciation-2021": [
"covid-iii-2021",
"covid-i-2021",
"covid-ii-2021",
"nature-silencieuse-covid-2021"
],
"chaises-ii-2021": [
"chaises-i-2018",
"chaise-ii-2021",
"chaises-durant-le-covid-2021",
"chaise-i-2018"
],
"nature-silencieuse-xiii-2021": [
"nature-silencieuse-xvii-2024",
"partage-2025",
"nature-silencieuse-viii-2019",
"nature-silencieuse-xxii-2025"
],
"nature-2020": [
"baie-de-somme-i-2017",
"baie-de-somme-iii-2019",
"baie-de-somme-v-2023",
"baie-de-somme-iv-2021"
],
"poires-viii-2020": [
"poires-xi-2024",
"poires-vii-2018",
"poires-iii-2016",
"poires-iv-2016"
],
"pommes-iv-2020": [
"pommes-v-2025",
"poires-i-2014",
"pommes-iii-2016",
"pommes-i-2015"
],
"ombre-2020": [
"portrait-de-mon-pere-efface-2019",
"portrait-de-david-bowie-2017",
"portrait-d-arthur-2013",
"vacances-a-la-mer-2015"
],
"nature-silencieuse-xi-2020": [
"nature-silencieuse-ix-2019",
"nature-silencieuse-vii-2017",
"nature-silencieuse-x-2019",
"nature-silencieuse-vi-2017"
],
"poires-ix-2020": [
"poires-xiii-2025",
"poires-vi-2017",
"poires-v-2016",
"poires-xii-2025"
],
"nature-silencieuse-viii-2019": [
"nature-silencieuse-x-2019",
"nature-silencieuse-vi-2017",
"nature-silencieuse-i-2014",
"nature-silencieuse-vii-2017"
],
"laboratoire-i-2019": [
"laboratoire-ii-2019",
"nature-silencieuse-xiv-2023",
"nature-silencieuse-xv-2023",
"nature-silencieuse-xvii-2024"
],
"laboratoire-ii-2019": [
"laboratoire-i-2019",
"nature-silencieuse-xiv-2023",
"nature-silencieuse-xv-2023",
"patience-2025"
],
"migrants-ii-2019": [
"migrants-i-2018",
"sans-titre-la-foule-i-2021",
"migrants-iii-2019",
"entraide-2026"
],
"baie-de-somme-iii-2019": [
"baie-de-somme-ii-2018",
"baie-de-somme-i-2017",
"baie-de-somme-iv-2021",
"nature-2020"
],
"nature-silencieuse-ix-2019": [
"nature-silencieuse-xi-2020",
"nature-silencieuse-x-2019",
"nature-silencieuse-vi-2017",
"nature-silencieuse-ii-2016"
],
"portrait-de-mon-pere-efface-2019": [
"portrait-de-david-bowie-2017",
"portrait-de-camille-2014",
"saut-a-la-corde-2013",
"l-epouse-de-vermeer-prefere-le-papier-a-l-e-mail-2017"
],
"nature-silencieuse-x-2019": [
"nature-silencieuse-ix-2019",
"nature-silencieuse-vi-2017",
"nature-silencieuse-viii-2019",
"nature-silencieuse-xi-2020"
],
"migrants-iii-2019": [
"migrants-i-2018",
"attente-des-meres-2023",
"sans-titre-la-foule-ii-2021",
"migrants-ii-2019"
],
"classe-promenade-2019": [
"portraits-a-la-maniere-des-primitifs-flamands-2015",
"a-la-maniere-des-primitifs-flamands-2015",
"portrait-d-arthur-2013",
"soins-palliatifs"
],
"poires-vii-2018": [
"poires-iii-2016",
"poires-viii-2020",
"poires-iv-2016",
"poires-xi-2024"
],
"nu-descendant-l-escalier-d-apres-marcel-duchamp-2018": [
"portraits-a-la-maniere-des-primitifs-flamands-2015",
"portrait-de-camille-2014",
"a-la-maniere-des-primitifs-flamands-2015",
"portrait-de-leon-2015"
],
"baie-de-somme-ii-2018": [
"baie-de-somme-iii-2019",
"baie-de-somme-i-2017",
"baie-de-somme-iv-2021",
"baie-de-somme-vii-2024"
],
"migrants-i-2018": [
"migrants-iii-2019",
"migrants-ii-2019",
"attente-des-meres-2023",
"sans-titre-la-foule-ii-2021"
],
"chaise-i-2018": [
"chaises-i-2018",
"chaise-ii-2021",
"chaises-ii-2021",
"chaise-iii-2024"
],
"abstraction-xiv-2018": [
"abstraction-xv-2018",
"abstraction-xiii-2017",
"abstraction-xvi-2021",
"abstraction-xvii-2023"
],
"abstraction-xv-2018": [
"abstraction-xiv-2018",
"abstraction-xvi-2021",
"abstraction-xiii-2017",
"abstraction-xvii-2023"
],
"chaises-i-2018": [
"chaises-ii-2021",
"chaise-ii-2021",
"chaise-i-2018",
"chaises-en-papier-2018"
],
"sans-chaise-2018": [
"chaises-i-2018",
"piles-de-chaises-1999",
"chaises-durant-le-covid-2021",
"chaises-ii-2021"
],
"chaises-en-papier-2018": [
"chaises-i-2018",
"chaises-ii-2021",
"chaise-i-2018",
"sans-titre-coquille-et-cocottes-1987"
],
"poires-vi-2017": [
"poires-ix-2020",
"poires-i-2014",
"poires-vii-2018",
"poires-ii-2016"
],
"romeo-phobie-des-avions-2017": [
"le-troupeau-ii-2014",
"les-oies-2017",
"vache-et-veau-2022",
"chaleur-intense-en-ete-2025"
],
"les-oies-2017": [
"le-troupeau-i-2009",
"les-poules-2009",
"le-troupeau-ii-2014",
"le-troupeau-iii-2023"
],
"abstraction-xii-2017": [
"abstraction-xvi-2021",
"abstraction-x-2015",
"abstraction-vi-2009",
"sans-titre-l-echelle"
],
"portrait-de-david-bowie-2017": [
"portrait-de-mon-pere-efface-2019",
"l-epouse-de-vermeer-prefere-le-papier-a-l-e-mail-2017",
"ombre-2020",
"portrait-de-camille-2014"
],
"baie-de-somme-i-2017": [
"baie-de-somme-iii-2019",
"baie-de-somme-iv-2021",
"baie-de-somme-ii-2018",
"baie-de-somme-v-2023"
],
"l-epouse-de-vermeer-prefere-le-papier-a-l-e-mail-2017": [
"portrait-de-david-bowie-2017",
"portrait-de-mon-pere-efface-2019",
"portrait-de-camille-2014",
"portrait-de-papilou-2025"
],
"nature-silencieuse-iv-2017": [
"nature-silencieuse-v-2017",
"nature-silencieuse-iii-2016",
"nature-silencieuse-ii-2016",
"nature-silencieuse-vii-2017"
],
"nature-silencieuse-v-2017": [
"nature-silencieuse-iv-2017",
"nature-silencieuse-vii-2017",
"nature-silencieuse-iii-2016",
"nature-silencieuse-ii-2016"
],
"nature-silencieuse-vi-2017": [
"nature-silencieuse-vii-2017",
"nature-silencieuse-x-2019",
"nature-silencieuse-xi-2020",
"nature-silencieuse-ix-2019"
],
"nature-silencieuse-vii-2017": [
"nature-silencieuse-vi-2017",
"nature-silencieuse-xi-2020",
"nature-silencieuse-x-2019",
"nature-silencieuse-iii-2016"
],
"abstraction-xiii-2017": [
"abstraction-xvi-2021",
"abstraction-xiv-2018",
"abstraction-xv-2018",
"abstraction-xxii"
],
"pommes-ii-2016": [
"pommes-iii-2016",
"pommes-i-2015",
"pommes-juteuses-2016",
"pomme-2006"
],
"poires-iii-2016": [
"poires-vii-2018",
"poires-iv-2016",
"poires-ii-2016",
"poires-viii-2020"
],
"pommes-iii-2016": [
"pommes-ii-2016",
"pommes-i-2015",
"pommes-juteuses-2016",
"pomme-2006"
],
"poires-iv-2016": [
"poires-ii-2016",
"poires-iii-2016",
"poires-vii-2018",
"poires-viii-2020"
],
"confitures-iv-2016": [
"confitures-iii-2015",
"confitures-vi-2024",
"confitures-v-2021",
"confitures-ii-2014"
],
"nature-silencieuse-ii-2016": [
"nature-silencieuse-ix-2019",
"nature-silencieuse-iii-2016",
"nature-silencieuse-xi-2020",
"nature-silencieuse-iv-2017"
],
"nature-silencieuse-iii-2016": [
"nature-silencieuse-ii-2016",
"nature-silencieuse-xi-2020",
"nature-silencieuse-vii-2017",
"nature-silencieuse-ix-2019"
],
"poires-v-2016": [
"poires-ix-2020",
"poires-xii-2025",
"poires-i-2014",
"poires-xiii-2025"
],
"poires-ii-2016": [
"poires-iv-2016",
"poires-iii-2016",
"poires-vii-2018",
"poires-viii-2020"
],
"pommes-juteuses-2016": [
"pommes-i-2015",
"pommes-iii-2016",
"pommes-ii-2016",
"confitures-iii-2015"
],
"portrait-de-leon-2015": [
"portrait-de-pauline-2013",
"saut-a-la-corde-2013",
"portrait-d-arthur-2013",
"a-la-maniere-des-primitifs-flamands-2015"
],
"rechauffement-climatique-xi-2015": [
"rechauffement-climatique-ix-2014",
"rechauffement-climatique-iv-2009",
"rechauffement-climatique-iii-2009",
"rechauffement-climatique-viii-2014"
],
"pommes-i-2015": [
"pommes-juteuses-2016",
"pommes-ii-2016",
"pommes-iii-2016",
"pomme-2006"
],
"a-la-maniere-des-primitifs-flamands-2015": [
"portraits-a-la-maniere-des-primitifs-flamands-2015",
"portrait-de-camille-2014",
"portrait-de-leon-2015",
"portrait-d-arthur-2013"
],
"confitures-iii-2015": [
"confitures-i-2013",
"confitures-ii-2014",
"confitures-iv-2016",
"confitures-vi-2024"
],
"portraits-a-la-maniere-des-primitifs-flamands-2015": [
"a-la-maniere-des-primitifs-flamands-2015",
"portrait-de-camille-2014",
"portrait-d-arthur-2013",
"classe-promenade-2019"
],
"abstraction-a-la-maniere-des-primitifs-flamands-i-2015": [
"abstraction-a-la-maniere-des-primitifs-flamands-ii-2015",
"abstraction-vii-2014",
"abstraction-viii-2014",
"abstraction-ix-2014"
],
"abstraction-x-2015": [
"abstraction-xi-2015",
"abstraction-vi-2009",
"abstraction-vii-2014",
"abstraction-xxi-2026"
],
"abstraction-a-la-maniere-des-primitifs-flamands-ii-2015": [
"abstraction-a-la-maniere-des-primitifs-flamands-i-2015",
"abstraction-x-2015",
"sans-titre-ecriture-rouge-2014",
"abstraction-xi-2015"
],
"vacances-a-la-mer-2015": [
"portrait-d-arthur-2013",
"soins-palliatifs",
"portrait-de-pauline-2013",
"portrait-de-leon-2015"
],
"abstraction-xi-2015": [
"abstraction-vii-2014",
"abstraction-x-2015",
"abstraction-vi-2009",
"abstraction-viii-2014"
],
"sans-titre-ecriture-rouge-2014": [
"abstraction-xiv-2018",
"c-est-la-vie-2014",
"abstraction-xii-2017",
"abstraction-a-la-maniere-des-primitifs-flamands-ii-2015"
],
"protection-de-la-nature-2014": [
"rechauffement-climatique-v-2009",
"rechauffement-climatique-ix-2014",
"rechauffement-climatique-i-2009",
"rechauffement-climatique-viii-2014"
],
"rechauffement-climatique-viii-2014": [
"rechauffement-climatique-iv-2009",
"rechauffement-climatique-xi-2015",
"rechauffement-climatique-iii-2009",
"rechauffement-climatique-ix-2014"
],
"rechauffement-climatique-ix-2014": [
"rechauffement-climatique-v-2009",
"rechauffement-climatique-vi-2009",
"rechauffement-climatique-i-2009",
"rechauffement-climatique-xi-2015"
],
"poires-i-2014": [
"poires-vi-2017",
"poires-iv-2016",
"poire-ii-2025",
"poires-iii-2016"
],
"portrait-de-camille-2014": [
"saut-a-la-corde-2013",
"portraits-a-la-maniere-des-primitifs-flamands-2015",
"a-la-maniere-des-primitifs-flamands-2015",
"portrait-d-arthur-2013"
],
"confitures-ii-2014": [
"confitures-iii-2015",
"confitures-i-2013",
"confitures-iv-2016",
"poires-ii-2016"
],
"le-troupeau-ii-2014": [
"le-troupeau-iii-2023",
"le-troupeau-iv-2023",
"le-troupeau-i-2009",
"les-oies-2017"
],
"abstraction-vii-2014": [
"abstraction-viii-2014",
"abstraction-ix-2014",
"abstraction-xi-2015",
"tour-de-babel-2014"
],
"abstraction-viii-2014": [
"abstraction-vii-2014",
"abstraction-ix-2014",
"abstraction-xi-2015",
"tour-de-babel-2014"
],
"abstraction-ix-2014": [
"abstraction-viii-2014",
"abstraction-vii-2014",
"tour-de-babel-2014",
"abstraction-xi-2015"
],
"c-est-la-vie-2014": [
"hommage-a-ai-weiwei-2014",
"tour-de-babel-2014",
"toute-une-histoire-2012",
"sans-titre-neuf-carres-2013"
],
"hommage-a-ai-weiwei-2014": [
"tour-de-babel-2014",
"c-est-la-vie-2014",
"abstraction-vii-2014",
"abstraction-viii-2014"
],
"tour-de-babel-2014": [
"abstraction-ix-2014",
"hommage-a-ai-weiwei-2014",
"abstraction-vii-2014",
"abstraction-viii-2014"
],
"rechauffement-climatique-x-2014": [
"rechauffement-climatique-vii-2012",
"rechauffement-climatique-vi-2009",
"rechauffement-climatique-ii-2009",
"rechauffement-climatique-i-2009"
],
"nature-silencieuse-i-2014": [
"nature-silencieuse-x-2019",
"nature-silencieuse-vi-2017",
"nature-silencieuse-ix-2019",
"nature-silencieuse-viii-2019"
],
"saut-a-la-corde-2013": [
"portrait-de-camille-2014",
"portrait-de-leon-2015",
"portrait-de-pauline-2013",
"portrait-d-arthur-2013"
],
"portrait-d-arthur-2013": [
"portrait-de-pauline-2013",
"saut-a-la-corde-2013",
"portrait-de-camille-2014",
"portrait-de-leon-2015"
],
"confitures-i-2013": [
"confitures-iii-2015",
"confitures-ii-2014",
"confitures-vi-2024",
"confitures-v-2021"
],
"portrait-de-pauline-2013": [
"portrait-d-arthur-2013",
"portrait-de-leon-2015",
"saut-a-la-corde-2013",
"portrait-de-camille-2014"
],
"ensemble-2013": [
"les-femmes-solidaires-2012",
"solidarite-plexiglas",
"solidarity-2026",
"recreation-2026"
],
"sans-titre-neuf-carres-2013": [
"c-est-la-vie-2014",
"abstraction-ix-2014",
"tour-de-babel-2014",
"hommage-a-ai-weiwei-2014"
],
"rechauffement-climatique-vii-2012": [
"rechauffement-climatique-vi-2009",
"rechauffement-climatique-x-2014",
"rechauffement-climatique-i-2009",
"rechauffement-climatique-ii-2009"
],
"toute-une-histoire-2012": [
"c-est-la-vie-2014",
"abstraction-v-2009",
"hommage-a-ai-weiwei-2014",
"acheminement-2026"
],
"les-femmes-solidaires-2012": [
"solidarite-plexiglas",
"ensemble-2013",
"entraide-2026",
"solidarity-2026"
],
"gestion-des-dechets-2010": [
"rechauffement-climatique-x-2014",
"la-terre-brule-2010",
"rechauffement-climatique-v-2009",
"rechauffement-climatique-i-2009"
],
"la-terre-brule-2010": [
"rechauffement-climatique-x-2014",
"rechauffement-climatique-vi-2009",
"rechauffement-climatique-i-2009",
"rechauffement-climatique-xi-2015"
],
"protection-de-la-nature-quatre-tableaux-2010": [
"rechauffement-climatique-vi-2009",
"rechauffement-climatique-i-2009",
"rechauffement-climatique-vii-2012",
"rechauffement-climatique-iii-2009"
],
"abstraction-v-2009": [
"abstraction-ii-2003",
"abstraction-iv-2007",
"abstraction-iii-2007",
"abstraction-xxi-2026"
],
"baie-de-somme-encre-2009": [
"baie-de-somme-i-2017",
"baie-de-somme-vi-2024",
"baie-de-somme-vii-2024",
"baie-de-somme-v-2023"
],
"rechauffement-climatique-i-2009": [
"rechauffement-climatique-vi-2009",
"rechauffement-climatique-iii-2009",
"rechauffement-climatique-v-2009",
"rechauffement-climatique-vii-2012"
],
"rechauffement-climatique-ii-2009": [
"rechauffement-climatique-vi-2009",
"rechauffement-climatique-vii-2012",
"rechauffement-climatique-i-2009",
"rechauffement-climatique-x-2014"
],
"rechauffement-climatique-iii-2009": [
"rechauffement-climatique-i-2009",
"rechauffement-climatique-iv-2009",
"rechauffement-climatique-vi-2009",
"rechauffement-climatique-v-2009"
],
"rechauffement-climatique-iv-2009": [
"rechauffement-climatique-iii-2009",
"rechauffement-climatique-viii-2014",
"rechauffement-climatique-vi-2009",
"rechauffement-climatique-v-2009"
],
"rechauffement-climatique-v-2009": [
"rechauffement-climatique-ix-2014",
"rechauffement-climatique-i-2009",
"rechauffement-climatique-vi-2009",
"rechauffement-climatique-iii-2009"
],
"rechauffement-climatique-vi-2009": [
"rechauffement-climatique-i-2009",
"rechauffement-climatique-vii-2012",
"rechauffement-climatique-iii-2009",
"rechauffement-climatique-x-2014"
],
"travail-a-la-chaine-2009": [
"giro-gare-au-dopage-2006",
"crise-politique-2023",
"giro-i-2006",
"giro-ii-2006"
],
"le-troupeau-i-2009": [
"les-poules-2009",
"le-troupeau-ii-2014",
"les-oies-2017",
"le-troupeau-iii-2023"
],
"les-poules-2009": [
"le-troupeau-i-2009",
"les-oies-2017",
"le-troupeau-ii-2014",
"chaleur-intense-en-ete-2025"
],
"abstraction-vi-2009": [
"abstraction-xi-2015",
"abstraction-x-2015",
"abstraction-xvii-2023",
"abstraction-xvi-2021"
],
"danse-2007": [
"recreation-2026",
"puzzle-ii-1998",
"ensemble-2013",
"les-femmes-solidaires-2012"
],
"abstraction-iii-2007": [
"abstraction-iv-2007",
"abstraction-ii-2003",
"abstraction-v-2009",
"abstraction-xxi-2026"
],
"gestion-du-centre-ville-2007": [
"abstraction-ii-2003",
"giro-i-2006",
"giro-ii-2006",
"abstraction-iv-2007"
],
"abstraction-iv-2007": [
"abstraction-iii-2007",
"abstraction-ii-2003",
"abstraction-v-2009",
"abstraction-viii-2014"
],
"tapisserie-2007": [
"abstraction-v-2009",
"tour-de-babel-2014",
"abstraction-vii-2014",
"abstraction-iv-2007"
],
"pomme-2006": [
"pommes-ii-2016",
"pommes-i-2015",
"pommes-iii-2016",
"pommes-v-2025"
],
"giro-i-2006": [
"giro-ii-2006",
"giro-gare-au-dopage-2006",
"travail-a-la-chaine-2009",
"crise-politique-2023"
],
"giro-ii-2006": [
"giro-i-2006",
"giro-gare-au-dopage-2006",
"travail-a-la-chaine-2009",
"crise-politique-2023"
],
"giro-gare-au-dopage-2006": [
"travail-a-la-chaine-2009",
"giro-i-2006",
"giro-ii-2006",
"crise-politique-2023"
],
"abstraction-ii-2003": [
"abstraction-iv-2007",
"abstraction-v-2009",
"abstraction-iii-2007",
"abstraction-xxi-2026"
],
"piles-de-chaises-1999": [
"sans-chaise-2018",
"chaises-i-2018",
"chaises-durant-le-covid-2021",
"abstraction-i-1998"
],
"puzzle-i-1998": [
"puzzle-ii-1998",
"sans-titre-la-foule-ii-2021",
"ensemble-2013",
"abstraction-i-1998"
],
"abstraction-i-1998": [
"abstraction-xv-2018",
"abstraction-xiv-2018",
"abstraction-v-2009",
"abstraction-xvi-2021"
],
"puzzle-ii-1998": [
"puzzle-i-1998",
"sans-titre-la-foule-ii-2021",
"abstraction-i-1998",
"migrants-i-2018"
],
"sans-titre-le-danseur-1992": [
"abstraction-i-1998",
"puzzle-ii-1998",
"piles-de-chaises-1999",
"sans-titre-geraniums-1987"
],
"sans-titre-les-valises-1988": [
"sans-titre-l-oreiller-1988",
"sans-titre-coquille-et-cocotte-1988",
"sans-titre-fenetre-et-velo-1987",
"sans-titre-coquille-et-cocottes-1987"
],
"sans-titre-coquille-et-cocotte-1988": [
"sans-titre-fenetre-et-velo-1987",
"sans-titre-les-valises-1988",
"sans-titre-l-oreiller-1988",
"sans-titre-coquille-et-cocottes-1987"
],
"sans-titre-l-oreiller-1988": [
"sans-titre-les-valises-1988",
"sans-titre-coquille-et-cocotte-1988",
"sans-titre-coquille-et-cocottes-1987",
"sans-titre-fenetre-et-velo-1987"
],
"sans-titre-geraniums-1987": [
"sans-titre-l-oeuf-1987",
"sans-titre-l-oreiller-1988",
"sans-titre-les-valises-1988",
"sans-titre-coquille-et-cocottes-1987"
],
"sans-titre-l-oeuf-1987": [
"sans-titre-geraniums-1987",
"sans-titre-coquille-et-cocottes-1987",
"sans-titre-les-valises-1988",
"sans-titre-l-oreiller-1988"
],
"sans-titre-coquille-et-cocottes-1987": [
"sans-titre-coquille-et-cocotte-1988",
"sans-titre-l-oreiller-1988",
"sans-titre-les-valises-1988",
"sans-titre-l-oeuf-1987"
],
"sans-titre-fenetre-et-velo-1987": [
"sans-titre-coquille-et-cocotte-1988",
"sans-titre-les-valises-1988",
"sans-titre-l-oreiller-1988",
"sans-titre-coquille-et-cocottes-1987"
],
"sans-titre-bleu": [
"abstraction-i-1998",
"abstraction-v-2009",
"abstraction-iii-2007",
"abstraction-iv-2007"
],
"soins-palliatifs": [
"portrait-de-camille-2014",
"saut-a-la-corde-2013",
"portraits-ii-2025",
"vacances-a-la-mer-2015"
],
"abstraction-xxii": [
"abstraction-xiii-2017",
"abstraction-xvii-2023",
"abstraction-xvi-2021",
"abstraction-xiv-2018"
],
"sans-titre-les-ondes": [
"abstraction-xiii-2017",
"abstraction-xvii-2023",
"abstraction-xvi-2021",
"abstraction-xxii"
],
"sans-titre-l-echelle": [
"abstraction-xii-2017",
"sans-titre-neuf-carres-2013",
"c-est-la-vie-2014",
"hommage-a-ai-weiwei-2014"
],
"solidarite-plexiglas": [
"entraide-2026",
"les-femmes-solidaires-2012",
"ensemble-2013",
"sans-titre-la-foule-i-2021"
],
"nature-silencieuse-xxiii": [
"nature-silencieuse-xiv-2023",
"nature-silencieuse-iii-2016",
"nature-silencieuse-x-2019",
"nature-silencieuse-xxii-2025"
]
};
const COULEURS = {"ou-est-ma-place-2026": ["rouge"],
"abstraction-xxi-2026": ["rouge"],
"vitrail-2026": ["rouge"],
"acheminement-2026": ["rouge"],
"solidarity-2026": ["rouge", "vert"],
"women-compromise-2026": ["rouge"],
"computer-2026": ["rouge"],
"recreation-2026": ["rouge"],
"entraide-2026": ["rouge"],
"abstraction-xviii-2025": ["bleu", "rouge"],
"poires-xii-2025": ["brun", "orange"],
"poires-xiii-2025": ["orange"],
"portraits-i-2025": ["brun", "orange"],
"pommes-v-2025": ["gris", "orange"],
"chaleur-intense-en-ete-2025": ["orange"],
"portrait-de-papilou-2025": ["orange", "bleu", "vert"],
"abstraction-xix-2025": ["rouge"],
"nature-silencieuse-xix-2025": ["rouge"],
"dialogue-2025": ["gris"],
"patience-2025": ["gris"],
"nature-silencieuse-xx-2025": ["rouge"],
"lenteur-2025": ["gris"],
"murmure-2025": ["gris"],
"portraits-ii-2025": ["brun"],
"argumentation-2025": ["gris"],
"abstraction-xx-2025": ["rouge"],
"poire-i-2025": ["gris"],
"poire-ii-2025": ["gris", "vert"],
"joie-silencieuse-2025": ["gris"],
"partage-2025": ["gris"],
"nature-silencieuse-xxi-2025": ["gris"],
"nature-silencieuse-xxii-2025": ["gris"],
"sans-titre-strates-2024": ["brun"],
"poires-xi-2024": ["orange"],
"ma-ferme-2024": ["orange"],
"confitures-vi-2024": ["brun", "rouge"],
"baie-de-somme-vi-2024": ["brun", "orange"],
"baie-de-somme-vii-2024": ["brun", "rouge"],
"nature-silencieuse-xvii-2024": ["gris"],
"nature-silencieuse-xviii-2024": ["gris"],
"chaise-iii-2024": ["bleu"],
"sans-titre-oeuf-et-perles-2023": ["gris", "bleu"],
"poires-x-2023": ["gris", "orange"],
"solidarite-2023": ["gris", "rouge"],
"crise-politique-2023": ["gris"],
"le-troupeau-iii-2023": ["gris", "vert"],
"le-troupeau-iv-2023": ["bleu", "vert"],
"nature-silencieuse-xiv-2023": ["gris"],
"nature-silencieuse-xv-2023": ["gris"],
"abstraction-xvii-2023": ["gris"],
"attente-des-meres-2023": ["gris"],
"sans-titre-femmes-de-dos-2023": ["gris", "vert"],
"nature-silencieuse-xvi-2023": ["gris"],
"baie-de-somme-v-2023": ["gris", "brun"],
"sans-titre-la-ronde-2022": ["gris", "noir"],
"quelle-planete-2022": ["gris"],
"terre-en-danger-2022": ["gris", "noir"],
"vache-et-veau-2022": ["gris", "bleu"],
"la-vache-huguette-2022": ["gris", "noir", "vert"],
"nature-silencieuse-xii-2021": ["gris"],
"portraits-2021": ["gris"],
"confitures-v-2021": ["gris", "rouge"],
"baie-de-somme-iv-2021": ["gris"],
"chaise-ii-2021": ["gris"],
"chaises-durant-le-covid-2021": ["gris", "vert"],
"nature-silencieuse-covid-2021": ["gris", "bleu"],
"abstraction-xvi-2021": ["gris"],
"sans-titre-la-foule-i-2021": ["gris", "noir"],
"sans-titre-la-foule-ii-2021": ["gris", "bleu"],
"covid-i-2021": ["gris", "vert"],
"covid-ii-2021": ["gris"],
"covid-iii-2021": ["gris"],
"distanciation-2021": ["gris", "vert"],
"chaises-ii-2021": ["gris", "vert"],
"nature-silencieuse-xiii-2021": ["gris"],
"nature-2020": ["gris"],
"poires-viii-2020": ["orange"],
"pommes-iv-2020": ["vert", "bleu"],
"ombre-2020": ["gris"],
"nature-silencieuse-xi-2020": ["gris"],
"poires-ix-2020": ["orange"],
"nature-silencieuse-viii-2019": ["gris", "noir"],
"laboratoire-i-2019": ["gris"],
"laboratoire-ii-2019": ["gris"],
"migrants-ii-2019": ["noir", "vert"],
"baie-de-somme-iii-2019": ["gris", "bleu"],
"nature-silencieuse-ix-2019": ["gris"],
"portrait-de-mon-pere-efface-2019": ["gris"],
"nature-silencieuse-x-2019": ["gris", "noir"],
"migrants-iii-2019": ["gris", "bleu"],
"classe-promenade-2019": ["noir"],
"poires-vii-2018": ["orange"],
"nu-descendant-l-escalier-d-apres-marcel-duchamp-2018": ["rouge"],
"baie-de-somme-ii-2018": ["bleu"],
"migrants-i-2018": ["bleu"],
"chaise-i-2018": ["gris", "noir"],
"abstraction-xiv-2018": ["gris"],
"abstraction-xv-2018": ["gris", "bleu"],
"chaises-i-2018": ["gris"],
"sans-chaise-2018": ["gris", "bleu"],
"chaises-en-papier-2018": ["gris"],
"poires-vi-2017": ["orange"],
"romeo-phobie-des-avions-2017": ["bleu"],
"les-oies-2017": ["gris"],
"abstraction-xii-2017": ["bleu"],
"portrait-de-david-bowie-2017": ["brun", "bleu"],
"baie-de-somme-i-2017": ["gris"],
"l-epouse-de-vermeer-prefere-le-papier-a-l-e-mail-2017": ["bleu"],
"nature-silencieuse-iv-2017": ["bleu"],
"nature-silencieuse-v-2017": ["bleu"],
"nature-silencieuse-vi-2017": ["gris"],
"nature-silencieuse-vii-2017": ["gris"],
"abstraction-xiii-2017": ["gris"],
"pommes-ii-2016": ["rouge", "orange"],
"poires-iii-2016": ["orange"],
"pommes-iii-2016": ["rouge"],
"poires-iv-2016": ["gris", "rouge", "orange"],
"confitures-iv-2016": ["gris", "rouge"],
"nature-silencieuse-ii-2016": ["bleu"],
"nature-silencieuse-iii-2016": ["gris", "vert"],
"poires-v-2016": ["brun"],
"poires-ii-2016": ["orange"],
"pommes-juteuses-2016": ["rouge"],
"portrait-de-leon-2015": ["brun"],
"rechauffement-climatique-xi-2015": ["gris", "rouge"],
"pommes-i-2015": ["rouge"],
"a-la-maniere-des-primitifs-flamands-2015": ["brun", "noir"],
"confitures-iii-2015": ["gris", "rouge"],
"portraits-a-la-maniere-des-primitifs-flamands-2015": ["brun", "rouge"],
"abstraction-a-la-maniere-des-primitifs-flamands-i-2015": ["rouge"],
"abstraction-x-2015": ["rouge"],
"abstraction-a-la-maniere-des-primitifs-flamands-ii-2015": ["rouge", "noir"],
"vacances-a-la-mer-2015": ["gris"],
"abstraction-xi-2015": ["gris", "rouge"],
"sans-titre-ecriture-rouge-2014": ["gris", "bleu"],
"protection-de-la-nature-2014": ["rouge", "noir"],
"rechauffement-climatique-viii-2014": ["gris", "rouge"],
"rechauffement-climatique-ix-2014": ["gris", "rouge"],
"poires-i-2014": ["gris"],
"portrait-de-camille-2014": ["gris", "bleu"],
"confitures-ii-2014": ["gris"],
"le-troupeau-ii-2014": ["gris"],
"abstraction-vii-2014": ["rouge", "brun"],
"abstraction-viii-2014": ["rouge"],
"abstraction-ix-2014": ["rouge"],
"c-est-la-vie-2014": ["rouge", "bleu"],
"hommage-a-ai-weiwei-2014": ["rouge"],
"tour-de-babel-2014": ["rouge"],
"rechauffement-climatique-x-2014": ["gris", "rouge"],
"nature-silencieuse-i-2014": ["gris", "noir"],
"saut-a-la-corde-2013": ["gris"],
"portrait-d-arthur-2013": ["gris"],
"confitures-i-2013": ["gris"],
"portrait-de-pauline-2013": ["gris", "bleu"],
"ensemble-2013": ["rouge", "bleu"],
"sans-titre-neuf-carres-2013": ["brun", "noir"],
"rechauffement-climatique-vii-2012": ["gris"],
"toute-une-histoire-2012": ["rouge"],
"les-femmes-solidaires-2012": ["rouge"],
"gestion-des-dechets-2010": ["orange", "rouge", "bleu", "vert"],
"la-terre-brule-2010": ["rouge", "brun"],
"protection-de-la-nature-quatre-tableaux-2010": ["gris"],
"abstraction-v-2009": ["rouge"],
"baie-de-somme-encre-2009": ["gris", "vert"],
"rechauffement-climatique-i-2009": ["gris"],
"rechauffement-climatique-ii-2009": ["gris", "rouge"],
"rechauffement-climatique-iii-2009": ["gris", "rouge"],
"rechauffement-climatique-iv-2009": ["rouge"],
"rechauffement-climatique-v-2009": ["rouge"],
"rechauffement-climatique-vi-2009": ["gris", "rouge"],
"travail-a-la-chaine-2009": ["gris"],
"le-troupeau-i-2009": ["gris"],
"les-poules-2009": ["gris"],
"abstraction-vi-2009": ["gris"],
"danse-2007": ["rouge"],
"abstraction-iii-2007": ["rouge"],
"gestion-du-centre-ville-2007": ["rouge"],
"abstraction-iv-2007": ["rouge"],
"tapisserie-2007": ["rouge"],
"pomme-2006": ["orange", "rouge"],
"giro-i-2006": ["brun", "rouge"],
"giro-ii-2006": ["brun", "rouge"],
"giro-gare-au-dopage-2006": ["gris"],
"abstraction-ii-2003": ["rouge"],
"piles-de-chaises-1999": ["bleu"],
"puzzle-i-1998": ["bleu", "vert"],
"abstraction-i-1998": ["bleu", "vert"],
"puzzle-ii-1998": ["bleu"],
"sans-titre-le-danseur-1992": ["bleu", "vert"],
"sans-titre-les-valises-1988": ["gris"],
"sans-titre-coquille-et-cocotte-1988": ["gris"],
"sans-titre-l-oreiller-1988": ["gris"],
"sans-titre-geraniums-1987": ["brun"],
"sans-titre-l-oeuf-1987": ["brun"],
"sans-titre-coquille-et-cocottes-1987": ["gris"],
"sans-titre-fenetre-et-velo-1987": ["gris"],
"sans-titre-bleu": ["bleu"],
"soins-palliatifs": ["gris"],
"abstraction-xxii": ["gris"],
"sans-titre-les-ondes": ["gris"],
"sans-titre-l-echelle": ["bleu", "noir"],
"solidarite-plexiglas": ["rouge"],
"nature-silencieuse-xxiii": ["gris"]};
