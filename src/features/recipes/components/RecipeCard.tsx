import { useState } from "react";
import { Link } from "react-router-dom";
import type { Recipe } from "../types";

const PLACEHOLDER_IMAGE = "https://placehold.co/400x300?text=Sin+Imagen";

interface RecipeCardProps {
  recipe: Recipe;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <Link to={`/recipes/${recipe.id}`} className="block bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <img
        src={imgError ? PLACEHOLDER_IMAGE : recipe.imageUrl}
        alt={recipe.name}
        className="w-full h-48 object-cover"
        onError={() => setImgError(true)}
      />
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-900">{recipe.name}</h2>
        <div className="mt-2 flex flex-wrap gap-2 text-sm text-gray-600">
          <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-1 text-blue-700">
            {recipe.category}
          </span>
          <span className="inline-flex items-center rounded-full bg-amber-50 px-2 py-1 text-amber-700">
            {recipe.difficulty}
          </span>
          <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-1 text-green-700">
            {recipe.prepTime} min
          </span>
        </div>
      </div>
    </Link>
  );
}
