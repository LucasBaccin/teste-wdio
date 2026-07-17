import swipePage from "../pageobjects/swipe.page";

describe('Funcionalidade: Tela de deslizar', () => {

    beforeEach(async () => {
        await swipePage.abrirMenuSwipe()
    });

    afterEach(async () => {
        await browser.relaunchActiveApp()
    });

    it('Happy Trail: movimento da tela verticalmente', async () => {
        const carrossel = await $("-android uiautomator:new UiSelector().className(\"android.view.ViewGroup\").instance(10)")
        await swipePage.validarIconeInicio()
        await browser.swipe({
            direction: 'left',
            duration: 1000,
            percent: 5,
            scrollableElement: carrossel,
        });
        await swipePage.validarIconeFinal()
    })
    //Teste bem sucedido

    it('Happy Trail: movimento da tela horizontalmente', async () => {
        const tela = await $("-android uiautomator:new UiSelector().className(\"android.view.ViewGroup\").instance(9)")
        await swipePage.validarTextoInicio()
        await driver.action('pointer')
            .move({ duration: 0, x: 749, y: 1979 })
            .down({ button: 0 })
            .move({ duration: 1000, x: 739, y: 171 })
            .up({ button: 0 })
            .perform();

        await driver.action('pointer')
            .move({ duration: 0, x: 782, y: 1634 })
            .down({ button: 0 })
            .move({ duration: 1000, x: 793, y: 451 })
            .up({ button: 0 })
            .perform();
        
        await swipePage.validarTextoFinal()
    })
    //Teste bem sucedido
})