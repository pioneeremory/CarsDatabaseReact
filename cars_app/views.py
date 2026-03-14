from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import UserProfile, AppUser, Advertisement, Car, CarModel
from .serializers import UserProfileSerializer, AppUserSerializer, AdvertisementSerializer, CarSerializer, CarModelSerializer
from django.core.serializers import serialize


class AllUsers(APIView):
    def get(self, request):
        all_users = UserProfile.objects.all()
        serializer = UserProfileSerializer(all_users, many=True)
        return Response(serializer.data)
    
class AppUserView(APIView):
    def get(self, request):
        all_users = AppUser.objects.all()
        serializer = AppUserSerializer(all_users, many=True)
        return Response(serializer.data)
    
class AdvertisementView(APIView):
    def get(self, request):
        all_users = Advertisement.objects.all()
        serializer = AdvertisementSerializer(all_users, many=True)
        return Response(serializer.data)
    
class CarView(APIView):
    def get(self, request):
        all_users = Car.objects.all()
        serializer = CarSerializer(all_users, many=True)
        return Response(serializer.data)
    
class CarModelView(APIView):
    def get(self, request):
        all_users = CarModel.objects.all()
        serializer = CarModelSerializer(all_users, many=True)
        return Response(serializer.data)


