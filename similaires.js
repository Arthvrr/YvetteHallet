// Créé par generer_pages.py, ne pas modifier : les œuvres proches de chaque œuvre
const SIMILAIRES = {
"ou-est-ma-place-2026": [
"abstraction-xxi-2026",
"women-compromise-2026",
"acheminement-2026",
"computer-2026"
],
"abstraction-xxi-2026": [
"acheminement-2026",
"ou-est-ma-place-2026",
"abstraction-xix-2025",
"computer-2026"
],
"vitrail-2026": [
"women-compromise-2026",
"abstraction-xxi-2026",
"acheminement-2026",
"computer-2026"
],
"acheminement-2026": [
"abstraction-xxi-2026",
"computer-2026",
"women-compromise-2026",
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
"abstraction-xxi-2026",
"acheminement-2026",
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
"recreation-2026",
"solidarity-2026",
"sans-titre-la-foule-i-2021",
"solidarite-plexiglas"
],
"abstraction-xviii-2025": [
"abstraction-xvi-2021",
"abstraction-xiv-2018",
"abstraction-xvii-2023",
"abstraction-xv-2018"
],
"poires-xii-2025": [
"poires-xiii-2025",
"poires-ix-2020",
"poires-v-2016",
"poire-i-2025"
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
"portraits-a-la-maniere-des-primitifs-flamands-2015",
"portrait-de-papilou-2025"
],
"pommes-v-2025": [
"poires-viii-2020",
"poires-xi-2024",
"poires-vii-2018",
"poire-ii-2025"
],
"chaleur-intense-en-ete-2025": [
"vache-et-veau-2022",
"le-troupeau-iii-2023",
"la-vache-huguette-2022",
"le-troupeau-iv-2023"
],
"portrait-de-papilou-2025": [
"portraits-i-2025",
"portrait-de-camille-2014",
"nu-descendant-l-escalier-d-apres-marcel-duchamp-2018",
"portraits-a-la-maniere-des-primitifs-flamands-2015"
],
"abstraction-xix-2025": [
"abstraction-xxi-2026",
"acheminement-2026",
"abstraction-xx-2025",
"women-compromise-2026"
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
"nature-silencieuse-xiv-2023"
],
"patience-2025": [
"partage-2025",
"argumentation-2025",
"lenteur-2025",
"nature-silencieuse-xiii-2021"
],
"nature-silencieuse-xx-2025": [
"nature-silencieuse-xix-2025",
"nature-silencieuse-xxii-2025",
"nature-silencieuse-xxi-2025",
"nature-silencieuse-xiii-2021"
],
"lenteur-2025": [
"dialogue-2025",
"murmure-2025",
"argumentation-2025",
"joie-silencieuse-2025"
],
"murmure-2025": [
"argumentation-2025",
"dialogue-2025",
"lenteur-2025",
"nature-silencieuse-xxii-2025"
],
"portraits-ii-2025": [
"portraits-i-2025",
"portrait-de-camille-2014",
"a-la-maniere-des-primitifs-flamands-2015",
"soins-palliatifs"
],
"argumentation-2025": [
"murmure-2025",
"lenteur-2025",
"dialogue-2025",
"joie-silencieuse-2025"
],
"abstraction-xx-2025": [
"abstraction-xxi-2026",
"abstraction-xix-2025",
"ou-est-ma-place-2026",
"abstraction-iv-2007"
],
"poire-i-2025": [
"poire-ii-2025",
"poires-ix-2020",
"poires-xi-2024",
"poires-i-2014"
],
"poire-ii-2025": [
"poire-i-2025",
"poires-viii-2020",
"poires-i-2014",
"pommes-v-2025"
],
"joie-silencieuse-2025": [
"argumentation-2025",
"lenteur-2025",
"partage-2025",
"patience-2025"
],
"partage-2025": [
"nature-silencieuse-xiii-2021",
"argumentation-2025",
"patience-2025",
"nature-silencieuse-xvii-2024"
],
"nature-silencieuse-xxi-2025": [
"nature-silencieuse-xviii-2024",
"nature-silencieuse-vi-2017",
"nature-silencieuse-xi-2020",
"nature-silencieuse-xii-2021"
],
"nature-silencieuse-xxii-2025": [
"nature-silencieuse-xiv-2023",
"nature-silencieuse-xvi-2023",
"murmure-2025",
"nature-silencieuse-xi-2020"
],
"sans-titre-strates-2024": [
"abstraction-xxii",
"abstraction-xvii-2023",
"abstraction-xiii-2017",
"abstraction-xvi-2021"
],
"poires-xi-2024": [
"poires-viii-2020",
"poires-x-2023",
"poires-vii-2018",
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
"confitures-i-2013",
"confitures-iii-2015",
"confitures-iv-2016"
],
"baie-de-somme-vi-2024": [
"baie-de-somme-vii-2024",
"baie-de-somme-iv-2021",
"baie-de-somme-i-2017",
"ma-ferme-2024"
],
"baie-de-somme-vii-2024": [
"baie-de-somme-vi-2024",
"baie-de-somme-v-2023",
"baie-de-somme-i-2017",
"baie-de-somme-iv-2021"
],
"nature-silencieuse-xvii-2024": [
"nature-silencieuse-xiii-2021",
"nature-silencieuse-xiv-2023",
"nature-silencieuse-xv-2023",
"nature-silencieuse-viii-2019"
],
"nature-silencieuse-xviii-2024": [
"nature-silencieuse-xxi-2025",
"nature-silencieuse-vi-2017",
"nature-silencieuse-xi-2020",
"nature-silencieuse-xvii-2024"
],
"chaise-iii-2024": [
"chaise-i-2018",
"chaise-ii-2021",
"chaises-ii-2021",
"chaises-i-2018"
],
"sans-titre-oeuf-et-perles-2023": [
"nature-silencieuse-covid-2021",
"murmure-2025",
"nature-silencieuse-xxii-2025",
"nature-silencieuse-xxiii"
],
"poires-x-2023": [
"poires-vii-2018",
"poires-xi-2024",
"poires-viii-2020",
"poires-iii-2016"
],
"solidarite-2023": [
"sans-titre-femmes-de-dos-2023",
"attente-des-meres-2023",
"entraide-2026",
"migrants-iii-2019"
],
"crise-politique-2023": [
"portraits-2021",
"giro-gare-au-dopage-2006",
"giro-ii-2006",
"nature-silencieuse-xvii-2024"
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
"nature-silencieuse-xvi-2023",
"nature-silencieuse-xvii-2024",
"nature-silencieuse-xxii-2025"
],
"nature-silencieuse-xv-2023": [
"nature-silencieuse-xiv-2023",
"nature-silencieuse-xvii-2024",
"nature-silencieuse-xii-2021",
"laboratoire-ii-2019"
],
"abstraction-xvii-2023": [
"abstraction-xvi-2021",
"abstraction-xiii-2017",
"abstraction-xxii",
"abstraction-x-2015"
],
"attente-des-meres-2023": [
"migrants-iii-2019",
"sans-titre-femmes-de-dos-2023",
"sans-titre-la-foule-i-2021",
"migrants-i-2018"
],
"sans-titre-femmes-de-dos-2023": [
"sans-titre-la-foule-i-2021",
"attente-des-meres-2023",
"sans-titre-la-foule-ii-2021",
"migrants-iii-2019"
],
"nature-silencieuse-xvi-2023": [
"nature-silencieuse-xiv-2023",
"nature-silencieuse-xxii-2025",
"nature-silencieuse-xvii-2024",
"nature-silencieuse-xi-2020"
],
"baie-de-somme-v-2023": [
"baie-de-somme-vii-2024",
"baie-de-somme-iv-2021",
"baie-de-somme-i-2017",
"baie-de-somme-vi-2024"
],
"sans-titre-la-ronde-2022": [
"sans-titre-la-foule-i-2021",
"entraide-2026",
"sans-titre-femmes-de-dos-2023",
"migrants-ii-2019"
],
"quelle-planete-2022": [
"terre-en-danger-2022",
"rechauffement-climatique-vi-2009",
"protection-de-la-nature-quatre-tableaux-2010",
"rechauffement-climatique-ii-2009"
],
"terre-en-danger-2022": [
"quelle-planete-2022",
"rechauffement-climatique-vii-2012",
"rechauffement-climatique-i-2009",
"rechauffement-climatique-ii-2009"
],
"vache-et-veau-2022": [
"le-troupeau-iii-2023",
"chaleur-intense-en-ete-2025",
"le-troupeau-iv-2023",
"le-troupeau-ii-2014"
],
"la-vache-huguette-2022": [
"chaleur-intense-en-ete-2025",
"les-oies-2017",
"le-troupeau-iii-2023",
"le-troupeau-i-2009"
],
"nature-silencieuse-xii-2021": [
"nature-silencieuse-xv-2023",
"nature-silencieuse-x-2019",
"nature-silencieuse-xi-2020",
"nature-silencieuse-ix-2019"
],
"portraits-2021": [
"crise-politique-2023",
"nature-silencieuse-xvii-2024",
"giro-gare-au-dopage-2006",
"baie-de-somme-v-2023"
],
"confitures-v-2021": [
"confitures-vi-2024",
"confitures-iv-2016",
"confitures-iii-2015",
"confitures-i-2013"
],
"baie-de-somme-iv-2021": [
"baie-de-somme-i-2017",
"baie-de-somme-iii-2019",
"baie-de-somme-vi-2024",
"baie-de-somme-vii-2024"
],
"chaise-ii-2021": [
"chaises-ii-2021",
"chaises-i-2018",
"chaise-i-2018",
"chaises-durant-le-covid-2021"
],
"chaises-durant-le-covid-2021": [
"covid-iii-2021",
"covid-ii-2021",
"chaises-ii-2021",
"nature-silencieuse-covid-2021"
],
"nature-silencieuse-covid-2021": [
"nature-silencieuse-vii-2017",
"nature-silencieuse-xi-2020",
"chaises-durant-le-covid-2021",
"sans-titre-oeuf-et-perles-2023"
],
"abstraction-xvi-2021": [
"abstraction-xv-2018",
"abstraction-xiii-2017",
"abstraction-xiv-2018",
"abstraction-xvii-2023"
],
"sans-titre-la-foule-i-2021": [
"sans-titre-femmes-de-dos-2023",
"migrants-ii-2019",
"sans-titre-la-foule-ii-2021",
"migrants-i-2018"
],
"sans-titre-la-foule-ii-2021": [
"migrants-iii-2019",
"migrants-i-2018",
"sans-titre-la-foule-i-2021",
"sans-titre-femmes-de-dos-2023"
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
"distanciation-2021",
"chaises-durant-le-covid-2021"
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
"chaise-i-2018",
"chaises-durant-le-covid-2021"
],
"nature-silencieuse-xiii-2021": [
"nature-silencieuse-xvii-2024",
"partage-2025",
"nature-silencieuse-viii-2019",
"nature-silencieuse-xxii-2025"
],
"nature-2020": [
"baie-de-somme-iv-2021",
"baie-de-somme-i-2017",
"baie-de-somme-iii-2019",
"baie-de-somme-v-2023"
],
"poires-viii-2020": [
"poires-vii-2018",
"poires-xi-2024",
"poires-x-2023",
"poires-iii-2016"
],
"pommes-iv-2020": [
"pommes-v-2025",
"pommes-iii-2016",
"pommes-ii-2016",
"pommes-i-2015"
],
"ombre-2020": [
"portrait-de-mon-pere-efface-2019",
"portrait-de-david-bowie-2017",
"portrait-d-arthur-2013",
"vacances-a-la-mer-2015"
],
"nature-silencieuse-xi-2020": [
"nature-silencieuse-vii-2017",
"nature-silencieuse-ix-2019",
"nature-silencieuse-vi-2017",
"nature-silencieuse-x-2019"
],
"poires-ix-2020": [
"poires-xiii-2025",
"poires-v-2016",
"poires-vi-2017",
"poires-xii-2025"
],
"nature-silencieuse-viii-2019": [
"nature-silencieuse-x-2019",
"nature-silencieuse-xvii-2024",
"nature-silencieuse-xii-2021",
"nature-silencieuse-ix-2019"
],
"laboratoire-i-2019": [
"laboratoire-ii-2019",
"nature-silencieuse-xvii-2024",
"nature-silencieuse-xv-2023",
"nature-silencieuse-xiv-2023"
],
"laboratoire-ii-2019": [
"laboratoire-i-2019",
"nature-silencieuse-xv-2023",
"nature-silencieuse-xiv-2023",
"nature-silencieuse-xvii-2024"
],
"migrants-ii-2019": [
"migrants-i-2018",
"migrants-iii-2019",
"sans-titre-la-foule-i-2021",
"entraide-2026"
],
"baie-de-somme-iii-2019": [
"baie-de-somme-i-2017",
"baie-de-somme-ii-2018",
"baie-de-somme-iv-2021",
"baie-de-somme-vi-2024"
],
"nature-silencieuse-ix-2019": [
"nature-silencieuse-xi-2020",
"nature-silencieuse-x-2019",
"nature-silencieuse-vi-2017",
"nature-silencieuse-ii-2016"
],
"portrait-de-mon-pere-efface-2019": [
"saut-a-la-corde-2013",
"portrait-de-camille-2014",
"portrait-de-david-bowie-2017",
"ombre-2020"
],
"nature-silencieuse-x-2019": [
"nature-silencieuse-ix-2019",
"nature-silencieuse-vi-2017",
"nature-silencieuse-viii-2019",
"nature-silencieuse-vii-2017"
],
"migrants-iii-2019": [
"migrants-i-2018",
"sans-titre-la-foule-ii-2021",
"migrants-ii-2019",
"attente-des-meres-2023"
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
"poires-x-2023",
"poires-ii-2016"
],
"nu-descendant-l-escalier-d-apres-marcel-duchamp-2018": [
"portraits-a-la-maniere-des-primitifs-flamands-2015",
"a-la-maniere-des-primitifs-flamands-2015",
"portrait-de-camille-2014",
"saut-a-la-corde-2013"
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
"sans-titre-la-foule-ii-2021",
"sans-titre-la-foule-i-2021"
],
"chaise-i-2018": [
"chaises-i-2018",
"chaises-ii-2021",
"chaise-ii-2021",
"chaise-iii-2024"
],
"abstraction-xiv-2018": [
"abstraction-xv-2018",
"abstraction-xvi-2021",
"abstraction-xiii-2017",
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
"chaise-i-2018",
"chaise-ii-2021",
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
"sans-chaise-2018"
],
"poires-vi-2017": [
"poires-vii-2018",
"poires-ix-2020",
"poires-ii-2016",
"poires-i-2014"
],
"romeo-phobie-des-avions-2017": [
"le-troupeau-ii-2014",
"les-oies-2017",
"les-poules-2009",
"le-troupeau-i-2009"
],
"les-oies-2017": [
"le-troupeau-i-2009",
"le-troupeau-ii-2014",
"les-poules-2009",
"le-troupeau-iii-2023"
],
"abstraction-xii-2017": [
"abstraction-vi-2009",
"abstraction-x-2015",
"sans-titre-l-echelle",
"abstraction-xi-2015"
],
"portrait-de-david-bowie-2017": [
"l-epouse-de-vermeer-prefere-le-papier-a-l-e-mail-2017",
"portrait-de-camille-2014",
"portrait-de-mon-pere-efface-2019",
"ombre-2020"
],
"baie-de-somme-i-2017": [
"baie-de-somme-iii-2019",
"baie-de-somme-iv-2021",
"baie-de-somme-ii-2018",
"baie-de-somme-vii-2024"
],
"l-epouse-de-vermeer-prefere-le-papier-a-l-e-mail-2017": [
"portrait-de-david-bowie-2017",
"portrait-de-mon-pere-efface-2019",
"portrait-de-camille-2014",
"ombre-2020"
],
"nature-silencieuse-iv-2017": [
"nature-silencieuse-v-2017",
"nature-silencieuse-ii-2016",
"nature-silencieuse-iii-2016",
"nature-silencieuse-vii-2017"
],
"nature-silencieuse-v-2017": [
"nature-silencieuse-iv-2017",
"nature-silencieuse-iii-2016",
"nature-silencieuse-ii-2016",
"nature-silencieuse-vii-2017"
],
"nature-silencieuse-vi-2017": [
"nature-silencieuse-xi-2020",
"nature-silencieuse-x-2019",
"nature-silencieuse-vii-2017",
"nature-silencieuse-ix-2019"
],
"nature-silencieuse-vii-2017": [
"nature-silencieuse-xi-2020",
"nature-silencieuse-vi-2017",
"nature-silencieuse-x-2019",
"nature-silencieuse-iii-2016"
],
"abstraction-xiii-2017": [
"abstraction-xvi-2021",
"abstraction-xvii-2023",
"abstraction-xv-2018",
"abstraction-xiv-2018"
],
"pommes-ii-2016": [
"pommes-iii-2016",
"pommes-i-2015",
"pomme-2006",
"pommes-juteuses-2016"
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
"confitures-v-2021",
"confitures-vi-2024",
"confitures-ii-2014"
],
"nature-silencieuse-ii-2016": [
"nature-silencieuse-ix-2019",
"nature-silencieuse-xi-2020",
"nature-silencieuse-iv-2017",
"nature-silencieuse-iii-2016"
],
"nature-silencieuse-iii-2016": [
"nature-silencieuse-vii-2017",
"nature-silencieuse-xi-2020",
"nature-silencieuse-ix-2019",
"nature-silencieuse-iv-2017"
],
"poires-v-2016": [
"poires-ix-2020",
"poires-xii-2025",
"poires-xiii-2025",
"poires-i-2014"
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
"portraits-i-2025"
],
"rechauffement-climatique-xi-2015": [
"rechauffement-climatique-iv-2009",
"rechauffement-climatique-iii-2009",
"rechauffement-climatique-vi-2009",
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
"confitures-iv-2016",
"confitures-i-2013",
"confitures-ii-2014",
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
"abstraction-x-2015",
"abstraction-ix-2014"
],
"abstraction-x-2015": [
"abstraction-xi-2015",
"abstraction-vi-2009",
"abstraction-vii-2014",
"abstraction-xvii-2023"
],
"abstraction-a-la-maniere-des-primitifs-flamands-ii-2015": [
"abstraction-a-la-maniere-des-primitifs-flamands-i-2015",
"abstraction-x-2015",
"abstraction-vii-2014",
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
"c-est-la-vie-2014",
"abstraction-xii-2017",
"hommage-a-ai-weiwei-2014",
"abstraction-a-la-maniere-des-primitifs-flamands-ii-2015"
],
"protection-de-la-nature-2014": [
"rechauffement-climatique-v-2009",
"rechauffement-climatique-ix-2014",
"rechauffement-climatique-xi-2015",
"rechauffement-climatique-viii-2014"
],
"rechauffement-climatique-viii-2014": [
"rechauffement-climatique-iv-2009",
"rechauffement-climatique-xi-2015",
"rechauffement-climatique-iii-2009",
"rechauffement-climatique-i-2009"
],
"rechauffement-climatique-ix-2014": [
"rechauffement-climatique-v-2009",
"rechauffement-climatique-vi-2009",
"rechauffement-climatique-i-2009",
"rechauffement-climatique-xi-2015"
],
"poires-i-2014": [
"poires-viii-2020",
"poires-vi-2017",
"poires-ii-2016",
"poires-iv-2016"
],
"portrait-de-camille-2014": [
"a-la-maniere-des-primitifs-flamands-2015",
"portraits-a-la-maniere-des-primitifs-flamands-2015",
"portrait-d-arthur-2013",
"saut-a-la-corde-2013"
],
"confitures-ii-2014": [
"confitures-i-2013",
"confitures-iii-2015",
"confitures-iv-2016",
"confitures-v-2021"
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
"hommage-a-ai-weiwei-2014"
],
"abstraction-viii-2014": [
"abstraction-vii-2014",
"abstraction-ix-2014",
"abstraction-xi-2015",
"abstraction-v-2009"
],
"abstraction-ix-2014": [
"abstraction-vii-2014",
"abstraction-viii-2014",
"abstraction-v-2009",
"tour-de-babel-2014"
],
"c-est-la-vie-2014": [
"hommage-a-ai-weiwei-2014",
"toute-une-histoire-2012",
"tour-de-babel-2014",
"abstraction-ix-2014"
],
"hommage-a-ai-weiwei-2014": [
"tour-de-babel-2014",
"abstraction-vii-2014",
"c-est-la-vie-2014",
"abstraction-viii-2014"
],
"tour-de-babel-2014": [
"hommage-a-ai-weiwei-2014",
"abstraction-ix-2014",
"abstraction-vii-2014",
"abstraction-viii-2014"
],
"rechauffement-climatique-x-2014": [
"rechauffement-climatique-vi-2009",
"rechauffement-climatique-vii-2012",
"rechauffement-climatique-ii-2009",
"rechauffement-climatique-i-2009"
],
"nature-silencieuse-i-2014": [
"nature-silencieuse-x-2019",
"nature-silencieuse-vi-2017",
"nature-silencieuse-ix-2019",
"nature-silencieuse-xi-2020"
],
"saut-a-la-corde-2013": [
"portrait-de-leon-2015",
"portrait-de-pauline-2013",
"portrait-de-camille-2014",
"portrait-d-arthur-2013"
],
"portrait-d-arthur-2013": [
"portrait-de-pauline-2013",
"portrait-de-camille-2014",
"portraits-a-la-maniere-des-primitifs-flamands-2015",
"saut-a-la-corde-2013"
],
"confitures-i-2013": [
"confitures-iii-2015",
"confitures-ii-2014",
"confitures-vi-2024",
"confitures-v-2021"
],
"portrait-de-pauline-2013": [
"portrait-de-leon-2015",
"portrait-d-arthur-2013",
"saut-a-la-corde-2013",
"portrait-de-camille-2014"
],
"ensemble-2013": [
"solidarite-plexiglas",
"les-femmes-solidaires-2012",
"recreation-2026",
"solidarity-2026"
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
"abstraction-xxi-2026",
"tour-de-babel-2014"
],
"les-femmes-solidaires-2012": [
"ensemble-2013",
"solidarite-plexiglas",
"entraide-2026",
"solidarity-2026"
],
"gestion-des-dechets-2010": [
"la-terre-brule-2010",
"rechauffement-climatique-x-2014",
"rechauffement-climatique-v-2009",
"rechauffement-climatique-i-2009"
],
"la-terre-brule-2010": [
"rechauffement-climatique-x-2014",
"rechauffement-climatique-vi-2009",
"rechauffement-climatique-ii-2009",
"rechauffement-climatique-vii-2012"
],
"protection-de-la-nature-quatre-tableaux-2010": [
"rechauffement-climatique-vi-2009",
"rechauffement-climatique-iii-2009",
"rechauffement-climatique-i-2009",
"rechauffement-climatique-v-2009"
],
"abstraction-v-2009": [
"abstraction-ii-2003",
"abstraction-iv-2007",
"abstraction-ix-2014",
"abstraction-iii-2007"
],
"baie-de-somme-encre-2009": [
"baie-de-somme-vi-2024",
"baie-de-somme-i-2017",
"baie-de-somme-v-2023",
"ma-ferme-2024"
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
"rechauffement-climatique-iv-2009",
"rechauffement-climatique-i-2009",
"rechauffement-climatique-vi-2009",
"rechauffement-climatique-v-2009"
],
"rechauffement-climatique-iv-2009": [
"rechauffement-climatique-iii-2009",
"rechauffement-climatique-v-2009",
"rechauffement-climatique-i-2009",
"rechauffement-climatique-viii-2014"
],
"rechauffement-climatique-v-2009": [
"rechauffement-climatique-i-2009",
"rechauffement-climatique-iii-2009",
"rechauffement-climatique-iv-2009",
"rechauffement-climatique-vi-2009"
],
"rechauffement-climatique-vi-2009": [
"rechauffement-climatique-i-2009",
"rechauffement-climatique-vii-2012",
"rechauffement-climatique-iii-2009",
"rechauffement-climatique-x-2014"
],
"travail-a-la-chaine-2009": [
"giro-gare-au-dopage-2006",
"giro-i-2006",
"giro-ii-2006",
"crise-politique-2023"
],
"le-troupeau-i-2009": [
"le-troupeau-ii-2014",
"les-poules-2009",
"le-troupeau-iii-2023",
"les-oies-2017"
],
"les-poules-2009": [
"le-troupeau-i-2009",
"les-oies-2017",
"le-troupeau-ii-2014",
"romeo-phobie-des-avions-2017"
],
"abstraction-vi-2009": [
"abstraction-xi-2015",
"abstraction-x-2015",
"abstraction-xvii-2023",
"abstraction-xii-2017"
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
"abstraction-xxi-2026",
"abstraction-v-2009"
],
"gestion-du-centre-ville-2007": [
"abstraction-ii-2003",
"giro-i-2006",
"giro-ii-2006",
"abstraction-iv-2007"
],
"abstraction-iv-2007": [
"abstraction-ii-2003",
"abstraction-iii-2007",
"abstraction-v-2009",
"abstraction-viii-2014"
],
"tapisserie-2007": [
"tour-de-babel-2014",
"abstraction-v-2009",
"abstraction-vii-2014",
"abstraction-ix-2014"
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
"gestion-du-centre-ville-2007"
],
"giro-ii-2006": [
"giro-i-2006",
"giro-gare-au-dopage-2006",
"travail-a-la-chaine-2009",
"crise-politique-2023"
],
"giro-gare-au-dopage-2006": [
"giro-i-2006",
"travail-a-la-chaine-2009",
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
"chaises-durant-le-covid-2021",
"chaises-i-2018",
"abstraction-i-1998"
],
"puzzle-i-1998": [
"puzzle-ii-1998",
"sans-titre-la-foule-ii-2021",
"abstraction-i-1998",
"ensemble-2013"
],
"abstraction-i-1998": [
"abstraction-v-2009",
"abstraction-xv-2018",
"abstraction-xiv-2018",
"abstraction-ii-2003"
],
"puzzle-ii-1998": [
"puzzle-i-1998",
"sans-titre-la-foule-ii-2021",
"abstraction-i-1998",
"migrants-i-2018"
],
"sans-titre-le-danseur-1992": [
"puzzle-ii-1998",
"abstraction-i-1998",
"piles-de-chaises-1999",
"sans-titre-les-valises-1988"
],
"sans-titre-les-valises-1988": [
"sans-titre-l-oreiller-1988",
"sans-titre-l-oeuf-1987",
"sans-titre-coquille-et-cocotte-1988",
"sans-titre-coquille-et-cocottes-1987"
],
"sans-titre-coquille-et-cocotte-1988": [
"sans-titre-fenetre-et-velo-1987",
"sans-titre-l-oreiller-1988",
"sans-titre-coquille-et-cocottes-1987",
"sans-titre-les-valises-1988"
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
"sans-titre-coquille-et-cocottes-1987",
"sans-titre-les-valises-1988",
"sans-titre-l-oreiller-1988",
"sans-titre-coquille-et-cocotte-1988"
],
"sans-titre-coquille-et-cocottes-1987": [
"sans-titre-coquille-et-cocotte-1988",
"sans-titre-l-oeuf-1987",
"sans-titre-les-valises-1988",
"sans-titre-l-oreiller-1988"
],
"sans-titre-fenetre-et-velo-1987": [
"sans-titre-coquille-et-cocotte-1988",
"sans-titre-les-valises-1988",
"sans-titre-l-oreiller-1988",
"sans-titre-l-oeuf-1987"
],
"sans-titre-bleu": [
"abstraction-i-1998",
"abstraction-v-2009",
"abstraction-iii-2007",
"abstraction-iv-2007"
],
"soins-palliatifs": [
"saut-a-la-corde-2013",
"portrait-de-camille-2014",
"portraits-ii-2025",
"portrait-d-arthur-2013"
],
"abstraction-xxii": [
"abstraction-xiii-2017",
"abstraction-xvii-2023",
"abstraction-xvi-2021",
"sans-titre-strates-2024"
],
"sans-titre-les-ondes": [
"abstraction-xiv-2018",
"abstraction-xvii-2023",
"abstraction-xv-2018",
"sans-titre-neuf-carres-2013"
],
"sans-titre-l-echelle": [
"abstraction-xii-2017",
"sans-titre-neuf-carres-2013",
"c-est-la-vie-2014",
"hommage-a-ai-weiwei-2014"
],
"solidarite-plexiglas": [
"ensemble-2013",
"entraide-2026",
"les-femmes-solidaires-2012",
"sans-titre-la-foule-i-2021"
],
"nature-silencieuse-xxiii": [
"nature-silencieuse-xxii-2025",
"nature-silencieuse-xiv-2023",
"nature-silencieuse-vii-2017",
"nature-silencieuse-x-2019"
]
};
