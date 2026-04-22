// import searchView from "../views/searchView.js";
// import * as model from "../salesModel.js"
// import productsView from "../views/productsView.js";
// import cartview from "../views/cartview.js";
// import totalView from "../views/totalView.js";
// import { initDB } from "../utils/db.js";

// let searchTimer;
// const controlSearchResults = function(){
//     try{
//     const query = searchView.getQuery();
//     if(!query) return productsView.renderMessage()
//     console.log(query);
//     model.loadSearchProducts(query)
//     productsView.render(model.state.search.results)
//     }
//     catch(err){
//         productsView.renderError(err)
//     }
// }

// const controlLoadProducts = async function(){
//     try {
//         await model.loadProducts()
//     } catch (err) {
//         productsView.renderError(err)
//     }
// }


// const controlSearchDebounced = function(){
//     clearTimeout(searchTimer)
//     productsView.renderSpinner()
//     searchTimer = setTimeout(()=>{
//         controlSearchResults();
//     },500)
// }

// const controlAddtoCart = function(barcode){
//     model.addTocart(barcode)
//     cartview.render(model.state.cart)
//     totalView.render(model.state.Transaction)
// }

// const controlUpdateCart = function (type, id) {
//     if (type === 'add') model.increaseQty(id);
//     if (type === 'sub') model.decreaseQty(id);
//     if (type === 'del') model.removeItem(id);

//     cartview.render(model.state.cart)
//     totalView.render(model.state.Transaction)
// };

// const controlCheckOut = function(){
//     // categoriesView.render(model.loadCategories())
//     totalView.render(model.state.Transaction)
// }

// const controlAmountReceived = function(value){
//     const received = +value

//     model.transaction(received)
//     const total = model.state.Transaction.total
//     let balance =  received - total
//     totalView.updateBalance({balance, isEnough: balance >=0})

    
    
// }
// const controlActionBtn = function(action){
//     if(action === 'hold'){
//         model.holdTransaction()
//     }
//     if(action === 'cancel'){
//         model.cancelTransaction()
//     }
//     if(action.startsWith('checkout')){
//         model.checkoutTransaction()
//     }
//     cartview.render(model.state.cart)
//     totalView.render(model.state.Transaction)
//     searchView.clearInput()
//     productsView.render(model.state.search.products)
// }

// const init = async function(){
//     await initDB();
//     searchView.addHandlerSearch(controlSearchDebounced)
//     productsView.addHandlerLoad(controlLoadProducts)
//     productsView.addHandlerClick(controlAddtoCart)

//     cartview.addHandlerUpdateQty(controlUpdateCart)
//     totalView.addHandlerRender(controlCheckOut)
//     totalView.addHandlerChangeInput(controlAmountReceived)
//     totalView.addHandlerActionBtn(controlActionBtn)
    
// }

// await init()
// console.log(initDB);


// ─── Sales Controller ─────────────────────────────────────────────────────────
// MVC Controller layer — wires Views to Model.
// No business logic here; no direct DOM manipulation.
// ─────────────────────────────────────────────────────────────────────────────

import searchView    from '../views/searchView.js';
import productsView  from '../views/productsView.js';
import cartview      from '../views/cartview.js';
import totalView     from '../views/totalView.js';
import * as model    from '../salesModel.js';
import { initDB }    from '../utils/db.js';
import recieptView from '../views/recieptView.js';

// ── Search ────────────────────────────────────────────────────────────────────
console.log('JS LOADED');
let searchTimer;

// Run the actual search and hand results to the view
const controlSearchResults = function () {
    try {
        const query = searchView.getQuery();

        if (!query) {
            productsView.renderMessage('Type a product name or scan a barcode');
            return;
        }

        model.loadSearchProducts(query);
        productsView.render(model.state.search.results);

    } catch (err) {
        productsView.renderError(err.message);
    }
};

// Debounced wrapper — waits 500 ms after the last keystroke
const controlSearchDebounced = function () {
    clearTimeout(searchTimer);
    productsView.renderSpinner();

    searchTimer = setTimeout(() => {
        controlSearchResults();
    }, 500);
};

// ── Product Loading ───────────────────────────────────────────────────────────

const controlLoadProducts = async function () {
    try {
        console.log('CONTROL RUNNING');
        // productsView.renderSpinner();
            await model.loadProducts();

        // Show all products on initial load so the shelf isn't empty
    } catch (err) {
        productsView.renderError(err.message);
    }
};
// const controlLoadProducts = async function(){
//     try {
//         await model.loadProducts()
//     } catch (err) {
//         productsView.renderError(err)
//     }
// }

// ── Cart ──────────────────────────────────────────────────────────────────────

