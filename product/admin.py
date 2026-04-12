from django.contrib import admin
from .models import Pricing,Product,Inventory,ProductAttribute,Category

# Register your models here.
admin.site.register(Pricing)
admin.site.register(Product)
admin.site.register(Inventory)
admin.site.register(ProductAttribute)
admin.site.register(Category)
