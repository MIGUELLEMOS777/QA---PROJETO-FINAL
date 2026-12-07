<div align="center">

# NEXO PC

**Projetos personalizados de montagem, consultoria e otimização de PCs gamer**

![Cypress](https://img.shields.io/badge/Cypress-16.5.0-17202C?logo=cypress&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)
![E2E](https://img.shields.io/badge/E2E-6%20cen%C3%A1rios-success)

</div>

---

## Sobre o projeto

O NEXO PC é um site demonstrativo para um serviço de PCs gamer, com identidade visual e fluxo próprios. Em vez de vender computadores ou acessórios, o negócio oferece:

- **Montagem personalizada:** planejamento e montagem com peças escolhidas pelo cliente;
- **Consultoria de configuração:** orientação de acordo com jogos, programas e orçamento;
- **Upgrade e otimização:** avaliação e melhoria de computadores que o cliente já possui.

O visitante informa o que pretende fazer, a faixa de investimento e os detalhes do projeto. O formulário gera um resumo local para demonstrar a jornada. **Não existe backend: os dados não são salvos nem enviados.**

## Jornada principal

1. Conhecer os serviços e o processo de atendimento;
2. Escolher um serviço ou começar pelo formulário;
3. Informar contato, objetivo, investimento, prazo e detalhes;
4. Conferir o resumo e voltar para editar os dados, se necessário.

## Cenários E2E

Os testes Cypress executam contra o site local e cobrem:

| Cenário | O que valida |
|---|---|
| Apresentação dos serviços | Identidade do site e oferta sem catálogo de produtos |
| Atalho para montagem | Seleção automática do serviço no formulário |
| Navegação mobile | Abre e fecha o menu em telas pequenas |
| Campos obrigatórios | Impede a revisão com o formulário vazio |
| Resumo do projeto | Exibe os dados escolhidos após preenchimento válido |
| Edição da solicitação | Reabre o formulário mantendo os dados |

## Tecnologias e estrutura

- HTML, CSS e JavaScript sem framework ou dependências adicionais;
- Cypress para os testes de ponta a ponta;
- Servidor HTTP estático mínimo, criado com módulos nativos do Node.js durante a execução dos testes.

```text
.
├── site/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── cypress/
│   ├── e2e/projetoFinal/servicosPc.cy.js
│   ├── fixtures/dadosOrcamento.json
│   └── support/
├── cypress.config.js
└── package.json
```

## Executar

Requisitos: Node.js compatível com a versão instalada do Cypress e npm. Em Linux, a execução headless também requer as dependências de sistema do Cypress, incluindo Xvfb.

```bash
npm install
npm test
```

Para executar somente os cenários do serviço:

```bash
npm run test:servicos
```

Para ver o Cypress abrindo o navegador e percorrendo o fluxo automaticamente:

```bash
npm run test:visivel
```

Para abrir a interface do Cypress:

```bash
npm run cy:open
```

### VS Code instalado via Flatpak

O terminal integrado do Flatpak pode não encontrar o Node.js/npm do sistema ou acessar a tela gráfica. Abra o terminal na pasta do projeto e execute o teste no host:

```bash
flatpak-spawn --host /bin/bash -c 'npm install && npm run test:visivel'
```

Em uma instalação nativa do Linux, use os comandos `npm` normalmente. Para o modo headless (`npm test`), instale também as dependências Linux do Cypress, incluindo Xvfb.

O site é servido automaticamente em `http://127.0.0.1:4173` durante a execução dos testes. O servidor é encerrado ao final da execução.

## Observação

Este repositório é um projeto de demonstração de interface e automação. O formulário ainda não envia solicitações para uma equipe, não armazena dados e não realiza pagamentos ou venda de componentes.

## Integrantes

- Miguel Lemos
- Gabriel Ferreira
