// import { Products } from "./helper.js"
// import { getProducts, saveProducts } from "./utils/db.js";
// import totalView from "./views/totalView.js";
// export const state = {
//     products:[],
//     cart: [],
//     search: {
//         query: '',
//         results: [],
//     },
//     categories: ['all'],
//     Transaction: {
//         total: 0,
//         received: 0,
//     },
// }
// const CreateProductObject = function(data){
//     const product = data
//     return {
//         id: product.id,
//         barcode: product.barcode,
//         name: product.name,
//         imageUrl: product.image,
//         caseCount: product.caseCount,
//         casePrice: product.casePrice,
//         price: product.price,
//         packSize: product.packSize,
//         isPack: product.isPack

//     }
// }
// let fuse;
// export const loadProducts = async function(){
//     try{
//         const res = await fetch(`/product/api/products/active`)
//         const data = await res.json()

//         state.products = CreateProductObject(data);

//         // indexdb Product
//         saveProducts(data)
//         fuse = new Fuse(state.products, {
//             keys: [
//                 { name: "name", weight: 0.7 },
//                 { name: "barcode", weight: 0.3 }
//             ],
//             threshold: 0.25
//         });
//         barcodeMap.clear();
//         state.products.forEach(product => {
//             barcodeMap.set(product.barcode, product);
//         });
//         localStorage.setItem(
//             'products',
//             JSON.stringify(data)
//         )
        
//     }catch(err){
//         const cached = localStorage.getItem('products')
//         state.products = await getProducts();
//         if(cached){
//             state.products = JSON.parse(cached)
//             fuse = new Fuse(state.products, {
//                 keys: ["name", "barcode"],
//                 threshold: 0.3
//             });

//         }else{
            
//             console.error('No product available offline')
//             throw err
//         }

//     }
// }

// export const cancelTransaction = function(){
//     // Placeholder for canceling a transaction
//     console.log('Transaction canceled');
//     // After canceling, clear the cart and reset transaction

//     state.search.products.forEach(product => {
//         const cartItem = state.cart.find(item => item.id === product.id);
//         if (cartItem) {
//             product.stock += cartItem.qty;
//         }
//     });
//     state.cart = []
//     state.Transaction = {
//         total: 0,
//         received: 0,
//     }

    
    
// }
// export const holdTransaction = function(){
//     // Placeholder for holding a transaction
//     console.log('Transaction held:', state.cart, state.Transaction);

// }
// export const checkoutTransaction = function(){
//     // Placeholder for checking out a transaction
//     console.log('Transaction checked out:', state.cart, state.Transaction);
//     // After checkout, clear the cart and reset transaction
//     state.cart = []
//     state.Transaction = {
//         total: 0,
//         received: 0,
//     }

// }

// export const loadSearchProducts = function(query){
//     try{
        
//         state.search.query = query;
        
//         const barcodeProduct = barcodeMap.get(query)

//         if(barcodeProduct){
//             state.search.results = [barcodeProduct]
//             return
//         }
//         const results = fuse.search(query) || []
        
//         state.search.results = results.map(result => result.item)
//         .slice(0,10)
//         console.log(results);
//         if(state.search.results.length === 0){
//             throw new Error('item not found')
//         }
//     }
//     catch(err){
//         const cached = localStorage.getItem('products')

//         if(cached){
//             state.products = JSON.parse(cached)


//         }else{
            
//             console.error('No product available offline')
//             throw err
//         }
//     }
// }


// export const loadCategories = function(){
//     try{
//         const categories = ['All',
//             ...new Set(Products.map(item => item.category))
//         ]
//         return categories
//     }
//     catch{
//         console.error(err);
//     }
// }

// export const addTocart = function(barcode){
//     try{
//         const {results} = state.search
//         const product = results.find(item=> item.barcode == barcode)

//         if (product.stock === 0) return;

//         const existingItem = state.cart.find(item => item.barcode === barcode)
        
//         if(existingItem){
//             existingItem.qty++;
//             existingItem.total = existingItem.price * existingItem.qty
//         }
//         else{
//             state.cart.unshift({
//                 id: product.id,
//                 barcode: product.barcode,
//                 name: product.name,
//                 price: product.price,
//                 qty: 1,
//                 total: product.price
//             })
//         }
        
//         product.stock--

//         calcCartTotal();


