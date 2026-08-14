from django.urls import path
from . import views

urlpatterns = [
    path('contact/', views.contact_submit, name='contact_submit'),
    path('stats/', views.portfolio_stats, name='portfolio_stats'),
    path('ai-chat/', views.ai_assistant, name='ai_assistant'),
]
