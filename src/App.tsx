import { useState } from "react";
import "./App.css";

function App() {
  // Estados
  const [input, setInput] = useState(0);
  const [nome, setNome] = useState("");
  const [mostrarResultado, setMostrarResultado] = useState(false);
  const idade = new Date().getFullYear() - input;
  // Funções
  function idadeUsuario() {
    console.log(idade);
    console.log(nome);
    setMostrarResultado(true);
  }

  // Renderização
  return (
    <>
      <div className="container">
        <h1>Descubra sua Idade</h1>

        <section className="sessao">
          {/* Campo Nome */}
          <p className="texto">Digite seu Nome</p>
          <input
            value={nome}
            onChange={(nome) => setNome(nome.target.value)}
            placeholder="Obrigatorio"
            required
          />

          {/* Campo Ano de Nascimento */}
          <p className="texto">Digite o ano que voce Nasceu</p>
          <input
            value={input}
            onChange={(e) => setInput(Number(e.target.value))}
            placeholder="Obrigatorio"
            required
          />

          {/* Botão */}
          <button
            className="botao-descobrir"
            onClick={idadeUsuario}
            disabled={!nome || !input || input <= 0}
          >
            Descobrir Idade
          </button>
          <br />
        </section>

        {/* Resultado */}
        {mostrarResultado && (
          <p className="resultado">
            Ola {nome}, voce tem {idade} anos
          </p>
        )}
      </div>
    </>
  );
}

export default App;
