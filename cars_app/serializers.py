from rest_framework import serializers
from .models import UserProfile, AppUser, Advertisement, Car, CarModel

class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserProfile
        fields = ("account_id","street_name", "street_number", "zip_code", "city")
        
class AppUserSerializer(serializers.ModelSerializer):
     class Meta:
        model = AppUser
        fields = ("account_id","first_name", "last_name", "email", "password")
        
class AdvertisementSerializer(serializers.ModelSerializer):
     class Meta:
        model = Advertisement
        fields = ("advertisement_id","advertisement_date", "seller_account_id", "car_id")
        
class CarSerializer(serializers.ModelSerializer):
     class Meta:
        model = Car
        fields = ("car_id","car_model_id", "number_of_owners", "registration_number", "manufacture_year", "number_of_doors", "mileage")
        
class CarModelSerializer(serializers.ModelSerializer):
     class Meta:
        model = CarModel
        fields = ("car_model_id","make", "model")