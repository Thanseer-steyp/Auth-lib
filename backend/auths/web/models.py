from django.db import models

class Product(models.Model):

    title = models.CharField(max_length=30)
    price = models.DecimalField(decimal_places=2,max_digits=10)
    image = models.ImageField(upload_to="products/",blank=True,null=True)

    def __str__(self):
        return self.title