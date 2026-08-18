import Jogo from "./components/Jogo";
import axios from "axios";
import { useEffect, useState } from "react";
import AppBar from "./components/AppBar";
import Formulario from "./components/Formulario";
import "./App.css";

function App() {
  const [jogos, setJogos] = useState([]);

  function GetJogos(nome_jogo) {
    if (nome_jogo.length != 0){
      console.log(nome_jogo)
      axios
        .get(`https://projeto-2-backend-kaua.onrender.com/jogos/busca/${nome_jogo}`)
        .then((res) => setJogos(res.data.data));

      }
  }

  // useEffect(() => {
  //   axios
  //     .get("https://projeto-2-backend-kaua.onrender.com/jogos/busca/cs")
  //     .then((res) => setJogos(res.data.data));
  // }, []);

  console.log(jogos);

  return (
    <>
      <AppBar />
        <Formulario getjogos={GetJogos} />
        {jogos.map((jogo) => (
          <Jogo key={jogo.name} name={jogo.name} price={jogo.price}> </Jogo>
      ))}
    </>
  );
}

export default App;