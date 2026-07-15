from django.urls import path
from . import views

urlpatterns = [
    path('api/daily-report/', views.daily_report_data, name='daily_report_data'),
    path('api/reports/', views.report_list_create, name='report_list_create'),
    path('api/reports/<int:report_id>/', views.report_update_delete, name='report_update_delete'),
]
