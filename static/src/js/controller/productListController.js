import suggestionView from "../addProdutView/suggestionView.js"
import * as model from "../productListModel.js"
import product_listView from "../views/productListView/product_listView.js"
import searchView from "../views/searchView.js"



const  ControlSimpleProduct =async function(id){
    product_listView.renderSpinner()
    try{
    await model.getProduct(id)
    const product = model.state.product
    product_listView.render(product)
    }
    catch(error)
    {

    }

}


function init(){
    product_listView.addHandlerMoreDetail(ControlSimpleProduct)
}
init()