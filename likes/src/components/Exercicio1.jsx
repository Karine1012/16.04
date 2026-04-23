import { useState, useEffect } from 'react';
import styles from './Exercicio1.module.css';

export function Exercicio1() {
  const [contador, setContador] = useState(0);
     // 2. useEffect executado apenas uma vez (montagem)
  useEffect(() => {
    alert("Sistema de contagem iniciado");
  }, []); // Lista de dependências vazia []

  // 3. useEffect que reage à mudança do estado 'contador'
  useEffect(() => {
    document.title = `Contagem: ${contador}`;
  }, [contador]); // Monitora especificamente a variável 'contador'

  return (
    <div className={styles.container}>
      <h2>Contador de Cliques</h2>
      <p className={styles.valor}>{contador}</p>
      <button onClick={() => setContador(contador + 1)}>Incrementar</button>
    </div>
  );
}

