class SwipePage {
    //Seletores
    get menuSwipe() { return $("accessibility id:Swipe") }
    get iconeInicio() { return $('-android uiautomator:new UiSelector().resourceId(\"__CAROUSEL_ITEM_0__\")')}
    get iconeFinal () { return $('-android uiautomator:new UiSelector().resourceId(\"__CAROUSEL_ITEM_2__\")')}
    get textoInicio() { return $("-android uiautomator:new UiSelector().text(\"Swipe horizontal\")")}
    get textoFinal() { return $("-android uiautomator:new UiSelector().text(\"You found me!!!\")")}
    //Métodos
    async abrirMenuSwipe() {
        await this.menuSwipe.click()
    }

    async validarIconeInicio() {
        await this.iconeInicio.waitForDisplayed({
            timeout: 2000
        })
        await expect (this.iconeInicio).toBeDisplayed()
    }

    async validarIconeFinal() {
        await this.iconeFinal.waitForDisplayed({
            timeout: 2000
        })
        await expect (this.iconeFinal).toBeDisplayed()
    }

    async validarTextoInicio() {
        await expect (this.textoInicio).toHaveText('Swipe horizontal')
    }

    async validarTextoFinal() {
       await expect (this.textoFinal).toHaveText('You found me!!!')
    }
}
export default new SwipePage()
