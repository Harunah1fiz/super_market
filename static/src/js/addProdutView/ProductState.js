class ProductView {
    _parentElement = document.querySelector('.tab-menu');
    _tabsContent = document.querySelectorAll('.panel__content');
    _tabs = document.querySelectorAll('.tab-link');
    _expiration = this._parentElement.querySelector('#date')
    addHandlerTab() {
        this._parentElement.addEventListener('click', e => {
            const clicked = e.target.closest('.tab-link');
            if (!clicked) return;

            // Activate tab
            this._tabs.forEach(t => t.classList.remove('active'));
            clicked.classList.add('active');

            // Activate panel
            this._tabsContent.forEach(c =>
                c.classList.remove('panel--active')
            );

            document
                .querySelector(`.panel-${clicked.dataset.tab}`)
                .classList.add('panel--active');
        });
    }

addHandlerExpiredCheck() {
    const checkbox = this._parentElement.querySelector('#expired');

    checkbox.addEventListener('change', () => {
        this._expiration.classList.toggle('hidden', !checkbox.checked);
    });
}

}

export default new ProductView();
