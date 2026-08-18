import "./index.css";
import { useState } from "react";

export default function Jogo(props) {
  const [favoritado, setFavoritado] = useState(false);

  const favoritar = () => {
    let precoTratado = props.price;
    if (precoTratado === "Free" || !precoTratado) {
      precoTratado = "0";
    }

    const precoNumerico = parseFloat(
      precoTratado.replace("$", "").replace(",", ".").trim()
    );

    if (isNaN(precoNumerico)) {
      alert("Preço inválido. O jogo não será favoritado.");
      return;
    }

    fetch("https://projeto-2-backend-kaua.onrender.com/favoritos/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nome: props.name,
        preco: precoNumerico,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        setFavoritado(true);
        console.log("Favoritado com sucesso:", data);
      })
      .catch((err) => {
        console.error("Erro ao favoritar:", err);
        alert("Erro ao adicionar favorito.");
      });
  };

  return (
    <div className="topicos">
      <p>
        {props.name} ({props.price})
        <a onClick={favoritar}>
          <img src={favoritado ? "/coracao-cheio.png" : "/coracao.png"} className="favoritar" />
        </a>
      </p>
    </div>
  );
}