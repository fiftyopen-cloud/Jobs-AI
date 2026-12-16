// outils.js — X4 : vos fonctions réutilisables, exportées
import { categories } from "./data.js";

// formater(livre) : reçoit un livre avec un paramètre DESTRUCTURÉ { title, author, year }
// et renvoie "Titre de Auteur (année)". Si author est null : "Auteur inconnu" (avec ??).
export const formater = ({ title, author, year }) => {
  return `${title} de ${author ?? "Auteur inconnu"} (${year})`;
};

// nomCategorie(livre) : renvoie le nom de la catégorie du livre (find sur categories),
// ou "Sans catégorie" si elle n'existe pas (avec ?. et ??).
export const nomCategorie = (livre) => {
  return categories.find(c => c.id === livre.category)?.name ?? "Sans catégorie";
};
