class CatalogController {
    constructor() {
        this.catalogContainer = document.getElementById('catalog-grid');
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.searchInput = document.getElementById('search-input');
        this.currentFilter = 'Todos';
        this.currentSearch = '';
        
        this.bindEvents();
        this.renderCatalog();
    }

    bindEvents() {
        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterButtons.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentFilter = e.target.getAttribute('data-category');
                this.renderCatalog();
            });
        });

        if (this.searchInput) {
            this.searchInput.addEventListener('input', (e) => {
                this.currentSearch = e.target.value.toLowerCase();
                this.renderCatalog();
            });
        }
    }

    renderCatalog() {
        let sweets = window.sweetService.getAll();
        
        if (this.currentFilter !== 'Todos') {
            sweets = sweets.filter(sweet => sweet.category === this.currentFilter);
        }

        if (this.currentSearch !== '') {
            sweets = sweets.filter(sweet => 
                sweet.name.toLowerCase().includes(this.currentSearch) || 
                sweet.description.toLowerCase().includes(this.currentSearch)
            );
        }

        this.catalogContainer.innerHTML = '';

        if (sweets.length === 0) {
            this.catalogContainer.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color: var(--text-light); font-style: italic; margin-top:20px;">Ops! Nenhuma delícia encontrada com esses filtros.</p>`;
            return;
        }

        sweets.forEach(sweet => {
            const card = document.createElement('div');
            card.className = 'sweet-card';
            
            card.innerHTML = `
                <img src="${sweet.image}" alt="${sweet.name}">
                <div><span class="category-tag">${sweet.category}</span></div>
                <h3>${sweet.name}</h3>
                <p>${sweet.description}</p>
                <div class="price">R$ ${parseFloat(sweet.price).toFixed(2).replace('.', ',')}</div>
                <button onclick="window.catalogController.addToCart('${sweet.id}')" class="btn-primary">
                    <i class="fa-solid fa-cart-plus"></i> Adicionar
                </button>
            `;
            
            this.catalogContainer.appendChild(card);
        });
    }

    addToCart(id) {
        const sweet = window.sweetService.getAll().find(s => s.id === id);
        if (sweet) {
            window.cartService.addItem(sweet);
            if (window.cartController) window.cartController.updateUI();
            this.showToast(`"${sweet.name}" adicionado à sacola!`);
        }
    }

    showToast(message) {
        let container = document.getElementById('toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            document.body.appendChild(container);
        }
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<i class="fa-solid fa-check-circle"></i> ${message}`;
        container.appendChild(toast);
        setTimeout(() => {
            toast.classList.add('removing');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
}

window.catalogController = new CatalogController();