// X1 — Les bases (15 min)
// Lancer : node x1-bases.js
// Complétez chaque étape sous son commentaire. Le résultat attendu est indiqué.

// 1. Variables et types
// Déclarez titre ("Dune"), stock (5), prix (12) et enVente (true).
// Choisissez const ou let : seul le stock va changer.
// Puis affichez le type de chaque variable avec typeof.
// Attendu : string number number boolean
const titre = "Dune";
const prix = 12;
const enVente = true;
let stock = 5;

for (const valeur of valeurs) {
    console.log(typeof valeur);
}

// 2. Retirez 1 au stock, puis affichez-le.
// Attendu : Stock après une vente : 4
// Question (en commentaire) : que se passe-t-il si on réassigne titre ?
stock -= 1;
console.log(`Stock après une vente : ${stock}`);

// 3. Affichez une fiche avec un template literal (backticks + ${…}).
// Attendu : Dune — 12 € — 4 en stock
console.log(`${titre} — ${prix} € — ${stock} en stock`);

// 4. Affichez en une ligne : "5" === 5, "5" == 5,
//    prix > 10 ET stock > 0, prix > 20 OU stock > 0
// Attendu : false true true true
console.log("5" === 5, "5" == 5, prix > 10 && stock > 0, prix > 20 || stock > 0);


// 5. Écrivez une fonction libelleStock(quantite) avec if / else if / else :
//    0 → "Épuisé", 1 ou 2 → "Bientôt épuisé", sinon → "En stock".
//    Testez-la avec 0, 2 et 5.
// Attendu : Épuisé | Bientôt épuisé | En stock
function libelleStock(quantite) {
    if (quantite === 0) return "Épuisé";
    else if (quantite === 1 || quantite === 2) return "Bientôt épuisé";
    else return "En stock";
}
console.log(libelleStock(0), "|", libelleStock(2), "|", libelleStock(5));


// 6. Avec un ternaire, rangez "oui" ou "non" dans disponible selon le stock.
// Attendu : Disponible : oui
const disponible = stock > 0 ? "oui" : "non";
console.log(`Disponible : ${disponible}`);


// 7. Écrivez :
//    - calculerPrix(prixUnitaire, quantite, remise = 0) avec function
//      (elle RENVOIE le total moins la remise ; remise 0.5 = 50 %)
//    - estCher(p) en fonction fléchée : true si p > 10
//    Affichez calculerPrix(12, 3), calculerPrix(12, 3, 0.5), estCher(12), estCher(8)
// Attendu : 36 18 true false
function calculerPrix(prixUnitaire, quantite, remise = 0) {
    return prixUnitaire * quantite * (1 - remise);
}
const estCher = p => p > 10;
console.log(calculerPrix(12, 3), calculerPrix(12, 3, 0.5), estCher(12), estCher(8));


// 8. Truthy / falsy : pour chaque valeur du tableau, affichez si elle est
//    « truthy » ou « falsy » (utilisez un ternaire).
//    Astuce : JSON.stringify(valeur) affiche "" au lieu d'une ligne vide.
const valeurs = [0, "", "0", [], null, "Dune"];
// Attendu : 0 → falsy / "" → falsy / "0" → truthy / [] → truthy / null → falsy / "Dune" → truthy
for (const valeur of valeurs) {
    console.log(`${JSON.stringify(valeur)} → ${valeur ? "truthy" : "falsy"}`);
}

