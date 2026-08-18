import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Favoritos.css";

export default function Favoritos() {
  const [favoritos, setFavoritos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://projeto-2-backend-kaua.onrender.com/favoritos/")
      .then((res) => res.json())
      .then((data) => setFavoritos(data))
      .catch((err) => console.error("Erro ao buscar favoritos:", err));
  }, []);

  function voltar() {
    navigate("/");
  }

  const desfavoritar = (id) => {
    fetch(`https://projeto-2-backend-kaua.onrender.com/favoritos/${id}/`, {
      method: "DELETE"
    })
      .then((res) => {
        if (res.status === 204) {
          setFavoritos((prev) => prev.filter(jogo => jogo.id !== id));
        }
      })
      .catch((err) => console.error("Erro ao desfavoritar:", err));
  };

  return (
    <div className="favoritos-container">
      <div className="favoritos-header">
        <button onClick={voltar} className="voltar-btn">
          <img src="/voltar.png" alt="Voltar" />
        </button>
        <h1>MEUS FAVORITOS</h1>
        <div/>
      </div>

      {favoritos.length === 0 ? (
        <p>Nenhum jogo favoritado ainda.</p>
      ) : (
        <ul className="favoritos-list">
          {favoritos.map(jogo => (
            <li key={jogo.id} className="favoritos-item">
              {jogo.nome} - ${jogo.preco}
              <button onClick={() => desfavoritar(jogo.id)}>❌</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
