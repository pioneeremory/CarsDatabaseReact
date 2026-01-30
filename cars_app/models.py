from django.db import models

class UserProfile(models.Model):
    account_id = models.IntegerField()
    street_name = models.CharField()
    street_number = models.IntegerField()
    zip_code = models.IntegerField()
    city = models.CharField()
    
    def __str__(self):
        return{self.account_id}
    
class AppUser(models.Model):
    account_id = models.IntegerField()
    first_name = models.CharField()
    last_name = models.CharField()
    email = models.EmailField()
    password = models.CharField()
    
    def __str__(self):
        return{self.account_id}
    
class Advertisement(models.Model):
    advertisement_id = models.IntegerField()
    advertisement_date = models.DateField()
    seller_account = models.ForeignKey(AppUser, on_delete=models.CASCADE)
    car_id = models.IntegerField()
  
    def __str__(self):
        return{self.account_id}
    
class Car(models.Model):
    car_id = models.ForeignKey(Advertisement, on_delete=models.CASCADE)
    car_model_id = models.IntegerField()
    number_of_owners = models.IntegerField()
    registration_number = models.TextField()
    manufacture_year = models.IntegerField()
    number_of_doors = models.IntegerField()
    mileage = models.IntegerField()
    
    def __str__(self):
        return{self.account_id}
    
class CarModel(models.Model):
    car_model_id = models.IntegerField()
    make = models.TextField()
    model = models.TextField()
    
    def __str__(self):
        return{self.account_id}