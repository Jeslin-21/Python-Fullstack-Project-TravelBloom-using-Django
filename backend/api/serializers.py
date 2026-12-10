from rest_framework import serializers
from .models import Booking, Contact, Package

class BookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Booking
        fields ='__all__'

class ContactSerializer(serializers.ModelSerializer):
    class Meta:
        model = Contact
        fields ='__all__'

class PackageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Package
        fields ='__all__'