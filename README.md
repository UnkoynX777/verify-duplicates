# 🔍 Verify Duplicates

[![Node.js](https://img.shields.io/badge/Node.js-14%2B-green.svg)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-blue.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)

> Uma ferramenta eficiente e rápida para identificar e separar linhas duplicadas em arquivos de texto grandes. Ideal para limpeza de dados, análise de logs e processamento de texto.

## ✨ Características

- 🚀 **Performance otimizada** - Processa arquivos grandes rapidamente
- 📊 **Relatórios detalhados** - Estatísticas completas do processamento
- 🎯 **Fácil de usar** - Interface simples de linha de comando
- ⚙️ **Configurável** - Settings personalizáveis para diferentes necessidades
- 📁 **Organizado** - Estrutura modular e bem documentada
- 🔧 **ES6+ Modules** - Código moderno e limpo

## 🚀 Instalação

```bash
# Clone o repositório
git clone https://github.com/UnkoynX777/verify-duplicates.git

# Entre no diretório
cd verify-duplicates

# Instale as dependências (se houver)
npm install
```

## 📖 Como usar

### Uso básico

1. Coloque seu arquivo de texto na raiz do projeto com o nome `input.txt`
2. Execute o comando:
   ```bash
   npm start
   # ou
   node index.js
   ```
3. **Três arquivos de saída** serão gerados automaticamente:
   - `unique_lines.txt` - Contém apenas linhas que aparecem **uma única vez**
   - `duplicate_lines.txt` - Contém apenas linhas que aparecem **mais de uma vez** (uma cópia de cada)
   - `distinct_lines.txt` - Contém **todas as linhas do input.txt sem duplicatas** (se uma linha aparecia 5 vezes, aparece apenas 1 vez)

### Uso programático

```javascript
import DuplicateRemover from './src/main.js';

// Processamento básico (gera os 3 arquivos padrão)
const result = DuplicateRemover.process('meu_arquivo.txt');

// Com arquivos de saída personalizados
const result = DuplicateRemover.process(
  'input.txt',
  'unicos.txt',
  'duplicados.txt',
  'distintas.txt'
);

console.log(result.stats);
```

## 📁 Estrutura do Projeto

```
verify-duplicates/
├── src/                    # Código fonte principal
│   ├── lib/               # Bibliotecas core
│   │   ├── fileReader.js     # Leitura de arquivos
│   │   └── duplicateProcessor.js # Processamento de duplicatas
│   ├── utils/             # Utilitários
│   │   └── fileWriter.js     # Escrita de arquivos
│   ├── config/            # Configurações
│   │   └── settings.js       # Settings do projeto
│   └── main.js            # Classe principal
├── index.js               # Ponto de entrada
├── package.json           # Configurações do npm
├── .gitignore            # Arquivos ignorados pelo git
└── README.md             # Este arquivo
```

## ⚙️ Configurações

O arquivo `src/config/settings.js` permite personalizar:

- **Extensões de arquivo** suportadas
- **Tamanho máximo** de arquivo
- **Encoding** de leitura
- **Nível de log** para debug
- **Configurações de saída**

## 📊 Exemplo de Saída

```
✅ Arquivo 'unique_lines.txt' criado com 98 linhas únicas.
✅ Arquivo 'duplicate_lines.txt' criado com 500 linhas duplicadas.
✅ Arquivo 'distinct_lines.txt' criado com 598 linhas distintas (sem duplicatas).

📊 Estatísticas:
Total de linhas processadas: 1098
Linhas únicas: 98
Linhas duplicadas: 500
Total de linhas distintas: 598
```

### 🔍 Diferença entre os arquivos:

**Exemplo prático:**
Se seu `input.txt` contém:
```
Linha A
Linha B
Linha A
Linha C
Linha A
Linha B
```

**Resultado:**
- `unique_lines.txt`: `Linha C` (aparece apenas 1 vez)
- `duplicate_lines.txt`: `Linha A` e `Linha B` (aparecem mais de 1 vez)
- `distinct_lines.txt`: `Linha A`, `Linha B`, `Linha C` (todas as linhas, mas sem repetição)

## 💡 Exemplo de uso

**Arquivo de entrada (input.txt):**
```
linha 1
linha 2
linha 3
linha 2
linha 4
linha 1
linha 5
```

**Saída do programa:**
```
✅ Arquivo 'unique_lines.txt' criado com 3 linhas únicas.
✅ Arquivo 'duplicate_lines.txt' criado com 2 linhas duplicadas.

📊 Estatísticas:
Total de linhas processadas: 7
Linhas únicas: 3
Linhas duplicadas: 2
Total de linhas distintas: 5
```

**unique_lines.txt:**
```
linha 3
linha 4
linha 5
```

**duplicate_lines.txt:**
```
linha 1
linha 2
```

## 🛠️ Tecnologias

- **Node.js** - Runtime JavaScript
- **ES Modules** - Sistema de módulos moderno
- **File System (fs)** - Manipulação de arquivos

## 📋 Requisitos

- Node.js 14.0.0 ou superior
- Sistema operacional: Windows, macOS ou Linux

## 🤝 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abrir um Pull Request

## 📄 Licença

Este projeto está sob a licença ISC. Veja o arquivo `package.json` para mais detalhes.

## 👨‍💻 Autor

**UnkoynX777**
- GitHub: [@UnkoynX777](https://github.com/UnkoynX777)
- CEO da Nexus e Developer da Stopped

---

⭐ Se este projeto foi útil para você, considere dar uma estrela no repositório!