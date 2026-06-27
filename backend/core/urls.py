from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CourseViewSet, ProgressViewSet, QuestionViewSet

router = DefaultRouter()
router.register(r'courses', CourseViewSet)
router.register(r'progress', ProgressViewSet, basename='progress')
router.register(r'questions', QuestionViewSet, basename='questions')

urlpatterns = [
    path('', include(router.urls)),
]
