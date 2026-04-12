from django.db import models
from django.conf import settings
from product.models import Product
# Create your models here.
class Sale(models.Model):
    #cashier = models.ForeignKey(settings.AUTH_USER_MODEL,on_delete= models.CASCADE,)
    total = models.DecimalField(max_digits=10, decimal_places=2)
    received = models.DecimalField(max_digits=10, decimal_places=2)
    date = models.DateTimeField()
    method = models.CharField(max_length=20, default='cash')

class SaleItem(models.Model):
    sale = models.ForeignKey(Sale, related_name='items', on_delete=models.CASCADE)
    product = models.ForeignKey(Product,related_name='sale_items', on_delete=models.CASCADE, null=True, blank=True )
    quantity = models.IntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    itemTotal = models.DecimalField(max_digits=10, decimal_places=2, default=0)

