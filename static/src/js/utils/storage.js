

export const storage = {
    getProducts() {
        const data = localStorage.getItem('products');
        return data ? JSON.parse(data) : [];
    },

    saveProducts(products) {
        localStorage.setItem('products', JSON.stringify(products));
    }
};

export const OfflineSale = {
    saveOfflineSale(sale){
        localStorage.setItem('offline-sale', JSON.stringify(sale));
    },
    getOfflineSales () {
        const data = localStorage.getItem('offline-sale');
        return data ? JSON.parse(data) : [];
    },
    clearOfflineSales () {
        localStorage.removeItem('offline-sale');
    }
    


}


// report templates
export const reportTemplates = {
    expense: {
        title: "Expense Report",
        fields:[
            {id:"category", label:"Expense Category", type:"select", options: ["Utilities", "Maintenance", "shop Supplies","Staff Welfare","Inventory","Transport", "Other"], placeholder:"Select category"},
            {id:"amount",label:"Amount",type:"number",placeholder:"Enter amount"},
            {id:"description",label:"Description",type:"textarea",placeholder:"Enter description"}
        ]
    },
        stock: {
        title: "Stock Adjustment",
        fields: [
            {
                id: "product",
                label: "Product",
                type: "text"
            },
            {
                id: "quantity",
                label: "Quantity",
                type: "number"
            },
            {
                id: "reason",
                label: "Reason",
                type: "textarea"
            }
        ]
    }
}


