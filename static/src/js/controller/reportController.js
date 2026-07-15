import { OfflineSale, reportTemplates } from "../utils/storage.js";
import DateChangeView from "../views/DateChangeView.js";
import makeReportView from "../views/makeReportView.js";
import ModalView from "../views/modelView.js";
import reportView from "../views/reportView.js";
import transactionLogView from "../views/transactionLogView.js";
import * as model from "../reportModel.js"
lucide.createIcons();
const modal = new ModalView(document.querySelector(".report-modal"));

function fetchDailyReport(date) {
  fetch(`/reports/api/daily-report/?date=${date}`)
    .then((res) => res.json())
    .then((data) => reportView.renderReportCards(data))
    .catch(() => alert("Failed to load daily report data"));
}

function fetchReports(date) {
  fetch(`/reports/api/reports/?date=${date}`)
    .then((res) => res.json())
    .then((data) => reportView.renderReportsList(data.reports))
    .catch(() => alert("Failed to load reports list"));
}

// function loadReportData() {
//   const date = reportView.getDate();
//   fetchDailyReport(date);
//   fetchReports(date);
// }

function loadReportData() {}

function addReportHandler() {
  modal.open();
  // Set up modal form submission
  const form = document.querySelector(".report-modal form");
  form.onsubmit = function (e) {
    e.preventDefault();
    const title = form.querySelector('[name="title"]').value;
    const description = form.querySelector('[name="description"]').value;
    const date = reportView.getDate();
    fetch(`/reports/api/reports/?date=${date}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify({ title, description }),
    })
      .then((res) => res.json())
      .then(() => {
        modal.close();
        loadReportData();
      })
      .catch(() => alert("Failed to add report"));
  };
}

function editReportHandler(id) {
  // Fetch report details if needed, prefill modal, then submit PUT
  // ...
}

function deleteReportHandler(id) {
  fetch(`/reports/api/reports/${id}/`, {
    method: "DELETE",
    credentials: "same-origin",
  })
    .then((res) => res.json())
    .then(() => loadReportData())
    .catch(() => alert("Failed to delete report"));
}

function handleChangeSummary(type,value){
  reportView.setReportTitle(value);
  console.log(type,value);
  // Additional logic to fetch and display the summary based on type can be added here
}
function controlDisplayModal(type){
  if(type == "expense"){
    makeReportView.renderModal(reportTemplates.expense);
  }
  if(type == "stock"){
    makeReportView.renderModal(reportTemplates.stock);
  }
  
  console.log(type);
}

function controlPendingTransaction(){
  const pendingTransactions = OfflineSale.getOfflineSales()
  if(pendingTransactions.length > 0){
    transactionLogView.render(pendingTransactions);
  }
}

function updateNavigation(){
  DateChangeView.updateNavigation({label:model.getLabel(), canGoNext: model.canGoNext()})
}

function controlDateNavigation(direction){
  direction === "prev" ? model.previousDay() : model.nextDay();
  updateNavigation();
}

const init = () => {
  reportView.addHandlerLoadData(loadReportData);
  reportView.addHandlerChevronNav((direction) => {
    let date = new Date(reportView.getDate());
    if (direction === "prev") date.setDate(date.getDate() - 1);
    if (direction === "next") date.setDate(date.getDate() + 1);
    const newDateStr = date.toISOString().slice(0, 10);
    reportView.setDate(newDateStr);
    loadReportData();
  });
  // reportView.addHandlerAddReport(addReportHandler);
  reportView.addHandlerEditDeleteReport(editReportHandler, deleteReportHandler);
  reportView.addHandlerDropdown(handleChangeSummary);
  reportView.addHandlerPickDate(handleChangeSummary)
  makeReportView.addHandlerReportModal(controlDisplayModal)
  transactionLogView.addhandlerLoad(controlPendingTransaction)
  DateChangeView.addHandlerDateNavigation(controlDateNavigation)
};

init();

