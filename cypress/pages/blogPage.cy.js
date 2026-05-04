class BlogPage {
    visit() {
        cy.visit('https://blogdoagi.com.br/');
    }

    openSearch() {
        cy.get('[data-section="section-header-search"]').eq(0).click();
    }

    typeSearch(term) {
        cy.get('.search-field').type(`${term}{enter}`);
    }

    validateResults() {
        cy.get('article').should('have.length.greaterThan', 0);
    }

    validateNoResults() {
        cy.contains('Lamentamos, mas nada foi encontrado para sua pesquisa, tente novamente com outras palavras.').should('be.visible');
    }
}

export default new BlogPage();