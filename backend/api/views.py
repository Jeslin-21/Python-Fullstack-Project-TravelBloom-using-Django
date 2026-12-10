from django.shortcuts import render

# Create your views here.
from rest_framework import viewsets

from .models import Booking, Contact, Package
from .serializers import(BookingSerializer, ContactSerializer, PackageSerializer)

class BookingViewset (viewsets.ModelViewSet):
    queryset = Booking.objects.all()
    serializer_class = BookingSerializer

class ContactViewset (viewsets.ModelViewSet):
    queryset = Contact.objects.all()
    serializer_class = ContactSerializer

class PackageViewset (viewsets.ModelViewSet):
    queryset = Package.objects.all()
    serializer_class = PackageSerializer