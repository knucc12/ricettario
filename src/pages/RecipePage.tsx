import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router"
import { env } from "../utils/env";
import type { Category, Recipe } from "../data/recipes";
import { ArrowLeft } from "lucide-react";
import RecipeForm from "../components/RecipeForm";
import Button from "../components/Button";
import NotFoundPage from "./NotFoundPage";
import { AutoSkeleton } from 'auto-skeleton-react'
import { useRecipe } from "../context/RecipeContext";

function RecipePage() {
    const { id } = useParams<{id: string}>();
    const navigate = useNavigate();
    const { setWeek } = useRecipe();
    const [currentRecipe, setCurrentRecipe] = useState<Recipe>();
    const [category, setCategory] = useState<Category>();
    const [status, setStatus] = useState<'loading' | 'error' | 'notfound' | 'success'>('loading');

    async function onUpdateRecipe(data: Omit<Recipe, 'id'>) {
        const res = await fetch(env.backendUrl + '/recipes/' + id, {
          method: 'PUT',
          body: JSON.stringify(data),
          headers: {'Content-Type' : 'application/json'},
        });
        if (!res.ok) {
            throw new Error('Salvataggio non riuscito')
        }
        setWeek(prev => prev.map(recipe => recipe.id === id ? { ...recipe, ...data } : recipe))
        navigate('/');
      };

    async function loadRecipe() {
        setStatus('loading');
        try {
            const res = await fetch(`${env.backendUrl}/recipes/${id}`)
            if (res.status === 404) {
                setStatus('notfound');
                return;
            }
            if (!res.ok) {
                throw new Error('Caricamento non riuscito')
            }
            const data: Recipe = await res.json();
            const resCategory = await fetch(`${env.backendUrl}/categories/${data.categoryId}`)
            setCategory(resCategory.ok ? await resCategory.json() : undefined);
            setCurrentRecipe(data);
            document.title = `${data.title} | Ricettario`
            setStatus('success');
        } catch {
            setStatus('error');
        }
    }

    useEffect(() => {
        loadRecipe()
    }, [id]);

    if (status === 'notfound') {
        return <NotFoundPage message="Questa ricetta non esiste." />
    }

  return (
    <div className="flex justify-center p-6">
            <div className="w-full max-w-md">
                <div className="flex items-center gap-3 mb-4">
                    <Link to={'/'}>
                    <button className="flex bg-white border border-orange-300 text-orange-600 px-2 py-2 items-center justify-center rounded-full hover:bg-orange-100">
                        <ArrowLeft/>
                    </button>
                    </Link>
                <h1 className="font-bold text-4xl">{currentRecipe?.title ?? 'Ricetta'}</h1>
                </div>
            {status === 'error' ?
            <div className="flex flex-col gap-4 items-start">
                <p className="text-red-600">Non riesco a caricare la ricetta.</p>
                <Button onClick={loadRecipe}>Riprova</Button>
            </div>
            :
            <AutoSkeleton loading={status === 'loading'}>
                <div className="bg-white rounded-2xl border border-orange-100 shadow-sm p-6">
                <div className="mb-8 flex flex-col gap-1">
                    <p>Categoria: {category?.name}</p>
                    <p>Tempo: {currentRecipe?.minutes} min</p>
                    <p>Persone: {currentRecipe?.servings}</p>
                    <p>Difficoltà: {currentRecipe?.difficulty}</p>
                    <p>{currentRecipe?.vegetarian ? 'Vegetariana' : 'Non vegetariana'}</p>
                </div>
                <h2 className="font-bold text-2xl mb-4 text-orange-600">Modifica</h2>
                <RecipeForm
                defaultValues={currentRecipe}
                onSubmit={onUpdateRecipe}/>
                </div>
            </AutoSkeleton>
            }
            </div>
        </div>
  )
}

export default RecipePage
