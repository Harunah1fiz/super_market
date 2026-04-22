from django.urls import path
from . import views

urlpatterns =  [
    path('products', views.product, name='products'),
    path('api/products/active', views.active_products, name="active_products"),
    path('products/<int:pk>/quick-view', views.productQuickView, name='quick_view'),
    path('products/addProduct', views.addProduct, name='add_product'),
    path('products/update/<int:pk>', views.edit_product, name='edit_product'),
    path('product/categories', views.categories, name='categories'),
    
]