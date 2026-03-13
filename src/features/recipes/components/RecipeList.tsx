import { useMemo, useState } from "react";
import { useGetRecipesQuery, useGetCategoriesQuery } from "../api/recipesApi";
import { RecipeCard } from "./RecipeCard";

export function RecipeList() {
  const { data: recipes, isLoading, error } = useGetRecipesQuery();
  const { data: categories } = useGetCategoriesQuery();

  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const filteredRecipes = useMemo(() => {
    if (!recipes) return [];
    return recipes.filter((recipe) => {
      const matchesSearch =
        !searchText ||
        recipe.name.toLowerCase().includes(searchText.toLowerCase()) ||
        recipe.description.toLowerCase().includes(searchText.toLowerCase());
      const matchesCategory =
        !selectedCategory || recipe.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [recipes, searchText, selectedCategory]);

  if (isLoading) {
    return <p className="text-center text-gray-500 py-12">Cargando recetas...</p>;
  }

  if (error) {
    return <p className="text-center text-red-600 py-12">Error al cargar las recetas. Intenta de nuevo más tarde.</p>;
  }

  if (!recipes || recipes.length === 0) {
    return <p className="text-center text-gray-500 py-12">No hay recetas disponibles.</p>;
  }

  const hasActiveFilters = searchText !== "" || selectedCategory !== "";
  const resultCount = filteredRecipes.length;
  const resultLabel =
    resultCount === 1 ? "1 receta encontrada" : `${resultCount} recetas encontradas`;

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Buscar por nombre o descripción..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Todas las categorías</option>
          {categories?.map((cat) => (
            <option key={cat.id} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <p className="text-sm text-gray-500 mb-4">{resultLabel}</p>

      {resultCount === 0 && hasActiveFilters ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No se encontraron recetas con los filtros actuales.</p>
          <button
            onClick={() => {
              setSearchText("");
              setSelectedCategory("");
            }}
            className="mt-2 text-sm text-blue-600 hover:text-blue-800"
          >
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
}