//     }
//     catch(err){

//     }
// }

// export const increaseQty = function(id){

//     const item = state.cart.find(product => product.id == id)
//     if(!item) return

//     const product = state.search.products.find(
//         p => p.id === item.id
//     );

//     if(product.stock === 0)  throw new Error('item is out of stock')
    
//     item.qty++
//     item.total = item.price * item.qty

//     product.stock--

//     calcCartTotal()
// }
// export const decreaseQty = function(id){
//     const item = state.cart.find(product => product.id == id)
//     if(!item) return

//     const product = state.search.products.find(
//         p => p.id === item.id
//     )

//     product.stock++
//     if(item.qty === 1) {
//         state.cart = state.cart.filter(p => p.id !== id)
//     }
//     else{
//         item.qty--;
//         item.total = item.price * item.qty;
//     }

//     calcCartTotal();

// }


// export const removeItem = function(id){
//     const index = state.cart.findIndex(item => item.id == id)
    
//     const product = state.search.products.find(
//         p=> p.id === id
//     )

//     if(product){
//         product.stock += state.cart[index].qty
//     }

//     state.cart.splice(
//         index,1
//     )
//     console.log(state.cart);
//     calcCartTotal()
// }
// export const transaction = function(input){
//     state.Transaction.received = input


// }
// // helper
// const calcCartTotal = function () {
//     state.Transaction.total = state.cart.reduce(
//         (sum, item) => sum + item.price * item.qty,
//         0
//     );
// };

// ─── Sales Model ──────────────────────────────────────────────────────────────
// MVC Model layer — holds all application state and business logic.
// No DOM access here. All functions are pure data operations.
// ─────────────────────────────────────────────────────────────────────────────

import { getCSRFToken } from './helper.js';
import {
    saveProducts,
    getProducts,
    saveOfflineSale,
    getOfflineSales,
    clearOfflineSales,
} from './utils/db.js';
import { storage } from './utils/storage.js';

// ── Application State ─────────────────────────────────────────────────────────
export const state = {
    products: [],           // full product catalogue
    cart: [],               // items currently in the basket
    search: {
        query: '',
        results: [],        // products shown in the search panel
    },
    Transaction: {
        total: 0,
        received: 0,
        method: 'cash',
    },
};

// ── Internal helpers (not exported) ──────────────────────────────────────────

let fuse;

// Fast barcode → product lookup
const barcodeMap = new Map();

// Map a single raw API object to the shape the UI expects
const createProductObject = function (product) {
    return {
        id:        product.id,
        slug:      product.slug,
        barcode:   product.barcode,
        name:      product.name,
        image:     product.image,        // API field is "image"
        caseCount: product.caseCount,
        casePrice: product.casePrice,
        price:     product.price,
        packSize:  product.packSize,
        isPack:    product.isPack,
        // stock is not provided by the API — default to a high number
        // so stock checks don't block sales; adjust when your API includes it
        stock:     product.stock ?? 9999,
    };
};

// Re-calculate the basket total and update state
const calcCartTotal = function () {
    state.Transaction.total = state.cart.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
    );
};

// Initialise Fuse + barcodeMap from whatever is in state.products
const buildSearchIndex = function () {
    fuse = new Fuse(state.products, {
        keys: [
            { name: 'name',    weight: 0.7 },
            { name: 'barcode', weight: 0.3 },
        ],
        threshold: 0.25,
    });

    barcodeMap.clear();
    state.products.forEach(product => {
        barcodeMap.set(String(product.barcode), product);
    });
};

// ── Products ──────────────────────────────────────────────────────────────────

// Fetch products from the server; fall back to IndexedDB → localStorage offline
// export const loadProducts = async function () {
//     try {
//         const res = await fetch('/product/api/products/active');
//         console.log(res);
//         if (!res.ok) throw new Error(`Server responded ${res.status}`);

//         const data = await res.json();
        
        
//         // FIX: map over the array, not a single object
//         state.products = data.map(createProductObject);

//         // Persist to IndexedDB for offline use (fire-and-forget is fine here;
//         // errors are non-critical and logged)
//         // saveProducts(data).catch(err =>
//         //     console.warn('IndexedDB save failed:', err)
//         // );
//         const existing = await getProducts();
//         if(existing.length === 0){
//             saveProducts(data).catch(err =>
//             console.warn('IndexedDB save failed:', err)
//         );
//         }
        
