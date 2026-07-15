import expensesView from '../DashboardView/expensesView.js';
import expenseVsprofitView from '../DashboardView/expenseVsprofitView.js';
import monthAtGlanceView from '../DashboardView/monthAtGlanceView.js';
import monthComp from '../DashboardView/monthComp.js';
import monthlyRevenueView from '../DashboardView/monthlyRevenueView.js';
import monthlySummaryView from '../DashboardView/monthlySummaryView.js';
import peakHoursView from '../DashboardView/peakHoursView.js';
import quickMetric from '../DashboardView/quickMetric.js';
import weeklyRevenueView from '../DashboardView/weeklyRevenueView.js';
import * as model from '../monthlyReportModel.js';
import reportView from '../views/reportView.js';
lucide.createIcons();



const controlLoadData = async function(){
    await model.loadDashboard()
    
    weeklyRevenueView.render(model.state.dashboard.weekly)
    monthlySummaryView.render(model.state.dashboard.summary)
    monthlyRevenueView.render(model.state.dashboard.monthly)
    monthComp.render(model.state.dashboard.profitCmp)
    monthAtGlanceView.render(model.state.dashboard.glance)
    expenseVsprofitView.render(model.state.dashboard.revExp)
    expensesView.render(model.state.dashboard.expenses)
    quickMetric.render(model.state.dashboard.kpis)
    peakHoursView.render(model.state.dashboard.peakHours)
}



function init(){
    reportView.addHandlerLoadData(controlLoadData)
}

init()