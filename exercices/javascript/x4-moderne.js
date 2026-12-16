// X4 — Syntaxe moderne et modules (20 min)
// Lancer : node x4-moderne.js
// Commencez par compléter outils.js (étapes 3 et 5).
import { writeFileSync, readFileSync } from "node:fs";
import { livres } from "./data.js";
import { formater, nomCategorie } from "./outils.js";

// 1. Destructuring d'objet sur livres[0] : récupérez title, author,
//    year renommé en annee, et format avec la valeur par défaut "Poche".
// Attendu : Le Petit Prince | Antoine de Saint-Exupéry | 1943 | Poche
const { title, author, year: annee, format = "Poche" } = livres[0];
console.log(`${title} | ${author} | ${annee} | ${format}`);

// 2. Destructuring de tableau : premier, deuxieme, et ...autres.
// Attendu : Le Petit Prince | L'Étranger | 6 autres

const [premier, deuxieme, ...autres] = livres;
console.log(`${premier.title} | ${deuxieme.title} | ${autres.length} autres`);
// 3. Complétez formater dans outils.js, puis affichez livres.slice(0, 2).map(formater)
// Attendu : [ 'Le Petit Prince de Antoine de Saint-Exupéry (1943)', "L'Étranger de Albert Camus (1942)" ]

console.log(livres.slice(0, 2).map(formater));
// 4. Spread : SANS modifier livres, créez
//    avecAjout : livres + un nouveau livre (id 9, "Ubik"…)
//    avecModif : le livre d'id 2 avec stock: 10 (map + { ...l, stock: 10 })
//    sansPerdu : sans le livre d'id 8 (filter)
//    Affichez avecAjout.length, avecModif[1].stock, sansPerdu.length,
//    puis livres.length et livres[1].stock pour vérifier que rien n'a changé.
// Attendu : 9 10 7 / Original : 8 livres, stock de L'Étranger = 0

const avecAjout = [...livres, { id: 9, title: "Ubik", author: "Philip K. Dick", year: 1969, price: 9, stock: 5 }];
const avecModif = livres.map(l => l.id === 2 ? { ...l, stock: 10 } : l);
const sansPerdu = livres.filter(l => l.id !== 8);
console.log(avecAjout.length, avecModif[1].stock, sansPerdu.length);
console.log(livres.length, livres[1].stock);
// 5. Complétez nomCategorie dans outils.js, puis affichez pour les 2 derniers livres
//    "Titre → catégorie", et formater(livres[7]) (son auteur est null).
//    Enfin, comparez 0 || 10 et 0 ?? 10.
// Attendu : [ 'Sapiens → Essai', 'Le Livre perdu → Sans catégorie' ]
//           Le Livre perdu de Auteur inconnu (1990)
//           10 0

console.log([nomCategorie(livres[6]), nomCategorie(livres[7])]);
console.log(formater(livres[7]));
console.log(0 || 10, 0 ?? 10);
// 6. JSON : créez catalogue = chaque livre + une propriété category (spread),
//    enregistrez-le dans catalogue.json (JSON.stringify(catalogue, null, 2)),
//    relisez le fichier avec JSON.parse(readFileSync("catalogue.json", "utf-8"))
//    et affichez le nombre de livres et la catégorie du premier.
// Attendu : catalogue.json : 8 livres, premier : Roman

const catalogue = livres.map(l => ({ ...l, category: nomCategorie(l) }));
writeFileSync("catalogue.json", JSON.stringify(catalogue, null, 2));
const catalogueRelu = JSON.parse(readFileSync("catalogue.json", "utf-8"));
console.log(catalogueRelu.length, catalogueRelu[0].category);

