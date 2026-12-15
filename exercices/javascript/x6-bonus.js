// X6 — Bonus : en parallèle (15 min)
// Lancer : node x6-bonus.js
import { getLivres, getCategories } from "./fausse-api.js";

// 1. Chargez les livres PUIS les catégories (deux await l'un après l'autre)
//    et mesurez la durée avec console.time("l'un après l'autre") / console.timeEnd(…).
// Attendu : environ 1,3 s


// 2. Chargez-les EN PARALLÈLE avec Promise.all et mesurez à nouveau.
//    const [livres, categories] = await Promise.all([…, …]);
// Attendu : environ 0,8 s. Expliquez la différence en commentaire.


// 3. Jointure : chaque livre reçoit le nom de sa catégorie (map, find, spread, ?., ??),
//    puis affichez "Titre — catégorie".
// Attendu : [ 'Le Petit Prince — Roman', …, 'Le Livre perdu — Sans catégorie' ]