//         // Also keep localStorage as a secondary cache
//         localStorage.setItem('products', JSON.stringify(data));

//         buildSearchIndex();

//     } catch (err) {
//         console.warn('Network unavailable, loading offline cache…', err.message);

//         // Primary offline source: IndexedDB
//         try {
//             const cached = await getProducts();

//             if (cached.length > 0) {
//                 state.products = cached;
//                 buildSearchIndex();
//                 return;
//             }
//         } catch (dbErr) {
//             console.warn('IndexedDB read failed:', dbErr.message);
//         }

//         // Secondary offline source: localStorage
//         const lsCache = localStorage.getItem('products');
//         if (lsCache) {
//             state.products = JSON.parse(lsCache).map(createProductObject);
//             buildSearchIndex();
//             return;
//         }

//         // Nothing available — surface the error to the controller
//         throw new Error('No products available offline. Please connect to the internet.');
//     }
// };
export const loadProducts = async function () {
    try {
        // 1. Load from IndexedDB FIRST
        const cached = storage.getProducts();
        console.log(cached);
        if (cached.length > 0) {
            state.products = cached.map(createProductObject);
            buildSearchIndex();

            // 2. Background sync (don’t await)
            syncProducts();

            return; // stop here — fast UI
        }

        // 3. No cache → fallback to network
        await syncProducts();
        console.log(state.products);

    } catch (err) {
        console.error('Failed to load products:', err.message);

        // fallback to localStorage
        const lsCache = storage.getProducts();
        if (lsCache) {
            state.products = lsCache.map(createProductObject);
            buildSearchIndex();
            return;
        }

        throw new Error('No products available.');
    }
};

export const syncProducts = async function(){
    try{
        const res = await fetch('/product/api/products/active');

        if(!res.ok) throw new Error(`server responded ${res.status}`)

            const data = await res.json()

            const newProducts = data.map(createProductObject)
            
            if(isSameProducts(state.products, newProducts))return;

            //update state
            state.products = newProducts;
            buildSearchIndex();

            //update IndexedDb 
            storage.saveProducts(data)
        
        // localStorage.setItem('products', JSON.stringify(data))
        

    }catch(err){
        console.warn('Background sync failed:', err.message);
    }
}
// const isSameProducts = function (OldProducts, newProducts){
//     if(OldProducts.length !== newProducts.length) return false;

//     return OldProducts.every((oldProd, i)=>{
//         return oldProd.id === newProducts[i].id &&
//                 oldProd.price === newProducts[i].price &&
//                 oldProd.name === newProducts[i].name;
//     })
// }
const isSameProducts = function (oldProducts, newProducts) {
    if (oldProducts.length !== newProducts.length) return false;

    const oldMap = new Map(oldProducts.map(p => [p.id, p]));

    return newProducts.every(newProd => {
        const oldProd = oldMap.get(newProd.id);
        if (!oldProd) return false;

        return (
            oldProd.name === newProd.name &&
            oldProd.price === newProd.price &&
            oldProd.stock === newProd.stock &&
            oldProd.is_active === newProd.is_active
        );
    });
};

// ── Search ────────────────────────────────────────────────────────────────────

export const loadSearchProducts = function (query) {
    state.search.query = query;

    // Exact barcode match takes priority
    const barcodeHit = barcodeMap.get(String(query));

    if (barcodeHit) {
        state.search.results = [barcodeHit];
        return;
    }
    let results = []
    if (!fuse){
        console.log(state.products);
        const match = state.products.filter(product => product.name === query || product.barcode === query)
        results = match
    }
    else{
        results = fuse.search(query)
    }
    
    state.search.results = results.map(r => r.item)
    .slice(0, 10)
    .filter(product => product.stock > 0);

    if (state.search.results.length === 0) {
        throw new Error(`No products found for "${query}"`);
    }
};

// ── Cart Operations ───────────────────────────────────────────────────────────

