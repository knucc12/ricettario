import { Link } from "react-router"
import { useEffect } from "react"

type NotFoundPageProps = {
    message?: string;
}

const NotFoundPage = ({ message = "Questa pagina non esiste." }: NotFoundPageProps) => {
    useEffect(() => {
        document.title = "Non trovata | Ricettario"
    }, [])

    return (
        <div className="flex flex-col items-center gap-4 p-6">
            <h1 className="font-bold text-4xl text-orange-600">Non trovata</h1>
            <p>{message}</p>
            <Link to={'/'} className="underline text-orange-600 hover:text-orange-700">Torna alla lista</Link>
        </div>
    )
}

export default NotFoundPage
