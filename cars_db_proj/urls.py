# post_app.urls.py
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/v1/', include("cars_app.urls")),
    path('api/accounts/', include("accounts.urls"))
]