from django.db import transaction
from django.core.paginator import Paginator,EmptyPage,PageNotAnInteger
from django.shortcuts import render,redirect
from django.http import JsonResponse
from django.db.models import Sum, F, Count,ExpressionWrapper, DecimalField
from django.db.models.functions import Coalesce,Cast
from decimal import Decimal
from django.utils import timezone
from .models import Product, Inventory, Category, Pricing, ProductAttribute
from django.shortcuts import get_object_or_404
from sales_monitor.models import Sale
from .forms import(
    ProductForm,
    InventoryForm,
    PricingForm,
    ProductAttributeForm,
)
# Create your views here.

def product(request):
    #
    categories = Category.objects.all()
    # Product table
    products = (
        Product.objects
        .select_related('category', 'pricing')
        .annotate(
            total_quantity_sold = Coalesce(
                Sum('sale_items__quantity'),0
            ),
            total_earning = Coalesce(
                Sum('sale_items__itemTotal'),Decimal('0.00')
            )
            # total_profit = ExpressionWrapper(
            #     F('total_earning') - (F('total_quantity_sold') * F('pricing__cost_price')),
            #     output_field=DecimalField(max_digits=10, decimal_places=2)
            # )

        )
        .order_by('-total_earning')
    )

    # pagination
    page_num = request.GET.get('page', 1)
    paginator = Paginator(products, 8, orphans=3)
    try:
        page_obj = paginator.page(page_num)
    except PageNotAnInteger:
        # if page is not an integer, deliver the first page
        page_obj = paginator.page(1)
    except EmptyPage:
        # if the page is out of range, deliver the last page
        page_obj = paginator.page(paginator.num_pages)

    # store summary
    sales_data = Sale.objects.aggregate(
        total_sales=Coalesce(Sum('total'), Decimal('0.00')),
        total_transactions=Count('id')
    )

    inventory_data = Inventory.objects.aggregate(
        total_stock=Coalesce(Sum('quantity'), 0),
        lifetime_stock=Coalesce(Sum('total_stock_lifetime'), 0),
        total_products=Count('id')
    )

    # Monthly sales (optional but 🔥)
    today = timezone.now()
    start_month = today.replace(day=1)

    monthly_sales = Sale.objects.filter(
        date__gte=start_month
    ).aggregate(
        total=Coalesce(Sum('total'), Decimal('0.00'))
    )
    context = {
        # table
        'page_obj': page_obj,
        'products': products,
        'categories': categories,

        # summary cards
        
        'total_sales': sales_data['total_sales'],
        'total_transactions': sales_data['total_transactions'],
        'total_stock': inventory_data['total_stock'],
        'lifetime_stock': inventory_data['lifetime_stock'],
        'total_products': inventory_data['total_products'],
        'monthly_sales': monthly_sales['total'],

        'active_page': 'Product List',
    }
    return render(request, 'product/product_list.html', context)

# product quickview
def productQuickView(request, pk):
    product = Product.objects.get(pk=pk)

    data ={
        "name": product.name,
        "category":product.category.name,
        "product_image": product.image.url,
        "status": product.is_active,
        "quantity": product.inventory.quantity,
        "price": product.pricing.retail_price,
        "low_stock": product.inventory.is_low_stock()
    }
    return JsonResponse(data)


@transaction.atomic
def addProduct(request):
    if request.method == 'POST':
        product_form = ProductForm(request.POST, request.FILES)
        inventory_form = InventoryForm(request.POST)
        pricing_form = PricingForm(request.POST)
        attribute_form = ProductAttributeForm(request.POST)

        if(
            product_form.is_valid()
            and inventory_form.is_valid()
            and pricing_form.is_valid()
            and attribute_form.is_valid()
        ):
            product = product_form.save()

            inventory = inventory_form.save(commit=False)
            inventory.product = product
            inventory.save()

            pricing = pricing_form.save(commit=False)
            pricing.product = product
            pricing.save()

            attrs = attribute_form.save(commit=False)
            attrs.product = product
            attrs.save()

            return redirect("products")
        
    else:
            product_form = ProductForm()
            inventory_form = InventoryForm()
            pricing_form = PricingForm()
            attribute_form = ProductAttributeForm()

    context = {
        'active_page': 'Add Product',
        "product_form": product_form,
        "inventory_form": inventory_form,
        "pricing_form": pricing_form,
        "attribute_form": attribute_form,
        }
    return render(request,'product/add_product.html', context)

def categories(request):
    context = {
        'active_page': 'Categories'
    }
    return render(request,'product/category_list.html', context)



# active products
def active_products(request):
    products = Product.objects.filter(is_active=True).select_related('inventory','pricing'
    ).values(
        "id",
        "slug",
        "name",
        "barcode",
        "image",

        "pricing__retail_price",
        "pricing__is_pack",
        "pricing__case_selling_price",
        "pricing__case_count",
        "pricing__pack_size",

        "inventory__quantity"
    )

    product_list = []

    for p in products:
        product_list.append({
            "id": p["id"],
            "slug": p["slug"],
            "name": p["name"],
            "barcode": p["barcode"],
            "image": p["image"],

            "price": p["pricing__retail_price"],
            "isPack": p["pricing__is_pack"],
            "casePrice": p["pricing__case_selling_price"],
            "caseCount": p["pricing__case_count"],
            "packSize": p["pricing__pack_size"],

            "stock": p["inventory__quantity"],
        })
    return JsonResponse(product_list,safe=False)


def edit_product(request, pk):
    product = Product.objects.get(pk=pk)
    inventory = Inventory.objects.get(product=product)
    pricing = Pricing.objects.get(product=product)
    attributes = ProductAttribute.objects.get(product=product)

    if request.method == 'POST':
        product_form = ProductForm(request.POST, request.FILES, instance=product)
        inventory_form = InventoryForm(request.POST, instance=inventory)
        pricing_form = PricingForm(request.POST, instance=pricing)
        attribute_form = ProductAttributeForm(request.POST, instance=attributes)

        if(
            product_form.is_valid()
            and inventory_form.is_valid()
            and pricing_form.is_valid()
            and attribute_form.is_valid()
        ):
            product_form.save()
            inventory_form.save()
            pricing_form.save()
            attribute_form.save()

            return redirect("products")
    else:
        product_form = ProductForm(instance=product)
        inventory_form = InventoryForm(instance=inventory)
        pricing_form = PricingForm(instance=pricing)
        attribute_form = ProductAttributeForm(instance=attributes)
    context = {
        'active_page': 'add Product',
        "product_form": product_form,
        "inventory_form": inventory_form,
        "pricing_form": pricing_form,
        "attribute_form": attribute_form
    }
    return render(request, 'product/add_product.html', context)