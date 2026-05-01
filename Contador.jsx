import React, { useState } from 'react';

const Contador = () => {
  const [count, setCount] = useState(0);

  const incrementarContador = () => {
    setCount(count + 1);
  };

  return (
    <div style={styles.container}>
      <p style={styles.label}>Contador de cliques</p>
      <h1 style={styles.count}>{count}</h1>
      <button onClick={incrementarContador} style={styles.button}>
        Clique aqui
      </button>
      <button onClick={() => setCount(0)} style={styles.resetButton}>
        Reiniciar
      </button>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    fontFamily: 'sans-serif',
    gap: '1rem',
  },
  label: {
    fontSize: '12px',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: '#888',
    margin: 0,
  },
  count: {
    fontSize: '96px',
    fontWeight: '500',
    margin: 0,
    lineHeight: 1,
    fontVariantNumeric: 'tabular-nums',
  },
  button: {
    padding: '12px 36px',
    fontSize: '15px',
    cursor: 'pointer',
    border: '1px solid #ccc',
    borderRadius: '8px',
    background: 'transparent',
  },
  resetButton: {
    padding: '4px 12px',
    fontSize: '12px',
    cursor: 'pointer',
    border: 'none',
    background: 'transparent',
    color: '#aaa',
  },
};

export default Contador;
