import { createContext, use, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import type { Recipe } from "../data/recipes";

type RecipeContextType = {
    recipes: Recipe[]
    setRecipes: Dispatch<SetStateAction<Recipe[]>>
    week: Recipe[]
    setWeek: Dispatch<SetStateAction<Recipe[]>>
}
export const RecipeContext = createContext<RecipeContextType | undefined>(undefined);

type RecipeProviderProps = {
    children: ReactNode;
}

const RecipeProvider = ({ children }: RecipeProviderProps) => {
    const [recipes, setRecipes] = useState<Recipe[]>([])
    const [week, setWeek] = useState<Recipe[]>([])

    return (
        <RecipeContext value={{
            recipes,
            setRecipes,
            week,
            setWeek
        }}>{children}</RecipeContext>
    )
}

export default RecipeProvider


export function useRecipe() {
    const context = use(RecipeContext);
    if (!context) {
        throw new Error('useRecipe deve essere usato da un componente che è all\'interno di <RecipeProvider />')
    }
    return context;
}
