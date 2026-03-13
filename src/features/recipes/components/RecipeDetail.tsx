import { useState } from "react";
import { Link } from "react-router-dom";
import type { Recipe } from "../types";

const PLACEHOLDER_IMAGE = "https://placehold.co/800x400?text=Sin+Imagen";

interface RecipeDetailProps {
  recipe: Recipe;
}

export function RecipeDetail({ recipe }: RecipeDetailProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div>
      <Link
        to="/"
        className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 mb-6"
      >
        &larr; Volver al listado
      </Link>

      <article className="bg-white rounded-lg shadow-md overflow-hidden">
        <img
          src={imgError ? PLACEHOLDER_IMAGE : recipe.imageUrl}
          alt={recipe.name}
          className="w-full h-64 sm:h-80 object-cover"
          onError={() => setImgError(true)}
        />

        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-900">{recipe.name}</h2>

          <div className="mt-3 flex flex-wrap gap-2 text-sm">
            <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-blue-700">
              {recipe.category}
            </span>
            <span className="inline-flex items-center rounded-full bg-amber-50 px-3 py-1 text-amber-700">
              {recipe.difficulty}
            </span>
            <span className="inline-flex items-center rounded-full bg-green-50 px-3 py-1 text-green-700">
              {recipe.prepTime} min
            </span>
          </div>

          <p className="mt-4 text-gray-700">{recipe.description}</p>

          <section className="mt-6">
            <h3 className="text-lg font-semibold text-gray-900">Ingredientes</h3>
            <ul className="mt-2 list-disc list-inside space-y-1 text-gray-700">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>
              ))}
            </ul>
          </section>

          <section className="mt-6">
            <h3 className="text-lg font-semibold text-gray-900">Preparación</h3>
            <ol className="mt-2 list-decimal list-inside space-y-2 text-gray-700">
              {recipe.steps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </section>
        </div>
      </article>
    </div>
  );
}
