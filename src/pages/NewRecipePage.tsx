import { ArrowLeft } from "lucide-react"
import RecipeForm from "../components/RecipeForm"
import { Link, useNavigate } from "react-router"
import { env } from "../utils/env"
import type { Recipe } from "../data/recipes"
import { useEffect } from "react"

const NewRecipePage = () => {
    const navigate = useNavigate();

    useEffect(() => {
        document.title = "Nuova ricetta | Ricettario"
    }, [])

    async function onAddRecipe(data: Omit<Recipe, 'id'>) {
        const res = await fetch(env.backendUrl + '/recipes', {
          method: 'POST',
          body: JSON.stringify(data),
          headers: { 'Content-Type' : 'application/json'},
        })
        if (!res.ok) {
            throw new Error('Salvataggio non riuscito')
        }
        navigate('/');
      };

    return (
        <div className="flex justify-center p-6">
            <div className="w-full max-w-md">
                <div className="flex items-center gap-3 mb-4">
                    <Link to={'/'}>
                    <button className="flex bg-white border border-orange-300 text-orange-600 px-2 py-2 items-center justify-center rounded-full hover:bg-orange-100">
                        <ArrowLeft/>
                    </button>
                    </Link>
                <h1 className="font-bold text-4xl">Aggiungi ricetta</h1>
                </div>
                <div className="bg-white rounded-2xl border border-orange-100 shadow-sm p-6">
                    <RecipeForm onSubmit={onAddRecipe}/>
                </div>
            </div>
        </div>
    )
}

export default NewRecipePage
