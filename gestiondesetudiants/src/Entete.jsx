import React from "react";
import { Link } from "react-router-dom";

const Entete = () => {
    return (
        <header className="bg-gray-800 text-white p-4 shadow">
            <div className="container mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <h1 className="text-2xl font-bold mb-2 md:mb-0">
                        Gestion des Notes
                    </h1>
                    <nav className="space-x-4">
                        <Link to="/" className="hover:text-blue-300">
                            Accueil
                        </Link>
                        <Link to="/notes" className="hover:text-blue-300">
                            Notes Étudiant
                        </Link>
                        <Link to="/contact" className="hover:text-blue-300">
                            Contact
                        </Link>
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Entete;