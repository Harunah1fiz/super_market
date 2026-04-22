class ProductSearchView{
    _parentElement = document.querySelector('.search__container')

    getQuery(){
        
        const query = this._parentElement.querySelector('.search__field').value;
        
        return query;
    }

    addHandlerSearch(handler){
        this._parentElement.addEventListener('input', (e)=>{
            e.preventDefault()
            

            handler();
        })
    }
    
}

export default new ProductSearchView()