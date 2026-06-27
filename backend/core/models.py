from django.db import models
from accounts.models import User

class Course(models.Model):
    course_name = models.CharField(max_length=255)
    domain = models.CharField(max_length=100)
    video_link = models.URLField(blank=True, null=True)
    notes = models.TextField(blank=True, null=True)
    duration = models.CharField(max_length=50, blank=True, null=True)

    def __str__(self):
        return self.course_name

class Roadmap(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    domain = models.CharField(max_length=100)
    steps = models.JSONField(default=list)
    created_at = models.DateTimeField(auto_now_add=True)

class Progress(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    course = models.ForeignKey(Course, on_delete=models.CASCADE)
    completion_percent = models.IntegerField(default=0)
    completed_at = models.DateTimeField(blank=True, null=True)

class Question(models.Model):
    QUESTION_TYPES = (
        ('aptitude', 'Aptitude'),
        ('interview', 'Interview'),
        ('coding', 'Coding'),
    )
    type = models.CharField(max_length=20, choices=QUESTION_TYPES)
    question = models.TextField()
    answer = models.TextField(blank=True, null=True)
    solution = models.TextField(blank=True, null=True)
    youtube_link = models.URLField(blank=True, null=True)
