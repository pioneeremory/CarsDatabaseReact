# post_app.urls.py
from django.contrib import admin
from django.urls import path, include
from .views import AllUsers, AppUserView, AdvertisementView, CarView, CarModelView

urlpatterns = [
    path('all_users/', AllUsers.as_view()),
    path('app_user/', AppUserView.as_view()),
    path('advertisement/', AdvertisementView.as_view()),
    path('car/', CarView.as_view()),
    path('car_model/', CarModelView.as_view()),
]