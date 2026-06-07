class SweetModel {
    constructor(id, name, description, price, image, category) {
        this.id = id || Date.now().toString();
        this.name = name;
        this.description = description;
        this.price = parseFloat(price);
        this.image = image;
        this.category = category;
    }
}
