import React, { useState } from "react";
import CardEtud from "./StudentCard";

const Note = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [minAverage, setMinAverage] = useState("");
    
    const studentData = [
        { id: 1, prenom: "Sami", nom: "MEFTEH", note1: 13, note2: 12, note3: 11, moyenne: 12.00 },
        { id: 2, prenom: "Mustafa", nom: "AKRMI", note1: 10, note2: 15, note3: 14, moyenne: 13.00 },
        { id: 3, prenom: "Sanya", nom: "MEFTEH", note1: 13, note2: 10, note3: 10, moyenne: 11.00 },
        { id: 4, prenom: "Ahmed", nom: "MARZOUGUI", note1: 10, note2: 14, note3: 15, moyenne: 13.00 },
    ];
    
    const filterStudent = studentData.filter((student) => {
        const fullName = (student.prenom + " " + student.nom).toLowerCase();
        const matchSearch = fullName.includes(searchTerm.toLowerCase());
        const matchMinAverage = minAverage === "" || student.moyenne >= parseFloat(minAverage);
        return matchSearch && matchMinAverage;
    });
    
    return (
        <div className="container mx-auto p-4">
            <h2 className="text-2xl font-bold text-center mb-6">
                Gestion des notes des étudiants
            </h2>
            
            {/* Barre de recherche */}
            <div className="bg-white p-4 rounded shadow mb-6">
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                        <input 
                            type="text" 
                            placeholder="Rechercher par nom ou prénom..." 
                            value={searchTerm} 
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full p-2 border rounded"
                        />
                    </div>

                    <div>
                        <label className="block mb-2">Filtrer par moyenne minimale:</label>
                        <div className="flex">
                            <input 
                                type="number" 
                                min="0" 
                                max="20"
                                value={minAverage} 
                                onChange={(e) => setMinAverage(e.target.value)}
                                className="w-full p-2 border rounded"
                            />
                            <span className="ml-2 self-center">/20</span>
                        </div>
                    </div>
                </div>
                
                <hr className="my-4" />
                
                <div>
                    <strong>Nombre d'étudiants trouvés : {filterStudent.length}</strong>
                </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
                {filterStudent.map((student) => (
                    <CardEtud key={student.id} {...student} />
                ))}
            </div>
            
            {filterStudent.length === 0 && (
                <div className="text-center p-8">
                    <p>Aucun étudiant trouvé.</p>
                </div>
            )}
        </div>
    );
};

export default Note;