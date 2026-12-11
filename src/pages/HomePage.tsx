import { useEffect, useRef, useState } from "react";
import RecipeRow from "../components/RecipeRow";
import Button from "../components/Button";
import { type Category, type Recipe } from "../data/recipes";
import { env } from "../utils/env";
import { Loader2, Plus } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { AutoSkeleton } from "auto-skeleton-react";
import { useRecipe } from "../context/RecipeContext";
import { cn } from "../utils/cn";

function HomePage() {
  const { recipes, setRecipes, week, setWeek } = useRecipe();
  const [categories, setCategories] = useState<Category[]>([]);
  const [status, setStatus] = useState<'loading' | 'error' | 'success'>('loading');
  const [deleteError, setDeleteError] = useState("");
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const debounce = useRef<ReturnType<typeof setTimeout>>(undefined)
  const searchValue = searchParams.get('search') || "";
  const [search, setSearch] = useState(searchValue);
  const [category, setCategory] = useState(searchParams.get('category') || "");

  useEffect(() => {
    document.title = "Ricettario"
  }, [])

  useEffect(() => {
    clearTimeout(debounce.current);
    debounce.current = setTimeout(() => {
      handleSearch()
    }, 300);
  }, [search])

  async function handleSearch() {
    setSearchParams({ ...(search ? { search } : {}), ...(category ? { category } : {}) });
    setStatus('loading');
    try {
      const where = { title: { contains: search } };
      const res = await fetch(`${env.backendUrl}/recipes?_where=${JSON.stringify(where)}`)
      const resCategories = await fetch(`${env.backendUrl}/categories`)
      if (!res.ok || !resCategories.ok) {
        throw new Error('Caricamento non riuscito')
      }
      setRecipes(await res.json());
      setCategories(await resCategories.json());
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  function onSelectCategory(id: string) {
    setCategory(id);
    setSearchParams({ ...(search ? { search } : {}), ...(id ? { category: id } : {}) });
  }

  const visibleRecipes = category ? recipes.filter(recipe => String(recipe.categoryId) === category) : recipes;

  async function onDeleteRecipe(id: string) {
    setDeleteError("");
    try {
      const res = await fetch(env.backendUrl + '/recipes/' + id, {
        method: 'DELETE'
      });
      if (!res.ok) {
        throw new Error('Eliminazione non riuscita')
      }
      setRecipes(prev => prev.filter(recipe => recipe.id !== id))
      setWeek(prev => prev.filter(recipe => recipe.id !== id))
    } catch {
      setDeleteError("Eliminazione non riuscita, la lista è rimasta com'era")
    }
  }

  function onToggleWeek(recipe: Recipe) {
    if (week.some(r => r.id === recipe.id)) {
      setWeek(prev => prev.filter(r => r.id !== recipe.id))
    } else {
      setWeek(prev => [...prev, recipe])
    }
  }

  return (
    <>
      <section className="flex justify-center p-6">
        <div className="w-full max-w-2xl">
          <div className="flex items-center justify-between mb-8 px-6">
            <h1 className="font-bold text-4xl text-stone-800">Le mie ricette</h1>
            {status === 'loading' && !!recipes.length && <Loader2 className="animate-spin" />}
            <Link to={'/recipe/new'}>
              <button className="flex bg-orange-500 text-white px-3 py-3 items-center justify-center rounded-full shadow hover:bg-orange-600">
                <Plus />
              </button>
            </Link>
          </div>
          <form onSubmit={e => e.preventDefault()}>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              type="text"
              className="rounded-full bg-white border border-orange-200 p-4 mb-6 w-full outline-none focus:ring-2 focus:ring-orange-400"
              placeholder="Cerca per titolo..."
            />
          </form>
          {!!categories.length &&
            <div className="flex flex-wrap gap-2 mb-6">
              {[{ id: "", name: "Tutte" }, ...categories].map(c =>
                <button
                  key={c.id}
                  onClick={() => onSelectCategory(String(c.id))}
                  className={cn(
                    "rounded-full px-4 py-1 text-sm font-semibold border cursor-pointer",
                    category === String(c.id) ? "bg-orange-500 text-white border-orange-500" : "bg-white text-orange-700 border-orange-200 hover:bg-orange-100"
                  )}
                >{c.name}</button>
              )}
            </div>
          }
          {deleteError && <p className="text-red-600 bg-red-50 border border-red-200 rounded-xl text-sm mb-4 px-4 py-2">{deleteError}</p>}

          <div className="flex flex-col gap-4">
            {status === 'error' ?
              <div className="flex flex-col gap-4 items-start">
                <p className="text-red-600">Non riesco a caricare le ricette.</p>
                <Button onClick={handleSearch}>Riprova</Button>
              </div>
              : status === 'loading' && !recipes.length ?
                <AutoSkeleton loading>
                  <RecipeRow recipe={{ id: "", title: "", minutes: 0, servings: 0, difficulty: "facile", vegetarian: false, categoryId: "" }} />
                  <RecipeRow recipe={{ id: "", title: "", minutes: 0, servings: 0, difficulty: "facile", vegetarian: false, categoryId: "" }} />
                  <RecipeRow recipe={{ id: "", title: "", minutes: 0, servings: 0, difficulty: "facile", vegetarian: false, categoryId: "" }} />
                  <RecipeRow recipe={{ id: "", title: "", minutes: 0, servings: 0, difficulty: "facile", vegetarian: false, categoryId: "" }} />
                </AutoSkeleton>
                : !visibleRecipes.length ?
                  <div>
                    <p>Non ci sono ricette!</p>
                  </div>
                  : visibleRecipes.map(recipe =>
                    <RecipeRow
                      key={recipe.id}
                      onClick={() => navigate(`/recipe/${recipe.id}`)}
                      onDelete={() => onDeleteRecipe(recipe.id)}
                      onEdit={() => navigate(`/recipe/${recipe.id}`)}
                      onToggleWeek={() => onToggleWeek(recipe)}
                      recipe={recipe}
                      categoryName={categories.find(c => c.id === recipe.categoryId)?.name}
                      inWeek={week.some(r => r.id === recipe.id)}
                    />
                  )}
          </div>
        </div>
      </section>
    </>
  )
}

export default HomePage