from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('account.urls')),  # ✅ this line
    path('api/', include('netflix.urls')),       # your movie API routes
]
