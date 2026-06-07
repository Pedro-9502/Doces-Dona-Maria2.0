class CartService {
    constructor() {
        this.storageKey = 'donaMariaCartData';
    }

    getCart() {
        return StorageService.getData(this.storageKey);
    }

    saveCart(cart) {
        StorageService.saveData(this.storageKey, cart);
    }

    addItem(sweet) {
        const cart = this.getCart();
        const existingItem = cart.find(item => item.id === sweet.id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...sweet, quantity: 1 });
        }
        this.saveCart(cart);
    }

    removeItem(id) {
        let cart = this.getCart();
        cart = cart.filter(item => item.id !== id);
        this.saveCart(cart);
    }

    decreaseQuantity(id) {
        let cart = this.getCart();
        const item = cart.find(i => i.id === id);
        if (item) {
            item.quantity -= 1;
            if (item.quantity <= 0) {
                cart = cart.filter(i => i.id !== id);
            }
        }
        this.saveCart(cart);
    }

    clearCart() {
        localStorage.removeItem(this.storageKey);
    }
}

window.cartService = new CartService();