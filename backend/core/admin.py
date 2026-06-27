from django.contrib import admin
from .models import Course, Roadmap, Progress, Question

admin.site.register(Course)
admin.site.register(Roadmap)
admin.site.register(Progress)
admin.site.register(Question)
