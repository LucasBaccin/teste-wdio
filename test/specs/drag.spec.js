import dragPage from "../pageobjects/drag.page";

describe('Funcionalidade: Quebra cabeça', () => {

    beforeEach(async () => {
        dragPage.abrirMenuDrag()
    });

    it('Happy Trail: Montar o quebra cabeça corretamente', async () => {
        const peca_1 = await $("~drag-l1");
        const local_1 = await $("~drop-l1");
        await peca_1.dragAndDrop(local_1)

        const peca_2 = await $("~drag-c1");
        const local_2 = await $("~drop-c1");
        await peca_2.dragAndDrop(local_2)

        const peca_3 = await $("~drag-r1");
        const local_3 = await $("~drop-r1");
        await peca_3.dragAndDrop(local_3);

        const peca_4 = await $("~drag-l2");
        const local_4 = await $("~drop-l2");
        await peca_4.dragAndDrop(local_4);

        const peca_5 = await $("~drag-c2");
        const local_5 = await $("~drop-c2");
        await peca_5.dragAndDrop(local_5);

        const peca_6 = await $("~drag-r2");
        const local_6 = await $("~drop-r2");
        await peca_6.dragAndDrop(local_6);

        const peca_7 = await $("~drag-l3");
        const local_7 = await $("~drop-l3");
        await peca_7.dragAndDrop(local_7);

        const peca_8 = await $("~drag-c3");
        const local_8 = await $("~drop-c3");
        await peca_8.dragAndDrop(local_8);

        const peca_9 = await $("~drag-r3");
        const local_9 = await $("~drop-r3");
        await peca_9.dragAndDrop(local_9);

        const mensagem = await $('android=new UiSelector().text("Congratulations")')
        await expect(mensagem).toBeDisplayed();
    });
    //Teste bem sucedido
});

export default new DragPage()