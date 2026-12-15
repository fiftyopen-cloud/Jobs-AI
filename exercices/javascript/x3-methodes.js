// X3 — Méthodes de tableau (20 min)
// Lancer : node x3-methodes.js
// RÈGLE : aucune boucle for dans ce fichier. Une expression par question,
// rangée dans une const bien nommée, puis un console.log.
import { livres } from "./data.js";

// 1. map : le tableau des titres.
// Attendu : [ 'Le Petit Prince', "L'Étranger", 'Dune', … ] (8 titres)


// 2. map : des fiches "Titre (année) — prix €". Affichez les 3 premières (slice(0, 3)).
// Attendu : [ 'Le Petit Prince (1943) — 8 €', "L'Étranger (1942) — 7 €", 'Dune (1965) — 12 €' ]


// 3. filter : les livres en stock (stock > 0). Affichez leur nombre.
// Attendu : En stock : 6


// 4. Écrivez rechercher(motCle) : les livres dont le titre contient le mot-clé,
//    SANS tenir compte des majuscules (toLowerCase + includes).
//    Affichez les titres trouvés pour "LE", puis le résultat pour "python".
// Attendu : [ 'Le Petit Prince', 'Astérix le Gaulois', 'Le Livre perdu' ] puis []


// 5. find : le titre du livre d'id 3, puis le résultat pour l'id 99.
// Attendu : Dune puis undefined


// 6. some / every : au moins un livre épuisé ? tous les prix sont positifs ?
// Attendu : true true


// 7. reduce : la valeur totale du stock (prix × stock de chaque livre),
//    puis le prix moyen (somme des prix / nombre de livres).
// Attendu : Valeur du stock : 193 € | Prix moyen : 11.125 €


// 8. sort sur une COPIE ([...livres]) :
//    a) triés par prix croissant : affichez seulement les prix
//    b) triés par titre (localeCompare) : affichez le premier et le dernier titre
//    c) vérifiez que livres[0] est toujours Le Petit Prince
// Attendu : [5, 7, 8, 9, 11, 12, 15, 22] / Astérix le Gaulois … Sapiens / Le Petit Prince


// 9. Chaînage en UNE expression : les 3 livres en stock les moins chers,
//    au format "Titre — prix €" (filter → sort → slice → map).
// Attendu : [ 'Le Livre perdu — 5 €', 'Le Petit Prince — 8 €', 'Astérix le Gaulois — 11 €' ]

