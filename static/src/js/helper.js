
export const Products = [
    { id: 1, name: "Rice 25kg", price: 12000, barcode: "1234567890123", stock: 10, category: "Grains" , img:"product-23.png"},
    { id: 2, name: "Vegetable Oil 1L", price: 3000, barcode: "2345678901234", stock: 5, category: "Cooking Oil",img:"product-24.png"},
    { id: 3, name: "Tomatoes 1kg", price: 500, barcode: "3456789012345", stock: 15, category: "Vegetables", img:"product-25.png"},
    { id: 4, name: "Garri 5kg", price: 2500, barcode: "4567890123456", stock: 20, category: "Grains", img:"product-26.png" },
    { id: 5, name: "Sugar 5kg", price: 4000, barcode: "5678901234567", stock: 12, category: "Sweeteners" },
    { id: 6, name: "Maggi Cubes 12pcs", price: 800, barcode: "6789012345678", stock: 50, category: "Spices" },
    { id: 7, name: "Bread 1 loaf", price: 400, barcode: "7890123456789", stock: 25, category: "Bakery" },
    { id: 8, name: "Eggs 12pcs", price: 1500, barcode: "8901234567890", stock: 30, category: "Dairy" },
    { id: 9, name: "Milk 1L", price: 1200, barcode: "9012345678901", stock: 20, category: "Dairy" },
    { id: 10, name: "Salt 1kg", price: 600, barcode: "0123456789012", stock: 40, category: "Spices" },
    { id: 11, name: "Indomie 5 packs", price: 2000, barcode: "1123456789012", stock: 35, category: "Instant Noodles" },
    { id: 12, name: "Coke 1.5L", price: 700, barcode: "1223456789012", stock: 50, category: "Beverages" },
    { id: 13, name: "Pepsi 1.5L", price: 700, barcode: "1323456789012", stock: 50, category: "Beverages" },
    { id: 14, name: "Beans 5kg", price: 8000, barcode: "1423456789012", stock: 18, category: "Grains" },
    { id: 15, name: "Tomato Paste 500g", price: 1200, barcode: "1523456789012", stock: 22, category: "Canned Goods" },
    { id: 16, name: "Tea Leaves 250g", price: 900, barcode: "1623456789012", stock: 30, category: "Beverages" },
    { id: 17, name: "Butter 200g", price: 1000, barcode: "1723456789012", stock: 25, category: "Dairy" },
    { id: 18, name: "Yam 1 tuber", price: 1500, barcode: "1823456789012", stock: 40, category: "Vegetables" },
    { id: 19, name: "Chicken 1kg", price: 2500, barcode: "1923456789012", stock: 15, category: "Meat" },
    { id: 20, name: "Frozen Fish 1kg", price: 3500, barcode: "2023456789012", stock: 10, category: "Meat" }
];
export const getCSRFToken = function() {
    return document.cookie
        .split('; ')
        .find(row => row.startsWith('csrftoken'))
        ?.split('=')[1];
}

export const formatCurrency = function (value) {
    return new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN',
        minimumFractionDigits: 2
    }).format(value);
};
export const formatCurrencysm = function (value) {
    return new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN',
        minimumFractionDigits: 0
    }).format(value);
};

