import { Link } from "react-router"
import { useRecipe } from "../context/RecipeContext"

const Header = () => {
  const { week } = useRecipe()
  const totalMinutes = week.reduce((total, recipe) => total + recipe.minutes, 0)

  return (
    <div className="px-6 py-4 bg-white border-b border-orange-200 shadow-sm flex items-center justify-between">
      <Link to={'/'} className="font-bold text-2xl text-orange-600">Ricettario</Link>
      <p className="bg-orange-100 text-orange-700 font-semibold text-sm rounded-full px-4 py-1">Settimana: {week.length} {week.length === 1 ? 'ricetta' : 'ricette'}, {totalMinutes} min</p>
    </div>
  )
}

export default Header
