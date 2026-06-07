class SweetService {
    constructor() {
        this.storageKey = 'donaMariaSweetsData';
        this.initializeData();
    }

    initializeData() {
        const data = StorageService.getData(this.storageKey);
        if (data.length === 0) {
            const initial = [
                new SweetModel('1625068000000', 'Bolo de Chocolate', 'Bolo artesanal com cobertura dupla de chocolate.', 45.90, 'https://bakeandcakegourmet.com.br/uploads/site/receitas/bolo-de-chocolate-facil-e-barato-rspxk8nc.jpg', 'Bolos'),
                new SweetModel('1625068000001', 'Cookies de Baunilha', 'Cookies crocantes com gotas de chocolate e toque de baunilha.', 18.90, 'https://sandradias.com/wp-content/uploads/2020/07/cookie-chocolate-sandradias-e1595811274207.jpg', 'Biscoitos'),
                new SweetModel('1625068000002', 'Brigadeiro Tradicional', 'Brigadeiro cremoso feito com chocolate nobre e granulado.', 3.50, 'https://www.receitasnestle.com.br/sites/default/files/srh_recipes/1a884bcbc5b04d71476d2995d51d0140.jpg', 'Brigadeiros'),
                new SweetModel('1625068000003', 'Torta de Limão', 'Torta com massa crocante, recheio de limão e merengue.', 55.00, 'https://receitatodahora.com.br/wp-content/uploads/2022/11/torta-de-limao-receita-toda-hora.jpg', 'Tortas')
            ];
            StorageService.saveData(this.storageKey, initial);
        }
    }

    getAll() {
        return StorageService.getData(this.storageKey);
    }

    save(data) {
        const sweets = this.getAll();
        sweets.push(new SweetModel(null, data.name, data.description, data.price, data.image, data.category));
        StorageService.saveData(this.storageKey, sweets);
    }

    update(data) {
        const sweets = this.getAll();
        const index = sweets.findIndex(s => s.id === data.id);
        if (index !== -1) {
            sweets[index] = new SweetModel(data.id, data.name, data.description, data.price, data.image, data.category);
            StorageService.saveData(this.storageKey, sweets);
        }
    }

    delete(id) {
        StorageService.saveData(this.storageKey, this.getAll().filter(s => s.id !== id));
    }
}

window.sweetService = new SweetService();
