from django.contrib import admin

# Register your models here.
from .models import Booking, Contact, Package


admin.site.register(Booking)
admin.site.register(Contact)
admin.site.register(Package)