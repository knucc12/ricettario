import { Outlet } from "react-router"
import Header from "../components/Header"

const MainLayout = () => {
    return (
        <div className="min-h-screen bg-orange-50 text-stone-800">
            <Header />
            <Outlet />
        </div>
    )
}

export default MainLayout
