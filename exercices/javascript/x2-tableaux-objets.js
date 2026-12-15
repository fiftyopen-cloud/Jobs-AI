// X2 — Tableaux et objets (10 min)
// Lancer : node x2-tableaux-objets.js
import { livres } from "./data.js";

// 1. Affichez le nombre de livres, le titre du premier et celui du dernier.
// Attendu : 8 livres / Premier : Le Petit Prince / Dernier : Le Livre perdu
// (le dernier se calcule avec length, ne l'écrivez pas en dur)


// 2. Rangez le 3e livre dans une constante dune, puis affichez
//    son titre (notation point), son auteur (notation crochets) et son année.
// Attendu : Dune - Frank Herbert - 1965


// 3. Créez un objet nouveau : { id: 9, title: "Ubik", author: "Philip K. Dick", year: 1969 }
//    Modifiez l'année (1970), ajoutez price: 10, supprimez author, puis affichez-le.
// Attendu : { id: 9, title: 'Ubik', year: 1970, price: 10 }


// 4. Créez genres = ["Roman", "BD"], ajoutez "Essai" à la fin, puis affichez
//    le tableau, sa taille, s'il contient "BD", et la position de "Essai".
// Attendu : [ 'Roman', 'BD', 'Essai' ] 3 true 2


// 5. Avec for...of, affichez « ✓ titre » si le livre est en stock, sinon « ✗ titre ».
// Attendu : ✓ Le Petit Prince / ✗ L'Étranger / ✓ Dune / …


// 6. Avec une boucle et un compteur (let), comptez les livres en stock.
// Attendu : Livres en stock : 6

