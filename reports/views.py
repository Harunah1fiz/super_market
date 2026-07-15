from django.shortcuts import render

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth.decorators import login_required
from django.utils.decorators import method_decorator
from django.utils.dateparse import parse_date
from django.views import View
from .models import Report,Expense,StockAdjustment,CashDifference,Incident
from sales_monitor.models import Sale, SaleItem, Expense
from django.contrib.auth import get_user_model
from django.db.models import Sum, Count, F
from datetime import datetime
from analytics.views import get_profit_for_queryset
import json

User = get_user_model()
def description_builder(reportType):
    switch()
def daily_report_data(request):
    selected_date = parse_date(request.GET.get("date"))

    if not selected_date:
        return JsonResponse({"error":"Invalid date"}, status=400)

    sales = Sale.objects.filter(date__date=selected_date)
    cash_sales = (
        sales.filter(method="cash")
            .aggregate(total=Sum("total"))["total"] or 0
    )

    cardtransfer_sales = (
        sales.filter(method__in=["card", "transfer"])
            .aggregate(total=Sum("total"))["total"] or 0
    )
    total_sales = sales.aggregate(total=Sum('total'))['total'] or 0
    gross_income = total_sales
    expenses = Expense.objects.filter(date=selected_date).aggregate(total=Sum('amount'))['total'] or 0
    net_profit = gross_income - expenses
    num_transactions = sales.count()
    items = SaleItem.objects.filter(sale__date__date = selected_date)
    items_sold = items.aggregate(total=Sum('quantity'))['total'] or 0
    profit = get_profit_for_queryset(items)
    payment_breakdown = sales.values('method').annotate(amount=Sum('total'))
    expected_cash = cash_sales - expenses

    # daily report

    return JsonResponse({
        "summary":{
            "sales":total_sales,
            "cash_sales": cash_sales,
            "card_transfer": cardtransfer_sales,
            "num_transactions":num_transactions,
            "items_sold": items_sold,
            "profit":profit,
            "expected_cash" :expected_cash
        },
        "today_report":{

        }
    })


def report_list_create(request):
    date_str = request.GET.get('date')
    try:
        date = datetime.strptime(date_str, '%Y-%m-%d').date()
    except Exception:
        return JsonResponse({'error': 'Invalid date'}, status=400)

    if request.method == 'GET':
        reports = Report.objects.filter(date=date).order_by('-timestamp')
        data = [
            {
                'id': r.id,
                'title': r.title,
                'description': r.description,
                'date': r.date,
                'author': r.author.username,
                'timestamp': r.timestamp,
            } for r in reports
        ]
        return JsonResponse({'reports': data})

    if request.method == 'POST':
        try:
            payload = json.loads(request.body)
            title = payload['title']
            description = payload['description']
            author = request.user
            report = Report.objects.create(
                title=title,
                description=description,
                date=date,
                author=author
            )
            return JsonResponse({'success': True, 'report': {
                'id': report.id,
                'title': report.title,
                'description': report.description,
                'date': report.date,
                'author': report.author.username,
                'timestamp': report.timestamp,
            }})
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)


def report_update_delete(request, report_id):
    try:
        report = Report.objects.get(id=report_id)
    except Report.DoesNotExist:
        return JsonResponse({'error': 'Report not found'}, status=404)

    if request.method == 'PUT':
        try:
            payload = json.loads(request.body)
            report.title = payload.get('title', report.title)
            report.description = payload.get('description', report.description)
            report.save()
            return JsonResponse({'success': True})
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)

    if request.method == 'DELETE':
        report.delete()
        return JsonResponse({'success': True})
