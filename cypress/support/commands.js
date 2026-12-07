Cypress.Commands.add('preencherOrcamento', (dados) => {
    cy.get('[data-cy="name"]').type(dados.nome);
    cy.get('[data-cy="email"]').type(dados.email);
    cy.get('[data-cy="phone"]').type(dados.telefone);
    cy.get('[data-cy="service"]').select(dados.servico);
    cy.get('[data-cy="use"]').select(dados.uso);
    cy.get('[data-cy="budget"]').select(dados.orcamento);
    cy.get('[data-cy="timeline"]').select(dados.prazo);
    cy.get('[data-cy="details"]').type(dados.detalhes);
});
