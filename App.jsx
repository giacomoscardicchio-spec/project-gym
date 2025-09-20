
import { useState } from "react";

export default function App() {
  const [athletes, setAthletes] = useState([]);
  const [protocols, setProtocols] = useState([]);
  const [newAthlete, setNewAthlete] = useState("");
  const [newProtocol, setNewProtocol] = useState({ name: "", description: "", exercises: [] });

  const addAthlete = () => {
    if (newAthlete.trim() === "") return;
    setAthletes([...athletes, newAthlete]);
    setNewAthlete("");
  };

  const addProtocol = () => {
    if (!newProtocol.name) return;
    setProtocols([...protocols, newProtocol]);
    setNewProtocol({ name: "", description: "", exercises: [] });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Project Gym</h1>

      {/* Atleti */}
      <div className="bg-white shadow rounded-2xl p-4 mb-6">
        <h2 className="text-xl font-semibold mb-2">Gestione Atleti</h2>
        <div className="flex gap-2 mb-4">
          <input
            className="flex-1 border rounded-lg p-2"
            placeholder="Nome atleta"
            value={newAthlete}
            onChange={(e) => setNewAthlete(e.target.value)}
          />
          <button onClick={addAthlete} className="bg-blue-500 text-white px-4 py-2 rounded-lg">
            Aggiungi
          </button>
        </div>
        <ul>
          {athletes.map((a, idx) => (
            <li key={idx} className="border-b py-1">{a}</li>
          ))}
        </ul>
      </div>

      {/* Protocolli */}
      <div className="bg-white shadow rounded-2xl p-4">
        <h2 className="text-xl font-semibold mb-2">Crea Protocollo</h2>
        <input
          className="w-full border rounded-lg p-2 mb-2"
          placeholder="Nome protocollo"
          value={newProtocol.name}
          onChange={(e) => setNewProtocol({ ...newProtocol, name: e.target.value })}
        />
        <textarea
          className="w-full border rounded-lg p-2 mb-2"
          placeholder="Descrizione"
          value={newProtocol.description}
          onChange={(e) => setNewProtocol({ ...newProtocol, description: e.target.value })}
        />
        <button onClick={addProtocol} className="bg-green-500 text-white px-4 py-2 rounded-lg">
          Salva Protocollo
        </button>
        <ul className="mt-4">
          {protocols.map((p, idx) => (
            <li key={idx} className="border-b py-2">
              <strong>{p.name}</strong> - {p.description}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
