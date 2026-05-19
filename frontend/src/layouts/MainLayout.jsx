import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const MainLayout = () => {
    const[isOpen, setIsOpen] = useState(false);

    return(
        <div className="min-h-screen bg-gray-50 flex">

            {/* Sidebar */}
            <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

            {/* Contenu principal */}   
            <div className="flex-1 flex flex-col min-w-0">
                {/* Navbar */}
                <Navbar setIsOpen={setIsOpen} />

                {/* Contenu de la page */}
                <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-x-hidden">
                    <div className="max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default MainLayout;