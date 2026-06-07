class CartController {
    constructor() {
        this.cartFab = document.getElementById('cart-fab');
        this.cartModal = document.getElementById('cart-modal');
        this.closeModalBtn = document.getElementById('close-modal');
        this.cartItemsContainer = document.getElementById('cart-items');
        this.cartCount = document.getElementById('cart-count');
        this.cartTotal = document.getElementById('cart-total');
        this.checkoutBtn = document.getElementById('checkout-btn');

        this.bindEvents();
        this.updateUI();
    }

    bindEvents() {
        this.cartFab.addEventListener('click', () => this.cartModal.classList.add('active'));
        this.closeModalBtn.addEventListener('click', () => this.cartModal.classList.remove('active'));
        window.addEventListener('click', (e) => {
            if (e.target === this.cartModal) this.cartModal.classList.remove('active');
        });
        this.checkoutBtn.addEventListener('click', () => this.checkout());
    }

    updateUI() {
        const cart = window.cartService.getCart();
        
        this.cartItemsContainer.innerHTML = '';
        
        let totalItems = 0;
        let totalPrice = 0;

        if (cart.length === 0) {
            this.cartItemsContainer.innerHTML = '<p style="text-align:center; margin-top:20px; color: var(--text-light); font-style: italic;">Sua sacola está vazia.</p>';
            this.checkoutBtn.style.display = 'none';
        } else {
            this.checkoutBtn.style.display = 'flex';
            
            cart.forEach(item => {
                totalItems += item.quantity;
                totalPrice += (item.price * item.quantity);

                const div = document.createElement('div');
                div.className = 'cart-item';
                div.innerHTML = `
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>R$ ${parseFloat(item.price).toFixed(2).replace('.', ',')}</p>
                    </div>
                    <div class="cart-item-actions">
                        <button onclick="window.cartController.decrease('${item.id}')"><i class="fa-solid fa-minus" style="font-size:0.7rem;"></i></button>
                        <span style="margin: 0 10px; font-weight:600;">${item.quantity}</span>
                        <button onclick="window.cartController.increase('${item.id}')"><i class="fa-solid fa-plus" style="font-size:0.7rem;"></i></button>
                        <button onclick="window.cartController.remove('${item.id}')" class="btn-remove" style="margin-left:10px;"><i class="fa-solid fa-trash-can"></i></button>
                    </div>
                `;
                this.cartItemsContainer.appendChild(div);
            });
        }

        this.cartCount.innerText = totalItems;
        this.cartTotal.innerText = totalPrice.toFixed(2).replace('.', ',');
    }

    increase(id) {
        const sweet = window.sweetService.getAll().find(s => s.id === id);
        if (sweet) { window.cartService.addItem(sweet); this.updateUI(); }
    }

    decrease(id) {
        window.cartService.decreaseQuantity(id);
        this.updateUI();
    }

    remove(id) {
        window.cartService.removeItem(id);
        this.updateUI();
    }

    checkout() {
        const cart = window.cartService.getCart();
        if (cart.length === 0) return;

        let message = "Olá, Dona Maria! Gostaria de fazer o seguinte pedido:\n\n";
        let total = 0;

        cart.forEach(item => {
            const subtotal = item.price * item.quantity;
            total += subtotal;
            message += `- ${item.quantity}x ${item.name} - R$ ${subtotal.toFixed(2).replace('.', ',')}\n`;
        });

        message += `\nTotal: R$ ${total.toFixed(2).replace('.', ',')}`;

        const zapLink = `https://wa.me/51995381917?text=${encodeURIComponent(message)}`;
        window.cartService.clearCart();
        this.updateUI();
        this.cartModal.classList.remove('active');
        window.open(zapLink, '_blank');
    }
}

window.cartController = new CartController();