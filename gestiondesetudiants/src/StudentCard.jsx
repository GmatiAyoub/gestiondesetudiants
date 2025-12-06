import React from "react";

function CardEtud(etudiant) {
    return (
        <div className="bg-white border rounded p-4 shadow">
            <h3 className="text-xl font-bold mb-2">
                {etudiant.prenom} {etudiant.nom}
            </h3>
            
            <p className="mb-2">ID: {etudiant.id}</p>
            
            <hr className="my-2" />
            
            <div className="space-y-1">
                <div className="flex justify-between">
                    <span>Note 1:</span>
                    <span className="font-bold">{etudiant.note1}</span>
                </div>
                <div className="flex justify-between">
                    <span>Note 2:</span>
                    <span className="font-bold">{etudiant.note2}</span>
                </div>
                <div className="flex justify-between">
                    <span>Note 3:</span>
                    <span className="font-bold">{etudiant.note3}</span>
                </div>
            </div>
            
            <hr className="my-3" />
            
            <div className="flex justify-between">
                <span className="font-bold">Moyenne:</span>
                <span className={`font-bold text-xl ${
                    etudiant.moyenne >= 14 ? 'text-green-600' : 
                    etudiant.moyenne >= 10 ? 'text-blue-600' : 'text-red-600'
                }`}>
                    {etudiant.moyenne.toFixed(2)}
                </span>
            </div>
        </div>
    );
}

export default CardEtud;