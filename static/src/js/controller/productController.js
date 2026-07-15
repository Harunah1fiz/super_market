import InventorySettingView from "../addProdutView/InventorySettingView.js"
import productImageView from "../addProdutView/productImageView.js";
import ProductState from "../addProdutView/ProductState.js"
import suggestionView from "../addProdutView/suggestionView.js";
import * as model from '../ProductInvmodel.js'
import productSearchView from "../addProdutView/productSearchView.js";




let searchTimer;
const controlSearch = function(){
    try{
        const query = productSearchView.getQuery()
        console.log(query);
        if(!query){
            suggestionView.hide();
            return;
        }
        suggestionView.show();
        model.loadProductSuggestions(query);
        suggestionView.render(model.state.search.result);
        
    }catch(err){
        suggestionView.renderError(err.message);
    }
}
const controlSearchDebouncing = function(){
    
    clearTimeout(searchTimer)
    suggestionView.renderSpinner()
    searchTimer = setTimeout(()=>{
        controlSearch();
    },500)
}
document.addEventListener('click', e => {
    if (!e.target.closest('.search')) {
        suggestionView.hide();
    }
});

const isComplete = data =>
    Object.values(data).every(v=> Number.isFinite(v) && v >=0);
const controlBussinessProjection = function (data) {
    console.log(data);
    console.log(isComplete(data));
    console.log(model.calculateInventoryProjection(data));
    if (!isComplete(data)) return;
    const projection = model.calculateInventoryProjection(data);
    InventorySettingView.renderResult(projection);
};

window.addEventListener('DOMContentLoaded', function () {
    const data = InventorySettingView.getInputData();
    controlBussinessProjection(data);
});

const packController = function(isPack){
    model.setPackState(isPack);
}

const uploadProductImage = function(file){
    model.setProductImage(file);
    productImageView.render(model.state.productImage);
    
}
const removeProductImage = function(){
    model.removeProductImage();
    productImageView.resetImageHolder();
    // console.log(model.state.productImage);
}
const controlAddtoStock = async function(data){
    await model.addQuantity(data);
    ProductState._renderUpdateStock(model.state.productInfo);
    ProductState.renderSuccessAlert(model.state.message);
}


const controlExpiration = function(){

}



const init = function(){
    ProductState.addHandlerTab()
    ProductState.addHandlerExpiredCheck()
    InventorySettingView.addHandlerInputChange(controlBussinessProjection)
    InventorySettingView.runInitialCalculation(controlBussinessProjection);
    InventorySettingView.addHandlerPackToggle(packController);
    productImageView.addHandlerUploadImage(uploadProductImage);
    productImageView.addHandlerRemoveImage(removeProductImage)
    productSearchView.addHandlerSearch(controlSearchDebouncing)
    ProductState.addHandlerAddStock(controlAddtoStock);

}
init()