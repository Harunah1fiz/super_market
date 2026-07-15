class MakeReportView {
    _parentElement = document.querySelector(".report-options");
    _modal = document.getElementById('reportModal')
    _modalField = document.getElementById('modalFields')
    addHandlerReportModal(handler){
        this._parentElement.addEventListener("click",(e)=>{
            const btn = e.target.closest('.report-options button');
            if(!btn) return;
            const type = btn.dataset.type;
            handler(type);

        })
    }
    renderModal(template){
        this._modalField.innerHTML = "";
        this._modalField.insertAdjacentHTML("afterbegin", this.generateForm(template))
        this._modal.classList.remove("hidden");
        this._modal.classList.add("flex");
        this._modal.addEventListener("click",(e)=>{
            if(e.target === this._modal || e.target.closest("#closeReportModal")){
                this._modal.classList.add("hidden");
                this._modal.classList.remove("flex");
                
            }
        })
    }

    generateForm = (template)=>{
    this._modal.querySelector("#modalTitle").textContent = template.title;
    return template.fields
    .map(field =>{
        if(field.type === 'textarea'){
        return `
        <label class="block text-sm font-medium mb-1">${field.label}</label>
        <textarea id="${field.id}" placeholder="${field.placeholder}" class="w-full border rounded-md px-3 py-2 focus:outline-none inputText"></textarea>
        `
    }
    if(field.type === "select"){
        return  ` 
        <label class="block text-sm font-medium mb-1">${field.label}</label>
        <select id="${field.id}" class="w-full border border-gray-300 rounded-md px-3 py-2 inputText">
            ${field.options.map(option => `
                <option value="${option}">${option}</option>
            `).join("")}
        </select>
        `
    }

        return `
        <div class="mb-4">
        <label class="block text-sm font-medium mb-1">${field.label}</label>
        <input id="${field.id}" type="${field.type}" class="w-full border rounded-md px-3 py-2 focus:outline-none inputText">
        </div>`
    }).join("");
}
}


export default new MakeReportView();