export const addTocart = function (barcode,quantity) {
    // FIX: look up in search results
    const product = state.search.results.find(
        item => String(item.barcode) === String(barcode)
    );

    if (!product) throw new Error('Product not found');
    if (product.stock === 0) throw new Error('Item is out of stock');

    const existingItem = state.cart.find(
        item => String(item.barcode) === String(barcode)
    );
    let qty = Number(quantity)
    if (existingItem) {
        existingItem.qty+= qty;
        existingItem.total = existingItem.price * existingItem.qty;
    } else {
        state.cart.unshift({
            id:      product.id,
            barcode: product.barcode,
            name:    product.name,
            price:   +product.price,
            qty:     qty,
            total:   product.price * qty,
        });
        console.log(state.cart);
    }

    product.stock-= qty;
    calcCartTotal();
};

export const increaseQty = function (id) {
    const item = state.cart.find(p => p.id == id);
    if (!item) return;

    // FIX: use state.search.results, not state.search.products
    const product = state.search.results.find(p => p.id == id);
    if (!product) return;

    if (product.stock === 0) throw new Error('Item is out of stock');

    item.qty++;
    item.total = item.price * item.qty;
    product.stock--;

    calcCartTotal();
};

export const decreaseQty = function (id) {
    const item = state.cart.find(p => p.id == id);
    if (!item) return;

    // FIX: use state.search.results
    const product = state.search.results.find(p => p.id == id);
    if (product) product.stock++;

    if (item.qty === 1) {
        state.cart = state.cart.filter(p => p.id != id);
    } else {
        item.qty--;
        item.total = item.price * item.qty;
    }

    calcCartTotal();
};

export const removeItem = function (id) {
    const index = state.cart.findIndex(item => item.id == id);
    if (index === -1) return;

    // FIX: use state.search.results
    const product = state.search.results.find(p => p.id == id);
    if (product) product.stock += state.cart[index].qty;

    state.cart.splice(index, 1);
    calcCartTotal();
};

// ── Transaction ───────────────────────────────────────────────────────────────


export const holdTransaction = function () {
    // Placeholder — could be saved to sessionStorage or IndexedDB later
    console.log('Transaction held:', state.cart, state.Transaction);
};
export const transaction = function(input){
    state.Transaction.received = input


}
export const cancelTransaction = function () {
    // Restore stock for every item in the cart
    state.cart.forEach(cartItem => {
        // FIX: use state.search.results
        const product = state.search.results.find(p => p.id === cartItem.id);
        if (product) product.stock += cartItem.qty;
    });

    state.cart = [];
    state.Transaction = { total: 0, received: 0 };
};

// POST the completed sale to the server.
// If offline (or the server errors), queue the sale in IndexedDB instead.
// seperation of responsibility set transaction

export const prepareTransaction = function(){
        if (state.cart.length === 0) throw new Error('Cart is empty');
    const receiptDate = new Intl.DateTimeFormat('en-GB', {
        weekday: 'short',
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
        }).format(new Date());

    return  {
        items:    [...state.cart],
        total:    state.Transaction.total,
        received: state.Transaction.received,
        date:     receiptDate,
        method:   state.Transaction.method,

    };
    state.Transaction.sale = sale
    console.log(state.Transaction);
}
export const checkoutTransaction = async function (transaction) {
    try {
        console.log(JSON.stringify(transaction, null, 2));

        const res = await fetch('/sales/api/checkout', {
            method:  'POST',
            headers: { 'Content-Type': 'application/json'},
            body:    JSON.stringify(transaction),
        });

        if (!res.ok) throw new Error(`Server responded ${res.status}`);

        console.log('Sale posted successfully');

    } catch (err) {
        // Offline or server error — queue locally and sync later
        console.warn('Checkout failed, saving offline:', err.message);
        await saveOfflineSale(transaction);
    }

    // Reset regardless of online/offline outcome
    state.cart = [];
    state.Transaction = { total: 0, received: 0, method: 'cash' };
    return transaction;
};

// ── Offline Sync ──────────────────────────────────────────────────────────────

// Call this when the app regains connectivity to flush queued sales.
export const syncOfflineSales = async function () {
    const sales = await getOfflineSales();
    if (sales.length === 0) return;

    console.log(`Syncing ${sales.length} offline sale(s)…`);

    try {
        const res = await fetch('/sales/api/sync', {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify(sales),
        });

        if (!res.ok) throw new Error(`Sync failed with status ${res.status}`);

        await clearOfflineSales();
        console.log('Offline sales synced and cleared.');

    } catch (err) {
        console.error('Could not sync offline sales:', err.message);
        throw err;
    }
};



