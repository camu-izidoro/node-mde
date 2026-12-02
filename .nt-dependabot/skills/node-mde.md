---
name: node-mde-conventions
description: Convenções do projeto node-mde para o agente seguir
---
# Convenções do node-mde

- Projeto CommonJS (`require`/`module.exports`), Node.js, sem TypeScript no código-fonte. Os tipos públicos são gerados a partir do JSDoc (`npx tsc`), então atualize o JSDoc quando mudar parâmetros ou retornos.
- Validadores ficam em `src/validators/*-validator.js` e seguem o padrão de classe com `constructor`, `isValid()` (preenche `this.error` e retorna boolean), `getValues()` e `getError()`, exportada com `module.exports = Object.freeze(Classe)`. Mantenha esse padrão.
- Mensagens de erro em português, curtas, no estilo das existentes (por exemplo, `'Chave da NF-e com tamanho incorreto.'`). Não altere mensagens já existentes: há usuários e testes que dependem delas.
- Compatibilidade: a API pública (`DistribuicaoDFe`, `RecepcaoEvento` e seus métodos) não pode mudar de assinatura. CNPJs numéricos e chaves numéricas continuam válidos.
- Ao normalizar um valor (remover máscara, converter para maiúsculas), devolva o valor normalizado em `getValues()` para que ele seja o enviado à SEFAZ.
- Funções utilitárias puras podem ir para `src/util/` (exporte também em `src/util/index.js`).
- Testes: mocha com `const assert = require('assert')`, no estilo `describe`/`it` dos testes existentes. A maioria dos testes atuais lê um certificado digital em `certs/`, que não existe no ambiente de verificação. **Testes novos não podem ler `certs/` nem acessar rede.** Teste os validadores diretamente (`require('../src/validators/...')`) e nomeie os arquivos como `test/<nome>-validator.test.js`.
