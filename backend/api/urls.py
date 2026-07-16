from django.urls import path
from django.conf.urls.static import static
from accounts import views as UserViews
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from app import settings
from .views import StockPredictionAPIView, TickerSearchAPIView


urlpatterns = [
    path('register/', UserViews.RegisterView.as_view()),

    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    path('protected-view/', UserViews.ProtectedView.as_view()),

    path('predict/', StockPredictionAPIView.as_view(), name='stock_prediction'),
    path('search-ticker/', TickerSearchAPIView.as_view(), name='search-ticker'),


    
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)