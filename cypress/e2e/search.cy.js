import blogPage from '../pages/blogPage.cy';


describe('Busca no Blog do Agi', () => {
    before(() => {
        Cypress.on('uncaught:exception', (err, runnable) => {
            if (err.message.includes('unexpected end of data')) {
                return false;
            }
        });
    });
    it('Deve retornar resultados para uma busca válida', () => {
        blogPage.visit();
        blogPage.openSearch();
        blogPage.typeSearch('cartão');
        blogPage.validateResults();
    });

    it('Deve exibir mensagem para busca sem resultados', () => {
        blogPage.visit();
        blogPage.openSearch();
        blogPage.typeSearch('asdasdasd123');
        blogPage.validateNoResults();
    });

    it('Deve buscar com campo vazio', () => {
        blogPage.visit();
        blogPage.openSearch();
        blogPage.typeSearch('{enter}');
    });
});