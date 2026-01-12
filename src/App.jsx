import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tarefa, setTarefa] = useState("");
  const [lista, setLista] = useState([]);

  // 🔹 Carregar do localStorage
  useEffect(() => {
    const tarefasSalvas = JSON.parse(localStorage.getItem("tarefas"));
    if (tarefasSalvas) {
      setLista(tarefasSalvas);
    }
  }, []);

  // 🔹 Salvar no localStorage
  useEffect(() => {
    localStorage.setItem("tarefas", JSON.stringify(lista));
  }, [lista]);

  function adicionarTarefa() {
    if (tarefa.trim() === "") return;

    setLista([
      ...lista,
      { texto: tarefa, concluida: false }
    ]);

    setTarefa("");
  }

  function marcarConcluida(index) {
    const novaLista = lista.map((item, i) =>
      i === index ? { ...item, concluida: !item.concluida } : item
    );
    setLista(novaLista);
  }

  function removerTarefa(index) {
    setLista(lista.filter((_, i) => i !== index));
  }

  return (
    <div className="app">
      <h1>Minha lista de tarefas 📝</h1>

      <div className="input-area">
        <input
          type="text"
          placeholder="Digite uma tarefa"
          value={tarefa}
          onChange={(e) => setTarefa(e.target.value)}
        />
        <button onClick={adicionarTarefa}>+</button>
      </div>

      <ul>
        {lista.map((item, index) => (
          <li
            key={index}
            className={item.concluida ? "concluida" : ""}
          >
            <input
              type="checkbox"
              checked={item.concluida}
              onChange={() => marcarConcluida(index)}
            />

            <span>{item.texto}</span>

            <button onClick={() => removerTarefa(index)}>🗑️</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
