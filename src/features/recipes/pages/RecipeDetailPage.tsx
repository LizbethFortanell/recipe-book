import { Link, useParams } from "react-router-dom";
import { useGetRecipeByIdQuery } from "../api/recipesApi";
import { RecipeDetail } from "../components/RecipeDetail";

export function RecipeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: recipe, isLoading, error } = useGetRecipeByIdQuery(Number(id));

  if (isLoading) {
    return <p className="text-center text-gray-500 py-12">Cargando receta...</p>;
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">Error al cargar la receta.</p>
        <Link to="/" className="mt-4 inline-block text-blue-600 hover:text-blue-800">
          &larr; Volver al listado
        </Link>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Receta no encontrada.</p>
        <Link to="/" className="mt-4 inline-block text-blue-600 hover:text-blue-800">
          &larr; Volver al listado
        </Link>
      </div>
    );
  }

  return <RecipeDetail recipe={recipe} />;
}
