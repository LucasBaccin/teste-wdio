import loginPage from "../pageobjects/login.page";

describe('Funcionalidade: Login', () => {

    beforeEach(async () => {
        await loginPage.abrirMenu()
    });

    afterEach(async () => {
        await browser.relaunchActiveApp()
    });

    it('HappyTrail: login com sucesso', async () => {
        await loginPage.preencherLogin('LucasBaccin@teste.com', 'senha@123')
        expect(await loginPage.mensagemAlerta()).toEqual('You are logged in!')
    });
    //Teste bem sucedido

    it('Cenário negativo: email invalido', async () => {
        await loginPage.preencherLogin('erro@teste', 'senha@123')
        await loginPage.mensagemErro('Please enter a valid email address')
    });
    //Teste bem sucedido
    
    it('Cenário negativo: senha invalida', async () => {
        await loginPage.preencherLogin('LucasBaccin@teste.com', '123')
        await loginPage.mensagemErro('Please enter at least 8 characters')
    });
    //Teste bem sucedido
});