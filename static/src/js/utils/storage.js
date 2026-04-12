export const storage = {
    getProducts() {
        const data = localStorage.getItem('products');
        return data ? JSON.parse(data) : [];
    },

    saveProducts(products) {
        localStorage.setItem('products', JSON.stringify(products));
    }
};