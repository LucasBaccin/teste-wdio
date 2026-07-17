import formsPage from "../pageobjects/forms.page";

describe('Funcionalidade: Tela de formulário', () => {

    beforeEach(async () => {
        formsPage.abrirMenuForm()
    });

    it('Happy Trail: preenchimento do formulário', async () => {
        await formsPage.preencherTexto('Validacao')
        expect(await formsPage.validarTexto()).toEqual('Validacao')
        await driver.pause(2000)
    });
    //Teste bem sucedido

    it('Cenário Negativo: erro de validação no formulário', async () => {
        await formsPage.preencherTexto('Validacao')
        expect(await formsPage.validarTexto()).toEqual('erro')
    });
    //Como fazer aceitar a falha?

    it('Happy Trail: Validação do dropdown', async () => {
        await formsPage.selectOpcao('Appium is awesome')
        expect(await formsPage.validarOpcao()).toEqual('Appium is awesome')
        await driver.pause(2000)
    });

    it('Happy Trail: Funcionalidade do botão On-Off', async () => {
        //ON-OFF
        const botaoOnOff = await $("~switch");
        await botaoOnOff.click();
        //OFF-ON
        await browser.swipe({
            direction: 'left',
            duration: 1000,
            percent: 0.1,
            scrollableElement: botaoOnOff,
        })
    });

});