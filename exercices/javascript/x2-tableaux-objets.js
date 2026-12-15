// X2 — Tableaux et objets (10 min)
// Lancer : node x2-tableaux-objets.js
import { livres } from "./data.js";

// 1. Affichez le nombre de livres, le titre du premier et celui du dernier.
// Attendu : 8 livres / Premier : Le Petit Prince / Dernier : Le Livre perdu
// (le dernier se calcule avec length, ne l'écrivez pas en dur)
console.log(`${livres.length} livres / Premier : ${livres[0].title} / Dernier : ${livres[livres.length - 1].title}`);

// 2. Rangez le 3e livre dans une constante dune, puis affichez
//    son titre (notation point), son auteur (notation crochets) et son année.
// Attendu : Dune - Frank Herbert - 1965

const dune = livres[2];
console.log(`${dune.title} - ${dune["author"]} - ${dune.year}`);
// 3. Créez un objet nouveau : { id: 9, title: "Ubik", author: "Philip K. Dick", year: 1969 }
//    Modifiez l'année (1970), ajoutez price: 10, supprimez author, puis affichez-le.
// Attendu : { id: 9, title: 'Ubik', year: 1970, price: 10 }

const nouveau = { id: 9, title: "Ubik", author: "Philip K. Dick", year: 1969 };
nouveau.year = 1970;
nouveau.price = 10;
delete nouveau.author;
console.log(nouveau);

// 4. Créez genres = ["Roman", "BD"], ajoutez "Essai" à la fin, puis affichez
//    le tableau, sa taille, s'il contient "BD", et la position de "Essai".
// Attendu : [ 'Roman', 'BD', 'Essai' ] 3 true 2

const genres = ["Roman", "BD"];
genres.push("Essai");
console.log(genres, genres.length, genres.includes("BD"), genres.indexOf("Essai"));
// 5. Avec for...of, affichez « ✓ titre » si le livre est en stock, sinon « ✗ titre ».
// Attendu : ✓ Le Petit Prince / ✗ L'Étranger / ✓ Dune / …

for (const livre of livres) {
    console.log(`${livre.stock > 0 ? "✓" : "✗"} ${livre.title}`);
}
// 6. Avec une boucle et un compteur (let), comptez les livres en stock.
// Attendu : Livres en stock : 6
let compteur = 0;
for (const livre of livres) {
    if (livre.stock > 0) compteur++;
}
console.log(`Livres en stock : ${compteur}`);   
