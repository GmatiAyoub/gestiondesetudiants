import React from "react";

const Home = () => {
    return (
        <div className="p-4 max-w-6xl mx-auto">
            <h1 className="text-2xl font-bold mb-8 text-center">
                Bienvenue sur l'Application de Gestion des Notes
            </h1>
            <div className="flex flex-col md:flex-row gap-6">
                
                <div className="md:w-1/2 bg-white border rounded-lg p-6 shadow">
                    <h2 className="text-xl font-bold mb-4">Objectif Pédagogique</h2>
                    <p className="mb-4">
                        Cette application vous permet de vous entraîner sur les concepts React :
                    </p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Composants fonctionnels</li>
                        <li>Props et état (State)</li>
                        <li>Gestion des événements</li>
                        <li>Routing avec React Router</li>
                        <li>Rendu conditionnel</li>
                    </ul>
                </div>
                <div className="md:w-1/2 bg-white border rounded-lg p-6 shadow">
                    <h2 className="text-xl font-bold mb-4">Fonctionnalités</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Consulter les notes des étudiants</li>
                        <li>Rechercher par nom ou prénom</li>
                        <li>Filtrer par moyenne</li>
                        <li>Visualisation colorée des résultats</li>
                    </ul>
                </div>
                
            </div>
        </div>
    );
};

export default Home;