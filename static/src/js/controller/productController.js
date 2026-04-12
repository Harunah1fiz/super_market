import InventorySettingView from "../addProdutView/InventorySettingView.js"
import productImageView from "../addProdutView/productImageView.js";
import ProductState from "../addProdutView/ProductState.js"
import * as model from '../ProductInvmodel.js'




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


const controlExpiration = function(){

}



const init = function(){
    ProductState.addHandlerTab()
    ProductState.addHandlerExpiredCheck()
    InventorySettingView.addHandlerInputChange(controlBussinessProjection)
    InventorySettingView.addHandlerPackToggle(packController);
    productImageView.addHandlerUploadImage(uploadProductImage);
    productImageView.addHandlerRemoveImage(removeProductImage)

}
init()