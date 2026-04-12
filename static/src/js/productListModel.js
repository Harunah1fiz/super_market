export const state = {
    search: {
        query: '',
        products: [],
    },
    product: [],
    categories: [],
    status: ""
}

const createSimpleProduct = function(data){
    const product = data
    return {
        name : product.name,
        category: product.category,
        imageUrl: product.product_image,
        status: product.status,
        stock: product.quantity,
        price: product.price,
        lowStock: product.low_stock
    }
}
export async function getProduct(id){
    try{
    const res = await fetch(`/product/products/${id}/quick-view`)
    const data = await res.json()
    console.log(data);
    state.product = createSimpleProduct(data)

    }
    catch(error){

    }

    
}