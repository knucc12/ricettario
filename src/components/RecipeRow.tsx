import { MorphIcon } from "morphicons/react";
import { cn } from "../utils/cn";
import { Loader2, Trash } from "lucide";
import { useState } from "react";
import { Check, Edit, Plus } from "lucide-react";
import type { Recipe } from "../data/recipes";

type RecipeRowProps = {
  recipe: Recipe;
  categoryName?: string;
  inWeek?: boolean;
  onClick?: () => void;
  onToggleWeek?: () => void;
  onDelete?: () => Promise<void>;
  onEdit?: () => void;
};

const RecipeRow = ({ recipe, categoryName, inWeek, onClick, onToggleWeek, onDelete, onEdit }: RecipeRowProps) => {

  const [isDeleting, setIsDeleting] = useState(false);

  return (
    <div
      onClick={onClick}
      className={cn(
        "flex items-center justify-between gap-4 p-4 rounded-2xl border border-orange-100 bg-white shadow-sm cursor-pointer hover:shadow-md transition-shadow",
        inWeek && "border-orange-400 bg-orange-50"
      )}
    >
      <div>
        <p className="font-semibold text-lg">{recipe.title}</p>
        <div className="flex flex-wrap gap-2 mt-2 text-xs font-semibold">
          <span className="bg-orange-100 text-orange-700 rounded-full px-3 py-1">{categoryName ?? '—'}</span>
          <span className="bg-stone-100 text-stone-600 rounded-full px-3 py-1">{recipe.minutes} min</span>
          <span className="bg-stone-100 text-stone-600 rounded-full px-3 py-1">{recipe.servings} pers.</span>
          <span className="bg-amber-100 text-amber-700 rounded-full px-3 py-1">{recipe.difficulty}</span>
          {recipe.vegetarian && <span className="bg-emerald-100 text-emerald-700 rounded-full px-3 py-1">vegetariana</span>}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          title={inWeek ? 'Togli dalla settimana' : 'Aggiungi alla settimana'}
          className={cn(
            "flex border px-2 py-2 items-center justify-center rounded-full",
            inWeek ? "bg-orange-500 text-white border-orange-500" : "bg-white border-orange-300 text-orange-600 hover:bg-orange-100"
          )}
          onClick={e => {
            e.stopPropagation();
            onToggleWeek?.();
          }}>
          {inWeek ? <Check /> : <Plus />}
        </button>

        <button
          className="flex bg-white border border-stone-300 px-2 py-2 items-center justify-center rounded-full hover:bg-stone-100"
          onClick={e => {
            e.stopPropagation();
            onEdit?.();
          }}>
          <Edit />
        </button>

        <button
          disabled={isDeleting}
          onClick={async (e) => {
            e.stopPropagation();
            setIsDeleting(true);
            await onDelete?.();
            setIsDeleting(false);
          }}
          className="flex bg-white border border-stone-300 px-2 py-2 items-center justify-center rounded-full hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed">
          <MorphIcon className={cn("text-red-700", isDeleting && "animate-spin")} icon={isDeleting ? Loader2 : Trash} />
        </button>
      </div>
    </div>
  );
};

export default RecipeRow;
