class StorageService {
    static getData(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.error("Erro ao ler JSON do LocalStorage:", e);
            return [];
        }
    }

    static saveData(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    }
}