const controlAddtoCart = function (barcode,qty) {
    try {
        
        const product = model.state.products.find(p=> p.barcode === barcode)
        if (!product) throw new Error('Product not found');

        if (product.stock <= 0) {
            return cartview.renderErrorAlert(`Sorry, ${product.name} is out of stock!`);
        }

        if (qty > product.stock) {
            return cartview.renderErrorAlert(`Only ${product.stock} ${product.name} left in stock!`);
        }
        model.addTocart(barcode,qty);
        cartview.render(model.state.cart);
        productsView.updateProduct(product)
        totalView.render(model.state.Transaction);
    } catch (err) {
        productsView.renderError(err.message);
    }
};

const controlUpdateCart = function (type, id) {
    try {
        const product = model.state.products.find(p => p.id == id);
        if (!product) return;

        // Prevent increasing beyond stock
        if (type === 'add' && product.stock < 0) {
            return cartview.renderErrorAlert(`Sorry, ${product.name} is out of stock!`);
        }
        if (type === 'add') model.increaseQty(id);
        if (type === 'sub') model.decreaseQty(id);
        if (type === 'del') model.removeItem(id);

        
        cartview.render(model.state.cart);
        totalView.render(model.state.Transaction);

        productsView.updateProduct(product);
        if (product){
            if(product.stock <= 0){
                cartview.renderErrorAlert(`Sorry, ${product.name} is out of stock!`)
            }
            productsView.updateProduct(product)
            
        }

    } catch (err) {
        console.warn('Cart update error:', err.message);
    }
};


// ── Transaction ───────────────────────────────────────────────────────────────

const controlCheckOut = function () {
    totalView.render(model.state.Transaction);
};

const controlAmountReceived = function (value) {
    model.transaction(value);

    const { total, received } = model.state.Transaction;
    const balance = received - total;

    totalView.updateBalance({ balance, isEnough: balance >= 0 });
};

// Handles hold / cancel / checkout action buttons
const controlActionBtn = async function (action) {
    try {
        if (action === 'hold') {
            model.holdTransaction();
        }

        if (action === 'cancel') {
            model.cancelTransaction();
        }

        if (action.startsWith('checkout')) {
            
            totalView.renderSpinner?.();
            const transaction = model.prepareTransaction();
            recieptView.render(transaction);
            recieptView.open();
            
        }

        // Re-render the whole UI to its post-action state
        // FIX: use state.search.results, not state.search.products
        cartview.render(model.state.cart);
        totalView.render(model.state.Transaction);
        searchView.clearInput();
        productsView.render(model.state.search.results);

    } catch (err) {
        console.error('Action button error:', err.message);
        totalView.renderErrorAlert(err)
        totalView.render(model.state.Transaction);
    }
};

// ── printFeature ──────────────────────────────────────────────────────────────
const controlPrint = function(){
    recieptView.printReceipt(model.prepareTransaction())
    recieptView.close()
}

const controlSaveAndPrint = async function(){
    try{
        const transaction = model.prepareTransaction()
        await model.checkoutTransaction(transaction)

        cartview.renderSuccessAlert('Transaction saved!')
        cartview.render(model.state.cart);
        totalView.render(model.state.Transaction)
        recieptView.printReceipt(transaction)
        recieptView.close()
        
    }
    catch(err){
        console.error('save & print Failed', err)
    }
}

// ── Offline Sync ──────────────────────────────────────────────────────────────

// When the browser comes back online, automatically flush any queued sales
const controlOnlineSync = async function () {
    try {
        await model.syncOfflineSales();
    } catch {
        // Sync failed — will retry on next reconnect
    }
};

// ── Init ──────────────────────────────────────────────────────────────────────

const init =  function () {

    // 2. Bind all view event handlers
    searchView.addHandlerSearch(controlSearchDebounced);

    productsView.addHandlerLoad(controlLoadProducts);
    productsView.addHandlerClick(controlAddtoCart);

    cartview.addHandlerUpdateQty(controlUpdateCart);

    totalView.addHandlerRender(controlCheckOut);
    totalView.addHandlerChangeInput(controlAmountReceived);
    totalView.addHandlerActionBtn(controlActionBtn);

    // 3. Listen for network recovery so offline sales are synced automatically
    window.addEventListener('online', controlOnlineSync);

    // 4. If already online at startup, try to flush any previously queued sales
    if (navigator.onLine) controlOnlineSync();
    recieptView.addHandlerPrint(controlPrint);
    recieptView.addHandlerSaveAndPrint(controlSaveAndPrint);
    recieptView.addHandlerClose();

};

// Top-level await is valid in ES modules
init();
lucide.createIcons();