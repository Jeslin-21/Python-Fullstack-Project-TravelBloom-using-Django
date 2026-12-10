from django.urls import path, include

from rest_framework.routers import DefaultRouter

from .views import BookingViewset, ContactViewset, PackageViewset

router = DefaultRouter()

router.register('bookings', BookingViewset)
router.register('contacts', ContactViewset)
router.register('packages', PackageViewset)

urlpatterns = [
    path('', include(router.urls)),
]