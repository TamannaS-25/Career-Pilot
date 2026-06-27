from django.urls import path
from .views import ChatbotView, GenerateRoadmapView

urlpatterns = [
    path('chatbot/', ChatbotView.as_view(), name='chatbot'),
    path('roadmap/generate/', GenerateRoadmapView.as_view(), name='generate-roadmap'),
]
