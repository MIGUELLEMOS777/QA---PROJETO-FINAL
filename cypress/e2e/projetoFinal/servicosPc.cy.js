/// <reference types="cypress"/>

describe('NEXO PC - projetos e serviços personalizados', () => {
    let dados;

    before(() => {
        cy.fixture('dadosOrcamento').then((fixture) => {
            dados = fixture;
        });
    });

    beforeEach(() => {
        cy.visit('/');
    });

    it('apresenta os serviços sem oferecer um catálogo de produtos', () => {
        cy.title().should('contain', 'NEXO PC');
        cy.get('h1').should('contain.text', 'Um PC pensado');
        cy.get('[data-cy="service-card"]').should('have.length', 3);
        cy.contains('Não vendemos produtos.').should('be.visible');
    });

    it('preseleciona montagem personalizada ao iniciar pela opção de serviço', () => {
        cy.get('[data-cy="select-montagem"]').click();

        cy.get('[data-cy="service"]').should('have.value', 'montagem');
        cy.location('hash').should('equal', '#orcamento');
    });

    it('abre e fecha a navegação em telas pequenas', () => {
        cy.viewport(390, 844);
        cy.get('[data-cy="menu-toggle"]').should('be.visible').click();

        cy.get('[data-cy="menu-toggle"]').should('have.attr', 'aria-expanded', 'true');
        cy.get('#primary-navigation').should('be.visible');
        cy.get('#primary-navigation').contains('a', 'Serviços').click();
        cy.get('[data-cy="menu-toggle"]').should('have.attr', 'aria-expanded', 'false');
    });

    it('impede a revisão do pedido quando os campos obrigatórios estão vazios', () => {
        cy.get('[data-cy="submit"]').click();

        cy.get('[data-cy="name"]').then(($input) => {
            expect($input[0].validity.valid).to.be.false;
        });
        cy.get('[data-cy="quote-success"]').should('not.be.visible');
    });

    it('gera um resumo local com os dados do projeto preenchidos', () => {
        cy.preencherOrcamento(dados);
        cy.get('[data-cy="submit"]').click();

        cy.get('[data-cy="quote-success"]').should('be.visible');
        cy.get('[data-cy="summary-name"]').should('have.text', dados.nome);
        cy.get('[data-cy="summary-service"]').should('have.text', 'Montagem personalizada');
        cy.get('[data-cy="summary-use"]').should('have.text', 'Jogos e streaming');
        cy.get('[data-cy="summary-budget"]').should('have.text', 'De R$ 7 mil a R$ 10 mil');
        cy.get('[data-cy="quote-form"]').should('not.be.visible');
    });

    it('permite voltar ao formulário para editar o projeto', () => {
        cy.preencherOrcamento(dados);
        cy.get('[data-cy="submit"]').click();
        cy.get('[data-cy="edit-request"]').click();

        cy.get('[data-cy="quote-form"]').should('be.visible');
        cy.get('[data-cy="name"]').should('have.value', dados.nome);
        cy.get('[data-cy="quote-success"]').should('not.be.visible');
    });
});
