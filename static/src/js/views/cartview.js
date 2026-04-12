import View from "./View.js";

class CartView extends View{
    _parentElement = document.querySelector('.tableBody')
    _message = 'item added to cart'
    _errorMessage = 'item removed'

    _generateMarkup(){
        return this._data.map(item => this._Markup(item))
        .join('');
    }

    addHandlerUpdateQty(handler) {
    this._parentElement.addEventListener('click', e => {
        const btn = e.target.closest('.btn--update-cart');
        if (!btn) return;
        console.log(btn);
        const item = btn.closest('.cartItem');
        if (!item) return;

        const { id } = item.dataset;
        const { updateCart } = btn.dataset;

        if (!updateCart || !id) return;

        handler(updateCart, id);
    });
}


    _Markup(product) {
    return `
    <tr class="cartItem relative" data-id="${product.id}">
        <td>${product.name}</td>
        <td>${product.price}</td>
        <td>
            <div class="flex items-center gap-2">
                <button class="button add negative btn--update-cart" data-update-cart="sub">
                <div class="button-outer">
                    <div class="button-inner">
                    <i data-lucide="minus" class="w-4 h-4"></i>
                    </div>
                </div>
                </button>
                <span class="w-6 text-center">${product.qty}</span>

                <button class="button add positive btn--update-cart" data-update-cart="add">
                <div class="button-outer">
                    <div class="button-inner">
                    <i data-lucide="plus" class="w-4 h-4"></i>
                    </div>
                </div>
                </button>
            </div>
        </td>
        <td>${product.total}</td>

        <td class="delete absolute -right-4 animate-fadeInLeft delay-100 hidden btn--update-cart" data-update-cart="del">❌</td>
    </tr>
    `;
}

    printReceipt(transaction) {
        console.log(transaction);
        const receiptHTML = `
        <html>
        <head>
            <title>Receipt</title>
            <style>
                body { font-family: monospace; }
                .center { text-align: center; }
            </style>
        </head>
        <body>
            <div class="center">
                <h3>My Store</h3>
                <p>${new Date().toLocaleString()}</p>
            </div>

            <hr/>

            ${transaction.items.map(item => `
                <p>${item.name} x${item.qty} - ₦${item.price}</p>
            `).join('')}

            <hr/>

            <p>Total: ₦${transaction.total}</p>
            <p>Received: ₦${transaction.received}</p>
            <p>Change: 100</p>

            <script>
                window.onload = function() {
                    window.print();
                    window.close();
                }
            </script>
        </body>
        </html>
    `;

    const win = window.open('', '', 'width=300,height=600');
    win.document.write(receiptHTML);
    win.document.close();
};

}



export default new CartView()