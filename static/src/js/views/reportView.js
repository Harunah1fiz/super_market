class ReportView{
    _data;

    _currentDate = new Date();

    _parentElement = document.querySelector(".report-view");

    _dateBtn = document.getElementById("report-date-btn");
    _dropdown = document.getElementById("report-dropdown");
    _pickDateBtn = document.getElementById("pick-date-btn");
    _dateModal = document.getElementById("date-modal");
    _cancelDate = document.getElementById("cancel-date");
    _reportDateText = document.getElementById("report-date-text");
    _dateInput = document.getElementById("report-date-input");
    _applyDate = document.getElementById("apply-date");


    setCurrentDate(date){

    this._currentDate = date;

    }

    getCurrentDate(){

        return this._currentDate;

    }
    setReportTitle(title){

        this._reportDateText.textContent = title;

    }

    addHandlerDropdown(handler){

    this._dateBtn.addEventListener("click",(e)=>{

        e.stopPropagation();

        this._dropdown.classList.toggle("hidden");

    });

    document.addEventListener("click",(e)=>{
        
        this._dropdown.classList.add("hidden");

    });

    this._dropdown.addEventListener("click",(e)=>{

        const option = e.target.closest(".dropdown-option");

        if(!option) return;

        this._dropdown.classList.add("hidden");

        handler(option.dataset.type,option.textContent);

    });

}

// pick date
addHandlerPickDate(handler){

    this._pickDateBtn.addEventListener("click",(e)=>{

        // this._dropdown.classList.add("hidden");
        e.stopPropagation();
        this._dateModal.classList.remove("hidden");
        this._dateModal.classList.add("flex");

    });

    this._cancelDate.addEventListener("click",()=>{

        this._dateModal.classList.remove("flex");
        this._dateModal.classList.add("hidden");

    });

    this._applyDate.addEventListener("click",()=>{

        if(this._dateInput.value==="") return;

        handler(this._dateInput.value,`Daily Report for ${this._dateInput.value}`);

        this._dateModal.classList.remove("flex");
        this._dateModal.classList.add("hidden");

    });

}
    addHandlerChevronNav(handler) {
        this._parentElement.querySelectorAll('.chevron').forEach(btn => {
            btn.addEventListener('click', e => {
                e.preventDefault();
                const direction = btn.dataset.direction;
                handler(direction);
            });
        });
    }
    
    addHandlerLoadData(handler){
        window.addEventListener('DOMContentLoaded', handler);

    }

    renderReportCards(data) {
        // Example: update card elements by ID or class
        document.querySelector('#total-sales').textContent = data.total_sales.toFixed(2);
        document.querySelector('#gross-income').textContent = data.gross_income.toFixed(2);
        document.querySelector('#net-profit').textContent = data.net_profit.toFixed(2);
        document.querySelector('#num-transactions').textContent = data.num_transactions;
        document.querySelector('#items-sold').textContent = data.items_sold;
        // Payment breakdown rendering can be added here
    }

    renderReportsList(reports) {
        const list = this._parentElement.querySelector('.reports-list');
        list.innerHTML = '';
        reports.forEach(r => {
            const li = document.createElement('li');
            li.innerHTML = `<div class="report-entry">
                <h4>${r.title}</h4>
                <p>${r.description}</p>
                <span>${r.author} | ${new Date(r.timestamp).toLocaleTimeString()}</span>
                <button class="edit-report" data-id="${r.id}">Edit</button>
                <button class="delete-report" data-id="${r.id}">Delete</button>
            </div>`;
            list.appendChild(li);
        });
    }

    // addHandlerAddReport(handler) {
    //     this._parentElement.querySelector('.add-report-btn').addEventListener('click', handler);
    // }

    addHandlerEditDeleteReport(editHandler, deleteHandler) {
        this._parentElement.addEventListener('click', e => {
            if (e.target.classList.contains('edit-report')) {
                editHandler(e.target.dataset.id);
            }
            if (e.target.classList.contains('delete-report')) {
                deleteHandler(e.target.dataset.id);
            }
        });
    }
}

export default new ReportView();