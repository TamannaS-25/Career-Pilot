from django.db import models
from accounts.models import User
from core.models import Course

class Resume(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    resume_data = models.JSONField(default=dict)
    generated_pdf = models.FileField(upload_to='resumes/', blank=True, null=True)

class Certificate(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    course = models.ForeignKey(Course, on_delete=models.CASCADE)
    completion_date = models.DateTimeField(auto_now_add=True)
    certificate_pdf = models.FileField(upload_to='certificates/', blank=True, null=True)
