class SearchView{
    _parentElement = document.querySelector('.product__search_field')

    getQuery(){
        const query = this._parentElement.value;
        return query;
    }

    clearInput(){
        this._parentElement.value = '';
    }


    addHandlerSearch(handler){
        this._parentElement.addEventListener('input', function(e){
            e.preventDefault()
            handler()
            
        })
    }
}

export default new SearchView();