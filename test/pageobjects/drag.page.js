class DragPage {
    //Seletores
    get menuDrag() { return $("accessibility id:Drag") }
    //Métodos
    async abrirMenuDrag() {
        await this.menuDrag.click()
    }
}
export default new DragPage
