// X3 — Méthodes de tableau (20 min)
// Lancer : node x3-methodes.js
// RÈGLE : aucune boucle for dans ce fichier. Une expression par question,
// rangée dans une const bien nommée, puis un console.log.
import { livres } from "./data.js";

// 1. map : le tableau des titres.
// Attendu : [ 'Le Petit Prince', "L'Étranger", 'Dune', … ] (8 titres)
const titres = livres.map(livre => livre.title);
console.log(titres);

// 2. map : des fiches "Titre (année) — prix €". Affichez les 3 premières (slice(0, 3)).
// Attendu : [ 'Le Petit Prince (1943) — 8 €', "L'Étranger (1942) — 7 €", 'Dune (1965) — 12 €' ]

const fiches = livres.map(livre => `${livre.title} (${livre.year}) — ${livre.price} €`).slice(0, 3);
console.log(fiches);
// 3. filter : les livres en stock (stock > 0). Affichez leur nombre.
// Attendu : En stock : 6

const enStock = livres.filter(livre => livre.stock > 0);
console.log(`En stock : ${enStock.length}`);
// 4. Écrivez rechercher(motCle) : les livres dont le titre contient le mot-clé,
//    SANS tenir compte des majuscules (toLowerCase + includes).
//    Affichez les titres trouvés pour "LE", puis le résultat pour "python".
// Attendu : [ 'Le Petit Prince', 'Astérix le Gaulois', 'Le Livre perdu' ] puis []
const rechercher = (motCle) => livres.filter(livre => livre.title.toLowerCase().includes(motCle.toLowerCase()));
console.log(rechercher("LE").map(livre => livre.title));
console.log(rechercher("python").map(livre => livre.title));

// 5. find : le titre du livre d'id 3, puis le résultat pour l'id 99.
// Attendu : Dune puis undefined
const livreId3 = livres.find(livre => livre.id === 3);
console.log(livreId3 ? livreId3.title : undefined);
const livreId99 = livres.find(livre => livre.id === 99);
console.log(livreId99 ? livreId99.title : undefined);

// 6. some / every : au moins un livre épuisé ? tous les prix sont positifs ?
// Attendu : true true

const auMoinsUnEpuisse = livres.some(livre => livre.stock === 0);
const tousPrixPositifs = livres.every(livre => livre.price > 0);
console.log(auMoinsUnEpuisse, tousPrixPositifs);


// 7. reduce : la valeur totale du stock (prix × stock de chaque livre),
//    puis le prix moyen (somme des prix / nombre de livres).
// Attendu : Valeur du stock : 193 € | Prix moyen : 11.125 €

const valeurStock = livres.reduce((total, livre) => total + livre.price * livre.stock, 0);
const prixMoyen = livres.reduce((total, livre) => total + livre.price, 0) / livres.length;
console.log(`Valeur du stock : ${valeurStock} € | Prix moyen : ${prixMoyen} €`);


// 8. sort sur une COPIE ([...livres]) :
//    a) triés par prix croissant : affichez seulement les prix
//    b) triés par titre (localeCompare) : affichez le premier et le dernier titre
//    c) vérifiez que livres[0] est toujours Le Petit Prince
// Attendu : [5, 7, 8, 9, 11, 12, 15, 22] / Astérix le Gaulois … Sapiens / Le Petit Prince
[...livres].sort((a, b) => a.price - b.price).map(livre => livre.price)
console.log([...livres].sort((a, b) => a.price - b.price).map(livre => livre.price));
console.log([...livres].sort((a, b) => a.title.localeCompare(b.title)).map(livre => livre.title));
console.log(livres[0].title);

// 9. Chaînage en UNE expression : les 3 livres en stock les moins chers,
//    au format "Titre — prix €" (filter → sort → slice → map).
// Attendu : [ 'Le Livre perdu — 5 €', 'Le Petit Prince — 8 €', 'Astérix le Gaulois — 11 €' ]
    
const livresMoinsChers = livres.filter(livre => livre.stock > 0)
    .sort((a, b) => a.price - b.price)
    .slice(0, 3)
    .map(livre => `${livre.title} — ${livre.price} €`);    
console.log(livresMoinsChers);