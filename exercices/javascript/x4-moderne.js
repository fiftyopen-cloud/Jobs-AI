// X4 — Syntaxe moderne et modules (20 min)
// Lancer : node x4-moderne.js
// Commencez par compléter outils.js (étapes 3 et 5).
import { writeFileSync, readFileSync } from "node:fs";
import { livres } from "./data.js";
import { formater, nomCategorie } from "./outils.js";

// 1. Destructuring d'objet sur livres[0] : récupérez title, author,
//    year renommé en annee, et format avec la valeur par défaut "Poche".
// Attendu : Le Petit Prince | Antoine de Saint-Exupéry | 1943 | Poche


// 2. Destructuring de tableau : premier, deuxieme, et ...autres.
// Attendu : Le Petit Prince | L'Étranger | 6 autres


// 3. Complétez formater dans outils.js, puis affichez livres.slice(0, 2).map(formater)
// Attendu : [ 'Le Petit Prince de Antoine de Saint-Exupéry (1943)', "L'Étranger de Albert Camus (1942)" ]


// 4. Spread : SANS modifier livres, créez
//    avecAjout : livres + un nouveau livre (id 9, "Ubik"…)
//    avecModif : le livre d'id 2 avec stock: 10 (map + { ...l, stock: 10 })
//    sansPerdu : sans le livre d'id 8 (filter)
//    Affichez avecAjout.length, avecModif[1].stock, sansPerdu.length,
//    puis livres.length et livres[1].stock pour vérifier que rien n'a changé.
// Attendu : 9 10 7 / Original : 8 livres, stock de L'Étranger = 0


// 5. Complétez nomCategorie dans outils.js, puis affichez pour les 2 derniers livres
//    "Titre → catégorie", et formater(livres[7]) (son auteur est null).
//    Enfin, comparez 0 || 10 et 0 ?? 10.
// Attendu : [ 'Sapiens → Essai', 'Le Livre perdu → Sans catégorie' ]
//           Le Livre perdu de Auteur inconnu (1990)
//           10 0


// 6. JSON : créez catalogue = chaque livre + une propriété category (spread),
//    enregistrez-le dans catalogue.json (JSON.stringify(catalogue, null, 2)),
//    relisez le fichier avec JSON.parse(readFileSync("catalogue.json", "utf-8"))
//    et affichez le nombre de livres et la catégorie du premier.
// Attendu : catalogue.json : 8 livres, premier : Roman

