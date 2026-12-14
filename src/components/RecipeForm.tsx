import { useEffect, useState } from "react";
import Button from "./Button"
import type { Category, Recipe } from "../data/recipes";
import { MorphIcon } from "morphicons/react";
import { Loader2, Plus, Save } from "lucide";
import { cn } from "../utils/cn";
import { env } from "../utils/env";

type RecipeFormProps = {
    defaultValues?: typeof defaultState.values;
    onSubmit?: (data: Omit<Recipe, 'id'>) => Promise<void>;
}

const defaultState = {
    isSubmitting: false,
    submitError: "",
    values: {
        title: "",
        minutes: 0,
        servings: 0,
        difficulty: "facile" as Recipe['difficulty'],
        vegetarian: false,
        categoryId: "",
    },
    errors: {
        title: [] as string[],
        minutes: [] as string[],
        servings: [] as string[],
        categoryId: [] as string[],
    }
}

const RecipeForm = ({ defaultValues, onSubmit }: RecipeFormProps) => {
    const [formState, setFormState] = useState(defaultState);
    const [categories, setCategories] = useState<Category[]>([]);

    useEffect(() => {
        setFormState({ ...defaultState, values: defaultValues || defaultState.values })
    }, [defaultValues]);

    useEffect(() => {
        fetch(env.backendUrl + '/categories')
            .then(res => res.json())
            .then(data => setCategories(data))
    }, []);

    async function addRecipe(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();

        let errors = { ...defaultState.errors };

        if (!formState.values.title.trim()) {
            errors = { ...errors, title: ['Titolo obbligatorio'] }
        }

        if (!(formState.values.minutes > 0)) {
            errors = { ...errors, minutes: ['I minuti devono essere maggiori di 0'] }
        }

        if (!(formState.values.servings > 0)) {
            errors = { ...errors, servings: ['Le persone devono essere maggiori di 0'] }
        }

        if (!formState.values.categoryId) {
            errors = { ...errors, categoryId: ['Scegli una categoria'] }
        }

        setFormState(prev => ({ ...prev, errors, submitError: "" }));

        if (Object.values(errors).some(arr => arr.length)) {
            return;
        };

        setFormState(prev => ({ ...prev, isSubmitting: true }));
        try {
            await onSubmit?.(formState.values);
        } catch {
            setFormState(prev => ({ ...prev, isSubmitting: false, submitError: 'Salvataggio non riuscito, riprova' }));
        }
    }

    return (
        <form onSubmit={addRecipe} className="flex flex-col gap-4">
            <p className="font-bold text-orange-400">Titolo</p>
            <input
                className="bg-white border border-orange-200 rounded-xl w-full py-3 px-4 outline-none focus:ring-2 focus:ring-orange-400"
                placeholder="Titolo"
                value={formState.values.title}
                onChange={(e) => {
                    setFormState(prev => ({
                        ...prev,
                        values: { ...prev.values, title: e.target.value },
                    }))
                }}
            />
            {formState.errors.title.map((error, i) => <p key={i} className="text-red-600 text-xs">{error}</p>)}
            <p className="font-bold text-orange-400">Minuti</p>
            <input
                className="bg-white border border-orange-200 rounded-xl w-full py-3 px-4 outline-none focus:ring-2 focus:ring-orange-400"
                placeholder="Minuti"
                type="number"
                value={formState.values.minutes}
                onChange={(e) => {
                    setFormState(prev => ({
                        ...prev,
                        values: { ...prev.values, minutes: +e.target.value },
                    }))
                }}
            />
            {formState.errors.minutes.map((error, i) => <p key={i} className="text-red-600 text-xs">{error}</p>)}
            <p className="font-bold text-orange-400">Persone</p>
            <input
                className="bg-white border border-orange-200 rounded-xl w-full py-3 px-4 outline-none focus:ring-2 focus:ring-orange-400"
                placeholder="Persone"
                type="number"
                value={formState.values.servings}
                onChange={(e) => {
                    setFormState(prev => ({
                        ...prev,
                        values: { ...prev.values, servings: +e.target.value },
                    }))
                }}
            />
            {formState.errors.servings.map((error, i) => <p key={i} className="text-red-600 text-xs">{error}</p>)}
            <p className="font-bold text-orange-400">Difficoltà</p>
            <select
                className="bg-white border border-orange-200 rounded-xl w-full py-3 px-4 outline-none focus:ring-2 focus:ring-orange-400"
                value={formState.values.difficulty}
                onChange={(e) => {
                    setFormState(prev => ({
                        ...prev,
                        values: { ...prev.values, difficulty: e.target.value as Recipe['difficulty'] },
                    }))
                }}
            >
                <option value="facile">facile</option>
                <option value="media">media</option>
                <option value="difficile">difficile</option>
            </select>
            <p className="font-bold text-orange-400">Categoria</p>
            <select
                className="bg-white border border-orange-200 rounded-xl w-full py-3 px-4 outline-none focus:ring-2 focus:ring-orange-400"
                value={formState.values.categoryId}
                onChange={(e) => {
                    setFormState(prev => ({
                        ...prev,
                        values: { ...prev.values, categoryId: e.target.value },
                    }))
                }}
            >
                <option value="">Scegli una categoria</option>
                {categories.map(category => <option key={category.id} value={category.id}>{category.name}</option>)}
            </select>
            {formState.errors.categoryId.map((error, i) => <p key={i} className="text-red-600 text-xs">{error}</p>)}
            <label className="flex items-center gap-2 px-1">
                <input
                    type="checkbox"
                    checked={formState.values.vegetarian}
                    onChange={(e) => {
                        setFormState(prev => ({
                            ...prev,
                            values: { ...prev.values, vegetarian: e.target.checked },
                        }))
                    }}
                />
                Vegetariana
            </label>
            {formState.submitError && <p className="text-red-600 text-xs">{formState.submitError}</p>}
            <div className="flex gap-4">
                <Button
                    disabled={formState.isSubmitting}
                    className="w-fit">
                    <MorphIcon className={cn(formState.isSubmitting && 'animate-spin')} icon={formState.isSubmitting ? Loader2 : defaultValues ? Save : Plus} />
                    {defaultValues ? 'Modifica' : 'Aggiungi'} ricetta</Button>
            </div>
        </form>
    )
}

export default RecipeForm
