// fausse-api.js — fourni : NE PAS MODIFIER
// Imite une vraie API : chaque fonction met un peu de temps à répondre
// et renvoie une Promise, comme le fera votre API Express plus tard.
import { livres, categories } from "./data.js";

export const attendre = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// GET /api/livres  → répond après 500 ms
export async function getLivres() {
  await attendre(500);
  return livres;
}

// GET /api/livres/:id  → répond après 300 ms, ou lance une erreur si l'id n'existe pas
export async function getLivre(id) {
  await attendre(300);
  const livre = livres.find((l) => l.id === id);
  if (!livre) {
    throw new Error(`Livre ${id} introuvable`);
  }
  return livre;
}

// GET /api/categories  → répond après 800 ms
export async function getCategories() {
  await attendre(800);
  return categories;
}
