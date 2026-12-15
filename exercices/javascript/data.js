// data.js — données fournies : NE PAS MODIFIER
// Une petite bibliothèque : 8 livres et 4 catégories.

export const livres = [
  { id: 1, title: "Le Petit Prince", author: "Antoine de Saint-Exupéry", year: 1943, price: 8, stock: 3, categoryId: 1 },
  { id: 2, title: "L'Étranger", author: "Albert Camus", year: 1942, price: 7, stock: 0, categoryId: 1 },
  { id: 3, title: "Dune", author: "Frank Herbert", year: 1965, price: 12, stock: 5, categoryId: 2 },
  { id: 4, title: "Astérix le Gaulois", author: "René Goscinny", year: 1961, price: 11, stock: 2, categoryId: 3 },
  { id: 5, title: "Fondation", author: "Isaac Asimov", year: 1951, price: 9, stock: 0, categoryId: 2 },
  { id: 6, title: "Persepolis", author: "Marjane Satrapi", year: 2000, price: 15, stock: 4, categoryId: 3 },
  { id: 7, title: "Sapiens", author: "Yuval Noah Harari", year: 2011, price: 22, stock: 1, categoryId: 4 },
  { id: 8, title: "Le Livre perdu", author: null, year: 1990, price: 5, stock: 1, categoryId: 9 },
];

// Attention : aucune catégorie n'a l'id 9 (le livre 8 est « orphelin »)
export const categories = [
  { id: 1, name: "Roman" },
  { id: 2, name: "Science-fiction" },
  { id: 3, name: "BD" },
  { id: 4, name: "Essai" },
];
