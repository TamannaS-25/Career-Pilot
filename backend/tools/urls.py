from django.urls import path
from .views import GenerateResumeView, GenerateCertificateView

urlpatterns = [
    path('resume/', GenerateResumeView.as_view(), name='generate-resume'),
    path('certificate/', GenerateCertificateView.as_view(), name='generate-certificate'),
]
