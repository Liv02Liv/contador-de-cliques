# Contador de Cliques

Um aplicativo React simples que implementa um contador de cliques. Cada vez que o botão for clicado, o contador é incrementado em um.

## Objetivo

Este projeto foi desenvolvido como exercício prático para entender os conceitos básicos de:

- **Componentes funcionais** no React
- **Estado (state)** com o hook `useState`
- **Eventos** com `onClick`

## Como executar

1. Crie um novo projeto React:

```bash
npx create-react-app contador-de-cliques
cd contador-de-cliques
```

2. Substitua o conteúdo de `src/App.js` pelo seguinte:

```jsx
import React from 'react';
import Contador from './Contador';

function App() {
  return <Contador />;
}

export default App;
```

3. Copie o arquivo `Contador.jsx` para a pasta `src/`.

4. Inicie o servidor de desenvolvimento:

```bash
npm start
```

5. Acesse `http://localhost:3000` no seu navegador.

## Estrutura do projeto

```
src/
├── App.js        # Componente raiz
├── Contador.jsx  # Componente principal do contador
└── index.js      # Ponto de entrada da aplicação
```

## Funcionalidades

- Exibe o valor atual do contador
- Botão para incrementar o contador em +1 a cada clique
- Botão para reiniciar o contador para zero
