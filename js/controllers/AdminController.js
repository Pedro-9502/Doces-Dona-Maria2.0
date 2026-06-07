class AdminController {
    constructor() {
        this.form = document.getElementById('sweet-form');
        this.tableBody = document.querySelector('#sweets-table tbody');
        this.inputId = document.getElementById('sweet-id');
        this.inputName = document.getElementById('name');
        this.inputDesc = document.getElementById('description');
        this.inputPrice = document.getElementById('price');
        this.inputImage = document.getElementById('image');
        this.inputCat = document.getElementById('category');
        
        this.itemToDelete = null;

        this.bindEvents();
        this.renderTable();
    }

    bindEvents() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault(); 
            this.saveSweet();
        });
    }

    saveSweet() {
        const sweetData = {
            id: this.inputId.value,
            name: this.inputName.value,
            description: this.inputDesc.value,
            price: this.inputPrice.value,
            image: this.inputImage.value,
            category: this.inputCat.value
        };

        if (sweetData.id && sweetData.id !== "") {
            window.sweetService.update(sweetData);
            this.showToast("Doce atualizado com sucesso!");
        } else {
            window.sweetService.save(sweetData);
            this.showToast("Novo doce cadastrado com sucesso!");
        }

        this.form.reset();
        this.inputId.value = '';
        this.renderTable();
    }

    editSweet(id) {
        const sweets = window.sweetService.getAll();
        const sweet = sweets.find(s => s.id === id);
        
        if (sweet) {
            this.inputId.value = sweet.id;
            this.inputName.value = sweet.name;
            this.inputDesc.value = sweet.description;
            this.inputPrice.value = sweet.price;
            this.inputImage.value = sweet.image;
            this.inputCat.value = sweet.category;
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    // Abre o modal de confirmação no lugar do alert nativo
    requestDelete(id) {
        this.itemToDelete = id;
        document.getElementById('confirm-modal').classList.add('active');
    }

    confirmDelete() {
        if (this.itemToDelete) {
            window.sweetService.delete(this.itemToDelete);
            this.itemToDelete = null;
            document.getElementById('confirm-modal').classList.remove('active');
            this.renderTable();
            this.showToast("Doce removido do catálogo!");
        }
    }

    cancelDelete() {
        this.itemToDelete = null;
        document.getElementById('confirm-modal').classList.remove('active');
    }

    renderTable() {
        const sweets = window.sweetService.getAll();
        if (!this.tableBody) return;
        this.tableBody.innerHTML = '';

        sweets.forEach(sweet => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td data-label="Foto"><img src="${sweet.image}" alt="${sweet.name}"></td>
                <td data-label="Produto" style="font-weight: 500;">${sweet.name}</td>
                <td data-label="Categoria"><span class="category-tag" style="font-size:0.6rem;">${sweet.category}</span></td>
                <td data-label="Valor" style="font-weight: 600; color: var(--accent);">R$ ${parseFloat(sweet.price).toFixed(2).replace('.', ',')}</td>
                <td data-label="Ações">
                    <div class="action-btns">
                        <button onclick="window.adminController.editSweet('${sweet.id}')" class="btn-icon edit" title="Editar">
                            <i class="fa-solid fa-pen"></i>
                        </button>
                        <button onclick="window.adminController.requestDelete('${sweet.id}')" class="btn-icon delete" title="Excluir">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </td>
            `;
            this.tableBody.appendChild(tr);
        });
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
window.adminController = new AdminController();