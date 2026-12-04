import { initialDb } from "../data/productsData";

export const getProducts = async (params = {}) => {
  let items = [...initialDb.products];

  if (params.category && params.category !== "All") {
    items = items.filter(
      (p) => p.category.toLowerCase() === params.category.toLowerCase()
    );
  }

  if (params.subCategory && params.subCategory !== "All") {
    items = items.filter(
      (p) => p.subCategory.toLowerCase() === params.subCategory.toLowerCase()
    );
  }

  if (params.search) {
    const q = params.search.toLowerCase();
    items = items.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subCategory.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q)
    );
  }

  return items;
};

export const getProductById = async (id) => {
  const numericId = Number(id);
  return initialDb.products.find((p) => p.id === numericId) || null;
};

export const getCategories = async () => {
  return initialDb.categories;
};

export const getFeaturedProducts = async () => {
  return initialDb.products.filter((p) => p.isFeatured).slice(0, 8);
};
