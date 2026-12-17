// X5 — Asynchrone (20 min)
// Lancer : node x5-async.js
// fausse-api.js est fourni : lisez-le avant de commencer.
import { getLivres, getLivre } from "./fausse-api.js";

// 1. L'ordre d'exécution. Écrivez D'ABORD en commentaire l'ordre que vous attendez,
//    puis exécutez :
console.log("A. Je lance une requête");
setTimeout(() => console.log("C. La réponse arrive"), 0);
console.log("B. Je continue sans attendre");
// Mon pronostic : …


// 2. Écrivez une fonction async main() qui :
//    - affiche "Chargement…"
//    - attend getLivres() et affiche le nombre de livres reçus
//    - attend getLivre(3) et affiche son titre
//    - attend getLivre(99) (qui lance une erreur)
//    Le tout dans un try / catch / finally :
//    catch affiche "Erreur : " + le message, finally affiche "Fin du chargement".
//    Appelez-la avec : await main();
// Attendu : Chargement… / 8 livres reçus / Trouvé : Dune / Erreur : Livre 99 introuvable / Fin du chargement
async function main() {
  try {
    console.log("Chargement…");
    const livres = await getLivres();
    console.log(`${livres.length} livres reçus`);
    const livre3 = await getLivre(3);
    console.log(`Trouvé : ${livre3.title}`);
    const livre99 = await getLivre(99);
  } catch (err) {
    console.log("Erreur : " + err.message);
  } finally {
    console.log("Fin du chargement");
  }
}
await main();

// 3. fetch GET : écrivez async chargerUtilisateurs(chemin) qui appelle
//    https://jsonplaceholder.typicode.com + chemin, vérifie res.ok
//    (sinon throw new Error(`Erreur HTTP ${res.status}`)), lit le JSON
//    et affiche "nom (ville)" des 3 premiers (u.name, u.address.city).
//    Testez avec "/users" puis "/userz".
// Attendu : [ 'Leanne Graham (Gwenborough)', … ] puis Chargement impossible : Erreur HTTP 404
async function chargerUtilisateurs(chemin) {
  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com${chemin}`);
    if (!res.ok) throw new Error(`Erreur HTTP ${res.status}`);
    const utilisateurs = await res.json();
    utilisateurs.slice(0, 3).forEach(u => console.log(`${u.name} (${u.address.city})`));
  } catch (err) {
    console.log("Chargement impossible : " + err.message);
  }
}
await chargerUtilisateurs("/users");
await chargerUtilisateurs("/userz");

// 4. fetch POST : envoyez { title: "Dune", body: "Frank Herbert", userId: 1 }
//    sur https://jsonplaceholder.typicode.com/posts
//    (method, headers Content-Type JSON, body avec JSON.stringify).
//    Affichez le statut et la réponse.
// Attendu : 201 { title: 'Dune', body: 'Frank Herbert', userId: 1, id: 101 }

async function posterLivre() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Dune", body: "Frank Herbert", userId: 1 })
    });
    const data = await res.json();
    console.log(res.status, data);
  } catch (err) {
    console.log("Erreur : " + err.message);
  }
}
await posterLivre();    